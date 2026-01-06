import type { MigrationInterface } from "typeorm";
import { QueryRunner } from "typeorm";

export class CreateDetectiveProfilesTable1767578169081 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            CREATE TABLE detective_profiles (
                id BIGINT PRIMARY KEY,
                user_id BIGINT UNIQUE NOT NULL REFERENCES users(id) ON DELETE CASCADE,
                nickname VARCHAR(50) NOT NULL,
                business_number VARCHAR(50),
                business_address VARCHAR(255),
                business_ceo VARCHAR(50),
                career_years INT DEFAULT 0,
                introduction TEXT,
                region VARCHAR(100),
                is_verified BOOLEAN DEFAULT FALSE,
                rating_avg NUMERIC(3, 2) DEFAULT 0.00,
                completed_requests INT DEFAULT 0,
                created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
            );
        `)
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
    }

}
