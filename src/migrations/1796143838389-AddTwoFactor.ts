import { MigrationInterface, QueryRunner } from "typeorm";

export class AddTwoFactor1796143838389 implements MigrationInterface {
    name = 'AddTwoFactor1796143838389'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "user" ADD "twoFactorEnabled" boolean NOT NULL DEFAULT false`);
        await queryRunner.query(`ALTER TABLE "user" ADD "twoFactorSecret" text`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "user" DROP COLUMN "twoFactorSecret"`);
        await queryRunner.query(`ALTER TABLE "user" DROP COLUMN "twoFactorEnabled"`);
    }

}
