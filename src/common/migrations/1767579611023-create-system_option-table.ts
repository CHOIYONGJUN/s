import type { MigrationInterface } from "typeorm";
import { QueryRunner } from "typeorm";

export class CreateSystemOptionTable1767579611023 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            CREATE TABLE system_option (
                id BIGINT PRIMARY KEY,
                commission NUMERIC(5, 2) NOT NULL DEFAULT 0.00,
                created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
            );
        `)
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
    }

}
