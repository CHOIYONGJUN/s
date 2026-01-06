import type { MigrationInterface } from "typeorm";
import { QueryRunner } from "typeorm";

export class CreateInvestigationReportsTable1767578511075 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            CREATE TABLE investigation_reports (
                id BIGINT PRIMARY KEY,
                request_id BIGINT NOT NULL REFERENCES requests(id),
                detective_id BIGINT NOT NULL REFERENCES detective_profiles(id),
                title VARCHAR(200) NOT NULL,
                content TEXT,
                progress_percent INT DEFAULT 0,
                is_final BOOLEAN DEFAULT FALSE,
                created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
            );
        `)
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
    }

}
