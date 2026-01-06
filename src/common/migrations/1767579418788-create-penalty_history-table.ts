import type { MigrationInterface } from "typeorm";
import { QueryRunner } from "typeorm";

export class CreatePenaltyHistoryTable1767579418788 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            CREATE TABLE penalty_history (
                id BIGINT PRIMARY KEY,
                user_id BIGINT NOT NULL REFERENCES users(id),
                penalty_type VARCHAR(50),
                reason TEXT,
                expires_at TIMESTAMPTZ,
                created_by BIGINT REFERENCES admin_accounts(id),
                created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
            );
        `)
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
    }

}
