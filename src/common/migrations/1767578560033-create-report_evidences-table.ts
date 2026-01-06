import type { MigrationInterface } from "typeorm";
import { QueryRunner } from "typeorm";

export class CreateReportEvidencesTable1767578560033 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            CREATE TABLE report_evidences (
                id BIGINT PRIMARY KEY,
                report_id BIGINT NOT NULL REFERENCES investigation_reports(id) ON DELETE CASCADE,
                evidence_type VARCHAR(20),
                evidence_url TEXT NOT NULL,
                file_name VARCHAR(255),
                description TEXT,
                created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
            );
        `)
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
    }

}
