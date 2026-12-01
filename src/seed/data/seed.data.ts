import { BookingStatus } from '../../booking/enums/booking-status.enum.js';

export type SeedSubject = {
  key: string;
  name: string;
  university: string;
  semester: string;
};

export type SeedStudent = {
  email: string;
  password: string;
  fullName: string;
  isActive?: boolean;
};

export type SeedTutor = {
  email: string;
  password: string;
  fullName: string;
  bio: string;
  hourlyRate: number;
  academicHistory: string;
  university: string;
  subjectKeys: string[];
  isVerified: boolean;
  createProfile?: boolean;
};

export type SeedBooking = {
  key: string;
  studentEmail: string;
  tutorEmail: string;
  subjectKey: string;
  daysFromNow: number;
  hour: number;
  durationHours?: number;
  status: BookingStatus;
};

export type SeedReview = {
  bookingKey: string;
  rating: number;
  comment: string;
};

export const seedSubjects: SeedSubject[] = [
  { key: 'icesi-calculo-1', name: 'Cálculo I', university: 'ICESI', semester: '3' },
  { key: 'icesi-calculo-2', name: 'Cálculo II', university: 'ICESI', semester: '4' },
  { key: 'icesi-algebra', name: 'Álgebra Lineal', university: 'ICESI', semester: '1' },
  { key: 'icesi-programacion-1', name: 'Programación I', university: 'ICESI', semester: '2' },
  { key: 'icesi-programacion-2', name: 'Programación II', university: 'ICESI', semester: '3' },
  { key: 'icesi-fisica-1', name: 'Física I', university: 'ICESI', semester: '2' },
  { key: 'icesi-fisica-2', name: 'Física II', university: 'ICESI', semester: '3' },
  { key: 'icesi-estructuras', name: 'Estructuras de Datos', university: 'ICESI', semester: '4' },
  { key: 'icesi-bases-datos', name: 'Bases de Datos', university: 'ICESI', semester: '5' },
  { key: 'javeriana-calculo-1', name: 'Cálculo I', university: 'Javeriana', semester: '2' },
  { key: 'javeriana-calculo-2', name: 'Cálculo II', university: 'Javeriana', semester: '3' },
  { key: 'javeriana-fisica-1', name: 'Física I', university: 'Javeriana', semester: '1' },
  { key: 'javeriana-programacion-1', name: 'Programación I', university: 'Javeriana', semester: '2' },
  { key: 'andes-calculo-1', name: 'Cálculo I', university: 'Andes', semester: '1' },
  { key: 'andes-algebra', name: 'Álgebra Lineal', university: 'Andes', semester: '2' },
  { key: 'andes-programacion-1', name: 'Programación I', university: 'Andes', semester: '1' },
  { key: 'univalle-calculo-1', name: 'Cálculo I', university: 'Univalle', semester: '2' },
  { key: 'univalle-estadistica', name: 'Estadística', university: 'Univalle', semester: '3' },
  { key: 'univalle-fisica-1', name: 'Física I', university: 'Univalle', semester: '2' }
];

export const seedStudents: SeedStudent[] = [
  { email: 'ana@example.com', password: 'Secreta123', fullName: 'Ana Pérez' },
  { email: 'luis@example.com', password: 'Secreta123', fullName: 'Luis Gómez' },
  { email: 'sofia@example.com', password: 'Secreta123', fullName: 'Sofía Ramírez' },
  { email: 'mateo@example.com', password: 'Secreta123', fullName: 'Mateo Herrera' },
  { email: 'isabella@example.com', password: 'Secreta123', fullName: 'Isabella Torres' },
  { email: 'santiago@example.com', password: 'Secreta123', fullName: 'Santiago Díaz' },
  { email: 'valeria@example.com', password: 'Secreta123', fullName: 'Valeria Castaño' },
  { email: 'andrea@example.com', password: 'Secreta123', fullName: 'Andrea Salazar' },
  { email: 'daniel@example.com', password: 'Secreta123', fullName: 'Daniel Ospina', isActive: false }
];

