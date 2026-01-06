import type { MigrationInterface } from "typeorm";
import { QueryRunner } from "typeorm";

export class CreateSystemActionLogsTable1767579449273 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            CREATE TABLE system_action_logs (
                id BIGINT PRIMARY KEY,
                admin_id BIGINT REFERENCES admin_accounts(id),
                action_type VARCHAR(100),
                action_detail TEXT,
                ip_address VARCHAR(45),
                created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
            );
        `)
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
    }

}
