import type { MigrationInterface } from "typeorm";
import { QueryRunner } from "typeorm";

export class CreateIpAccessControlTable1767579485477 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            CREATE TABLE ip_access_control (
                id BIGINT PRIMARY KEY,
                ip_address VARCHAR(45) NOT NULL,
                control_type VARCHAR(20),
                target_scope VARCHAR(50),
                reason TEXT,
                is_active BOOLEAN DEFAULT TRUE,
                created_by BIGINT REFERENCES admin_accounts(id),
                created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
                expires_at TIMESTAMPTZ,
                updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
            );
        `)
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
    }

}