export const seedTutors: SeedTutor[] = [
  {
    email: 'tutor1@example.com',
    password: 'Secreta123',
    fullName: 'Carlos Tutor',
    bio: 'Estudiante de ingeniería con 3 semestres dando tutorías de cálculo y álgebra.',
    hourlyRate: 15000,
    academicHistory: 'Monitor de Cálculo I (2025), promedio 4.5.',
    university: 'ICESI',
    subjectKeys: ['icesi-calculo-1', 'icesi-algebra'],
    isVerified: true
  },
  {
    email: 'tutor2@example.com',
    password: 'Secreta123',
    fullName: 'María Tutora',
    bio: 'Estudiante de sistemas con experiencia en programación y física desde 2024.',
    hourlyRate: 18000,
    academicHistory: 'Monitora de Programación I (2025), promedio 4.7.',
    university: 'ICESI',
    subjectKeys: ['icesi-programacion-1', 'icesi-fisica-1'],
    isVerified: true
  },
  {
    email: 'tutor3@example.com',
    password: 'Secreta123',
    fullName: 'Andrés Ramírez',
    bio: 'Tutor de ciencias básicas con enfoque en resolución de problemas.',
    hourlyRate: 20000,
    academicHistory: 'Monitor de Cálculo y Física en la Javeriana.',
    university: 'Javeriana',
    subjectKeys: ['javeriana-calculo-1', 'javeriana-fisica-1'],
    isVerified: true
  },
  {
    email: 'tutor4@example.com',
    password: 'Secreta123',
    fullName: 'Valentina Torres',
    bio: 'Ingeniera de sistemas apasionada por la programación y las matemáticas.',
    hourlyRate: 22000,
    academicHistory: 'Ayudante de cátedra de Programación y Álgebra.',
    university: 'Andes',
    subjectKeys: ['andes-programacion-1', 'andes-algebra'],
    isVerified: true
  },
  {
    email: 'tutor5@example.com',
    password: 'Secreta123',
    fullName: 'Sebastián Rojas',
    bio: 'Tutor de estadística y cálculo con experiencia en monitorías.',
    hourlyRate: 17000,
    academicHistory: 'Monitor de Estadística durante cuatro semestres.',
    university: 'Univalle',
    subjectKeys: ['univalle-estadistica', 'univalle-calculo-1'],
    isVerified: false
  },
  {
    email: 'tutor6@example.com',
    password: 'Secreta123',
    fullName: 'Camila Herrera',
    bio: 'Tutora de cálculo avanzado y programación orientada a proyectos.',
    hourlyRate: 25000,
    academicHistory: 'Egresada de Ingeniería de Sistemas, monitora académica.',
    university: 'Javeriana',
    subjectKeys: ['javeriana-calculo-2', 'javeriana-programacion-1'],
    isVerified: true
  },
  {
    email: 'tutor7@example.com',
    password: 'Secreta123',
    fullName: 'Diego Sin Perfil',
    bio: '',
    hourlyRate: 0,
    academicHistory: '',
    university: 'ICESI',
    subjectKeys: [],
    isVerified: false,
    createProfile: false
  }
];

