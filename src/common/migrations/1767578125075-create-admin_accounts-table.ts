import type { MigrationInterface } from "typeorm";
import { QueryRunner } from "typeorm";

export class CreateAdminAccountsTable1767578125075 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {

        await queryRunner.query(`
            CREATE TABLE admin_accounts (
                id BIGINT PRIMARY KEY,
                user_id BIGINT UNIQUE NOT NULL REFERENCES users(id) ON DELETE CASCADE,
                role VARCHAR(20) NOT NULL CHECK (role IN ('SUPER_ADMIN', 'OPERATOR', 'CS')),
                department VARCHAR(50),
                can_access_financial BOOLEAN DEFAULT FALSE,
                can_manage_users BOOLEAN DEFAULT FALSE,
                created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
            );
        `)

    }

    public async down(queryRunner: QueryRunner): Promise<void> {
    }

}
