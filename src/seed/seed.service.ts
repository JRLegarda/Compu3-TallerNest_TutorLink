import { Injectable, InternalServerErrorException, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import { User } from '../user/entities/user.entity.js';
import { Subject } from '../subject/entities/subject.entity.js';
import { TutorProfile } from '../tutor/entities/tutor-profile.entity.js';
import { Booking } from '../booking/entities/booking.entity.js';
import { Review } from '../review/entities/review.entity.js';
import { UserService } from '../user/user.service.js';
import { UserRole } from '../user/enums/user-role.enum.js';
import {
  seedBookings,
  seedReviews,
  seedStudents,
  seedSubjects,
  seedTutors,
} from './data/seed.data.js';

@Injectable()
export class SeedService {
  private readonly logger = new Logger('SeedService');

  constructor(
    private readonly dataSource: DataSource,
    private readonly userService: UserService,
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    @InjectRepository(Subject)
    private readonly subjectRepository: Repository<Subject>,
    @InjectRepository(TutorProfile)
    private readonly tutorRepository: Repository<TutorProfile>,
    @InjectRepository(Booking)
    private readonly bookingRepository: Repository<Booking>,
    @InjectRepository(Review)
    private readonly reviewRepository: Repository<Review>,
  ) {}

  async runSeed() {
    await this.deleteAll();

    const adminEmail = process.env.ADMIN_EMAIL;
    const adminPassword = process.env.ADMIN_PASSWORD;
    const adminFullName = process.env.ADMIN_FULL_NAME;
    if (!adminEmail || !adminPassword || !adminFullName) {
      throw new InternalServerErrorException(
        'ADMIN_EMAIL, ADMIN_PASSWORD and ADMIN_FULL_NAME must be set',
      );
    }

    const admin = this.userRepository.create({
      email: adminEmail,
      password: this.userService.encryptPassword(adminPassword),
      fullName: adminFullName,
      isActive: true,
      roles: [UserRole.ADMIN],
      tokenVersion: 0,
    });
    await this.userRepository.save(admin);

    const subjects = new Map<string, Subject>();
    for (const { key, ...data } of seedSubjects) {
      subjects.set(key, await this.subjectRepository.save(this.subjectRepository.create(data)));
    }

    const students = new Map<string, User>();
    for (const data of seedStudents) {
      const student = await this.userRepository.save(
        this.userRepository.create({
          email: data.email,
          password: this.userService.encryptPassword(data.password),
          fullName: data.fullName,
          isActive: data.isActive ?? true,
          roles: [UserRole.STUDENT],
          tokenVersion: 0,
        }),
      );
      students.set(student.email, student);
    }

    const tutors = new Map<string, TutorProfile>();
    for (const data of seedTutors) {
      const tutorUser = await this.userRepository.save(
        this.userRepository.create({
          email: data.email,
          password: this.userService.encryptPassword(data.password),
          fullName: data.fullName,
          isActive: true,
          roles: [UserRole.TUTOR],
          tokenVersion: 0,
        }),
      );

      if (data.createProfile === false) continue;

      const tutorSubjects = data.subjectKeys.map((key) => {
        const subject = subjects.get(key);
        if (!subject) throw new InternalServerErrorException(`Seed subject not found: ${key}`);
        return subject;
      });

      const profile = await this.tutorRepository.save(
        this.tutorRepository.create({
          bio: data.bio,
          hourlyRate: data.hourlyRate,
          academicHistory: data.academicHistory,
          university: data.university,
          isVerified: data.isVerified,
          user: tutorUser,
          subjects: tutorSubjects,
        }),
      );
      tutors.set(tutorUser.email, profile);
    }

    const bookings = new Map<string, Booking>();
    for (const data of seedBookings) {
      const student = students.get(data.studentEmail);
      const tutor = tutors.get(data.tutorEmail);
      const subject = subjects.get(data.subjectKey);
      if (!student || !tutor || !subject) {
        throw new InternalServerErrorException(`Invalid seed booking: ${data.key}`);
      }

      const { startAt, endAt } = this.slot(data.daysFromNow, data.hour, data.durationHours ?? 1);
      const booking = await this.bookingRepository.save(
        this.bookingRepository.create({
          student,
          tutorProfile: tutor,
          subject,
          startAt,
          endAt,
          status: data.status,
        }),
      );
      bookings.set(data.key, booking);
    }

    for (const data of seedReviews) {
      const booking = bookings.get(data.bookingKey);
      if (!booking) throw new InternalServerErrorException(`Invalid seed review: ${data.bookingKey}`);

      await this.reviewRepository.save(
        this.reviewRepository.create({
          booking,
          student: booking.student,
          tutorProfile: booking.tutorProfile,
          rating: data.rating,
          comment: data.comment,
          createdAt: new Date(booking.endAt.getTime() + 24 * 60 * 60 * 1000),
        }),
      );
    }

    this.logger.log('SEED EXECUTED');
    return {
      message: 'SEED EXECUTED',
      admin: adminEmail,
      subjects: seedSubjects.length,
      students: seedStudents.length,
      tutors: seedTutors.length,
      tutorProfiles: tutors.size,
      bookings: seedBookings.length,
      reviews: seedReviews.length,
    };
  }

  private slot(daysFromNow: number, hour: number, durationHours: number) {
    const base = new Date();
    base.setUTCHours(12, 0, 0, 0);
    const startAt = new Date(
      base.getTime() + daysFromNow * 24 * 60 * 60 * 1000 + (hour - 5) * 60 * 60 * 1000,
    );
    return {
      startAt,
      endAt: new Date(startAt.getTime() + durationHours * 60 * 60 * 1000),
    };
  }

  // Borrar en este orden por las llaves foráneas
  private async deleteAll() {
    await this.dataSource.query('DELETE FROM "review"');
    await this.dataSource.query('DELETE FROM "booking"');
    await this.dataSource.query('DELETE FROM "tutor_profile_subjects"');
    await this.dataSource.query('DELETE FROM "tutor_profile"');
    await this.dataSource.query('DELETE FROM "subject"');
    await this.dataSource.query('DELETE FROM "user"');
  }
}