export const seedBookings: SeedBooking[] = [
  { key: 'ana-carlos-pending', studentEmail: 'ana@example.com', tutorEmail: 'tutor1@example.com', subjectKey: 'icesi-calculo-1', daysFromNow: 1, hour: 13, status: BookingStatus.PENDING },
  { key: 'luis-carlos-confirmed', studentEmail: 'luis@example.com', tutorEmail: 'tutor1@example.com', subjectKey: 'icesi-algebra', daysFromNow: 2, hour: 11, status: BookingStatus.CONFIRMED },
  { key: 'ana-carlos-completed', studentEmail: 'ana@example.com', tutorEmail: 'tutor1@example.com', subjectKey: 'icesi-calculo-1', daysFromNow: -2, hour: 10, status: BookingStatus.COMPLETED },
  { key: 'sofia-carlos-cancelled', studentEmail: 'sofia@example.com', tutorEmail: 'tutor1@example.com', subjectKey: 'icesi-calculo-1', daysFromNow: -5, hour: 14, status: BookingStatus.CANCELLED },
  { key: 'mateo-carlos-completed', studentEmail: 'mateo@example.com', tutorEmail: 'tutor1@example.com', subjectKey: 'icesi-algebra', daysFromNow: -10, hour: 15, status: BookingStatus.COMPLETED },
  { key: 'isabella-carlos-completed', studentEmail: 'isabella@example.com', tutorEmail: 'tutor1@example.com', subjectKey: 'icesi-algebra', daysFromNow: -1, hour: 12, status: BookingStatus.COMPLETED },
  { key: 'sofia-carlos-completed', studentEmail: 'sofia@example.com', tutorEmail: 'tutor1@example.com', subjectKey: 'icesi-calculo-1', daysFromNow: -15, hour: 10, status: BookingStatus.COMPLETED },
  { key: 'isabella-maria-pending', studentEmail: 'isabella@example.com', tutorEmail: 'tutor2@example.com', subjectKey: 'icesi-programacion-1', daysFromNow: 2, hour: 15, status: BookingStatus.PENDING },
  { key: 'santiago-maria-confirmed', studentEmail: 'santiago@example.com', tutorEmail: 'tutor2@example.com', subjectKey: 'icesi-fisica-1', daysFromNow: 3, hour: 9, status: BookingStatus.CONFIRMED },
  { key: 'ana-maria-completed', studentEmail: 'ana@example.com', tutorEmail: 'tutor2@example.com', subjectKey: 'icesi-programacion-1', daysFromNow: -3, hour: 16, status: BookingStatus.COMPLETED },
  { key: 'luis-maria-completed', studentEmail: 'luis@example.com', tutorEmail: 'tutor2@example.com', subjectKey: 'icesi-fisica-1', daysFromNow: -7, hour: 10, status: BookingStatus.COMPLETED },
  { key: 'valeria-maria-cancelled', studentEmail: 'valeria@example.com', tutorEmail: 'tutor2@example.com', subjectKey: 'icesi-programacion-1', daysFromNow: -1, hour: 18, status: BookingStatus.CANCELLED },
  { key: 'valeria-maria-completed', studentEmail: 'valeria@example.com', tutorEmail: 'tutor2@example.com', subjectKey: 'icesi-fisica-1', daysFromNow: -12, hour: 12, status: BookingStatus.COMPLETED },
  { key: 'luis-andres-pending', studentEmail: 'luis@example.com', tutorEmail: 'tutor3@example.com', subjectKey: 'javeriana-calculo-1', daysFromNow: 1, hour: 16, status: BookingStatus.PENDING },
  { key: 'sofia-andres-confirmed', studentEmail: 'sofia@example.com', tutorEmail: 'tutor3@example.com', subjectKey: 'javeriana-fisica-1', daysFromNow: 4, hour: 10, status: BookingStatus.CONFIRMED },
  { key: 'ana-andres-completed', studentEmail: 'ana@example.com', tutorEmail: 'tutor3@example.com', subjectKey: 'javeriana-calculo-1', daysFromNow: -4, hour: 11, status: BookingStatus.COMPLETED },
  { key: 'mateo-andres-completed', studentEmail: 'mateo@example.com', tutorEmail: 'tutor3@example.com', subjectKey: 'javeriana-fisica-1', daysFromNow: -8, hour: 17, status: BookingStatus.COMPLETED },
  { key: 'luis-andres-completed', studentEmail: 'luis@example.com', tutorEmail: 'tutor3@example.com', subjectKey: 'javeriana-calculo-1', daysFromNow: -9, hour: 9, status: BookingStatus.COMPLETED },
  { key: 'santiago-valentina-completed', studentEmail: 'santiago@example.com', tutorEmail: 'tutor4@example.com', subjectKey: 'andes-programacion-1', daysFromNow: -2, hour: 9, status: BookingStatus.COMPLETED },
  { key: 'isabella-valentina-completed', studentEmail: 'isabella@example.com', tutorEmail: 'tutor4@example.com', subjectKey: 'andes-algebra', daysFromNow: -6, hour: 14, status: BookingStatus.COMPLETED },
  { key: 'ana-valentina-pending', studentEmail: 'ana@example.com', tutorEmail: 'tutor4@example.com', subjectKey: 'andes-programacion-1', daysFromNow: 2, hour: 18, status: BookingStatus.PENDING },
  { key: 'luis-valentina-cancelled', studentEmail: 'luis@example.com', tutorEmail: 'tutor4@example.com', subjectKey: 'andes-algebra', daysFromNow: -3, hour: 16, status: BookingStatus.CANCELLED },
  { key: 'sofia-valentina-completed', studentEmail: 'sofia@example.com', tutorEmail: 'tutor4@example.com', subjectKey: 'andes-programacion-1', daysFromNow: -14, hour: 15, status: BookingStatus.COMPLETED },
  { key: 'mateo-sebastian-pending', studentEmail: 'mateo@example.com', tutorEmail: 'tutor5@example.com', subjectKey: 'univalle-estadistica', daysFromNow: 1, hour: 10, status: BookingStatus.PENDING },
  { key: 'valeria-sebastian-confirmed', studentEmail: 'valeria@example.com', tutorEmail: 'tutor5@example.com', subjectKey: 'univalle-calculo-1', daysFromNow: 3, hour: 14, status: BookingStatus.CONFIRMED },
  { key: 'sofia-camila-pending', studentEmail: 'sofia@example.com', tutorEmail: 'tutor6@example.com', subjectKey: 'javeriana-calculo-2', daysFromNow: 3, hour: 16, status: BookingStatus.PENDING },
  { key: 'daniel-camila-cancelled', studentEmail: 'daniel@example.com', tutorEmail: 'tutor6@example.com', subjectKey: 'javeriana-programacion-1', daysFromNow: -4, hour: 18, status: BookingStatus.CANCELLED },
  { key: 'santiago-camila-completed', studentEmail: 'santiago@example.com', tutorEmail: 'tutor6@example.com', subjectKey: 'javeriana-calculo-2', daysFromNow: -5, hour: 11, status: BookingStatus.COMPLETED },
  { key: 'ana-camila-completed', studentEmail: 'ana@example.com', tutorEmail: 'tutor6@example.com', subjectKey: 'javeriana-programacion-1', daysFromNow: -10, hour: 16, status: BookingStatus.COMPLETED }
];

