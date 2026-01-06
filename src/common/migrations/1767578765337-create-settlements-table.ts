import type { MigrationInterface } from "typeorm";
import { QueryRunner } from "typeorm";

export class CreateSettlementsTable1767578765337 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            CREATE TABLE settlements (
                id BIGINT PRIMARY KEY,
                request_id BIGINT UNIQUE NOT NULL REFERENCES requests(id),
                detective_id BIGINT NOT NULL REFERENCES detective_profiles(id),
                total_amount INT NOT NULL,
                platform_fee INT NOT NULL,
                detective_amount INT NOT NULL,
                settlement_status VARCHAR(20) NOT NULL,
                approved_by BIGINT REFERENCES admin_accounts(id),
                settled_at TIMESTAMPTZ
            );    
        `)
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
    }

}
