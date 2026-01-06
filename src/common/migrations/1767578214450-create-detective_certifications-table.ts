import type { MigrationInterface } from "typeorm";
import { QueryRunner } from "typeorm";

export class CreateDetectiveCertificationsTable1767578214450 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            CREATE TABLE detective_certifications (
                id BIGINT PRIMARY KEY,
                detective_id BIGINT NOT NULL REFERENCES detective_profiles(id) ON DELETE CASCADE,
                cert_type VARCHAR(50) NOT NULL,
                cert_file_url TEXT NOT NULL,
                status VARCHAR(20) DEFAULT 'PENDING' CHECK (status IN ('PENDING', 'APPROVED', 'REJECTED')),
                reviewed_by BIGINT REFERENCES admin_accounts(id),
                reviewed_at TIMESTAMPTZ,
                created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
            );
        `)
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
    }

}