export const seedReviews: SeedReview[] = [
  { bookingKey: 'ana-carlos-completed', rating: 5, comment: 'Explica con mucha paciencia y usa ejemplos muy claros.' },
  { bookingKey: 'mateo-carlos-completed', rating: 4, comment: 'Muy buen tutor, resolvió todas mis dudas de álgebra.' },
  { bookingKey: 'sofia-carlos-completed', rating: 5, comment: 'La sesión fue puntual y muy bien preparada.' },
  { bookingKey: 'ana-maria-completed', rating: 5, comment: 'Me ayudó a entender programación desde cero.' },
  { bookingKey: 'luis-maria-completed', rating: 4, comment: 'Buenas explicaciones y ejercicios prácticos.' },
  { bookingKey: 'valeria-maria-completed', rating: 4, comment: 'Muy clara con los conceptos de física.' },
  { bookingKey: 'ana-andres-completed', rating: 3, comment: 'La clase estuvo bien, aunque faltó más práctica.' },
  { bookingKey: 'mateo-andres-completed', rating: 5, comment: 'Excelente dominio de los temas y mucha disposición.' },
  { bookingKey: 'luis-andres-completed', rating: 4, comment: 'Me sirvió para preparar el parcial de cálculo.' },
  { bookingKey: 'santiago-valentina-completed', rating: 4, comment: 'Muy buena explicación de programación.' },
  { bookingKey: 'isabella-valentina-completed', rating: 5, comment: 'La mejor tutoría que he tomado de álgebra.' },
  { bookingKey: 'sofia-valentina-completed', rating: 5, comment: 'Clara, paciente y con ejemplos útiles.' },
  { bookingKey: 'santiago-camila-completed', rating: 5, comment: 'Dominó completamente el tema y respondió todo.' },
  { bookingKey: 'ana-camila-completed', rating: 4, comment: 'Buena sesión, con material de apoyo muy útil.' }
];
