import type { MigrationInterface } from "typeorm";
import { QueryRunner } from "typeorm";

export class CreateExpenseClaimsTable1767578633745 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            CREATE TABLE expense_claims (
                id BIGINT PRIMARY KEY,
                request_id BIGINT NOT NULL REFERENCES requests(id),
                detective_id BIGINT NOT NULL REFERENCES detective_profiles(id),
                expense_category VARCHAR(50),
                expense_date DATE,
                amount INT NOT NULL,
                description TEXT,
                claim_status VARCHAR(20) DEFAULT 'REQUESTED',
                is_settlement_included BOOLEAN DEFAULT FALSE,
                created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
            );
        `)
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
    }

}
