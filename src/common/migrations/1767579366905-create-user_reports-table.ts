import type { MigrationInterface } from "typeorm";
import { QueryRunner } from "typeorm";

export class CreateUserReportsTable1767579366905 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            CREATE TABLE user_reports (
                id BIGINT PRIMARY KEY,
                reporter_id BIGINT NOT NULL REFERENCES users(id),
                target_user_id BIGINT NOT NULL REFERENCES users(id),
                report_type VARCHAR(50),
                content TEXT,
                status VARCHAR(20) DEFAULT 'PENDING',
                processed_by BIGINT REFERENCES admin_accounts(id),
                created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
            );
        `)
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
    }

}
