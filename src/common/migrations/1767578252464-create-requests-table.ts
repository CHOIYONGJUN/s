import type { MigrationInterface } from "typeorm";
import { QueryRunner } from "typeorm";

export class CreateRequestsTable1767578252464 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            CREATE TABLE requests (
                id BIGINT PRIMARY KEY,
                user_id BIGINT NOT NULL REFERENCES users(id),
                category VARCHAR(50) NOT NULL,
                title VARCHAR(200) NOT NULL,
                summary TEXT,
                status VARCHAR(20) DEFAULT 'OPEN' CHECK (status IN ('OPEN', 'MATCHED', 'IN_PROGRESS', 'COMPLETED')),
                budget_min INT,
                budget_max INT,
                desired_deadline DATE,
                created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
            );
        `)
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
    }

}
