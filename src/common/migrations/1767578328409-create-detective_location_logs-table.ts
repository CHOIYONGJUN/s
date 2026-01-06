import type { MigrationInterface } from "typeorm";
import { QueryRunner } from "typeorm";

export class CreateDetectiveLocationLogsTable1767578328409 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            CREATE TABLE detective_location_logs (
                id BIGINT PRIMARY KEY,
                request_id BIGINT NOT NULL REFERENCES requests(id) ON DELETE CASCADE,
                detective_id BIGINT NOT NULL REFERENCES detective_profiles(id) ON DELETE CASCADE,
                latitude DECIMAL(10, 8) NOT NULL,
                longitude DECIMAL(11, 8) NOT NULL,
                recorded_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
            );
        `)
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
    }

}
