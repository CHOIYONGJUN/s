import type { MigrationInterface } from "typeorm";
import { QueryRunner } from "typeorm";

export class CreateDetectiveMatchesTable1767578296017 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            CREATE TABLE detective_matches (
                id BIGINT PRIMARY KEY,
                request_id BIGINT NOT NULL REFERENCES requests(id) ON DELETE CASCADE,
                detective_id BIGINT NOT NULL REFERENCES detective_profiles(id),
                status VARCHAR(20) DEFAULT 'APPLIED' CHECK (status IN ('APPLIED', 'ACCEPTED', 'REJECTED')),
                created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
            );
        `)
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
    }

}
