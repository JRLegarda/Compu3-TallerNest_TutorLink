import { MigrationInterface, QueryRunner } from "typeorm";

export class InitialSchema1796092548709 implements MigrationInterface {
    name = 'InitialSchema1796092548709'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE EXTENSION IF NOT EXISTS "uuid-ossp"`);
        await queryRunner.query(`CREATE TABLE "user" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "email" text NOT NULL, "password" text NOT NULL, "fullName" text NOT NULL, "isActive" boolean NOT NULL DEFAULT true, "tokenVersion" integer NOT NULL DEFAULT '0', "roles" text array NOT NULL DEFAULT '{student}', CONSTRAINT "UQ_e12875dfb3b1d92d7d7c5377e22" UNIQUE ("email"), CONSTRAINT "PK_cace4a159ff9f2512dd42373760" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "subject" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "name" text NOT NULL, "university" text NOT NULL, "semester" text NOT NULL, CONSTRAINT "UQ_a0e2ef96502eda58d97a79a4c81" UNIQUE ("name", "university", "semester"), CONSTRAINT "PK_12eee115462e38d62e5455fc054" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "tutor_profile" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "bio" text NOT NULL, "hourlyRate" integer NOT NULL, "academicHistory" text NOT NULL, "university" text NOT NULL, "isVerified" boolean NOT NULL DEFAULT false, "userId" uuid, CONSTRAINT "REL_edf06ed77a80fb2a04e9e2b966" UNIQUE ("userId"), CONSTRAINT "PK_0cc3e6db6aeecc65adda6e0e7ae" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TYPE "public"."booking_status_enum" AS ENUM('PENDING', 'CONFIRMED', 'CANCELLED', 'COMPLETED')`);
        await queryRunner.query(`CREATE TABLE "booking" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "startAt" TIMESTAMP WITH TIME ZONE NOT NULL, "endAt" TIMESTAMP WITH TIME ZONE NOT NULL, "status" "public"."booking_status_enum" NOT NULL DEFAULT 'PENDING', "studentId" uuid, "tutorProfileId" uuid, "subjectId" uuid, CONSTRAINT "PK_49171efc69702ed84c812f33540" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "review" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "rating" integer NOT NULL, "comment" text NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "bookingId" uuid, "studentId" uuid, "tutorProfileId" uuid, CONSTRAINT "REL_5672298e363f80650319557e8c" UNIQUE ("bookingId"), CONSTRAINT "PK_2e4299a343a81574217255c00ca" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "tutor_profile_subjects" ("tutorProfileId" uuid NOT NULL, "subjectId" uuid NOT NULL, CONSTRAINT "PK_2b5f788dcf1ed99b21a9116169c" PRIMARY KEY ("tutorProfileId", "subjectId"))`);
        await queryRunner.query(`CREATE INDEX "IDX_2c6a935f61d80443e52c2ea8aa" ON "tutor_profile_subjects"  ("tutorProfileId") `);
        await queryRunner.query(`CREATE INDEX "IDX_0cf0ef1d938620bda58c745cfc" ON "tutor_profile_subjects"  ("subjectId") `);
        await queryRunner.query(`ALTER TABLE "tutor_profile" ADD CONSTRAINT "FK_edf06ed77a80fb2a04e9e2b9665" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "booking" ADD CONSTRAINT "FK_16524af86c0e3b3dd66517eec6a" FOREIGN KEY ("studentId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "booking" ADD CONSTRAINT "FK_826407278ef0877980d12fe2508" FOREIGN KEY ("tutorProfileId") REFERENCES "tutor_profile"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "booking" ADD CONSTRAINT "FK_5708386130dbf4ab7c3f4f83a1f" FOREIGN KEY ("subjectId") REFERENCES "subject"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "review" ADD CONSTRAINT "FK_5672298e363f80650319557e8ce" FOREIGN KEY ("bookingId") REFERENCES "booking"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "review" ADD CONSTRAINT "FK_88abd13b683a17c1ff613a7846d" FOREIGN KEY ("studentId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "review" ADD CONSTRAINT "FK_7f0064c02e1659397e0a70c3184" FOREIGN KEY ("tutorProfileId") REFERENCES "tutor_profile"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "tutor_profile_subjects" ADD CONSTRAINT "FK_2c6a935f61d80443e52c2ea8aae" FOREIGN KEY ("tutorProfileId") REFERENCES "tutor_profile"("id") ON DELETE CASCADE ON UPDATE CASCADE`);
        await queryRunner.query(`ALTER TABLE "tutor_profile_subjects" ADD CONSTRAINT "FK_0cf0ef1d938620bda58c745cfce" FOREIGN KEY ("subjectId") REFERENCES "subject"("id") ON DELETE CASCADE ON UPDATE CASCADE`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "tutor_profile_subjects" DROP CONSTRAINT "FK_0cf0ef1d938620bda58c745cfce"`);
        await queryRunner.query(`ALTER TABLE "tutor_profile_subjects" DROP CONSTRAINT "FK_2c6a935f61d80443e52c2ea8aae"`);
        await queryRunner.query(`ALTER TABLE "review" DROP CONSTRAINT "FK_7f0064c02e1659397e0a70c3184"`);
        await queryRunner.query(`ALTER TABLE "review" DROP CONSTRAINT "FK_88abd13b683a17c1ff613a7846d"`);
        await queryRunner.query(`ALTER TABLE "review" DROP CONSTRAINT "FK_5672298e363f80650319557e8ce"`);
        await queryRunner.query(`ALTER TABLE "booking" DROP CONSTRAINT "FK_5708386130dbf4ab7c3f4f83a1f"`);
        await queryRunner.query(`ALTER TABLE "booking" DROP CONSTRAINT "FK_826407278ef0877980d12fe2508"`);
        await queryRunner.query(`ALTER TABLE "booking" DROP CONSTRAINT "FK_16524af86c0e3b3dd66517eec6a"`);
        await queryRunner.query(`ALTER TABLE "tutor_profile" DROP CONSTRAINT "FK_edf06ed77a80fb2a04e9e2b9665"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_0cf0ef1d938620bda58c745cfc"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_2c6a935f61d80443e52c2ea8aa"`);
        await queryRunner.query(`DROP TABLE "tutor_profile_subjects"`);
        await queryRunner.query(`DROP TABLE "review"`);
        await queryRunner.query(`DROP TABLE "booking"`);
        await queryRunner.query(`DROP TYPE "public"."booking_status_enum"`);
        await queryRunner.query(`DROP TABLE "tutor_profile"`);
        await queryRunner.query(`DROP TABLE "subject"`);
        await queryRunner.query(`DROP TABLE "user"`);
    }

}
