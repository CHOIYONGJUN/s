import type { MigrationInterface } from "typeorm";
import { QueryRunner } from "typeorm";

export class CreateRequestCompletionsTable1767578596300 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            CREATE TABLE request_completions (
                id BIGINT PRIMARY KEY,
                request_id BIGINT UNIQUE NOT NULL REFERENCES requests(id),
                detective_id BIGINT NOT NULL REFERENCES detective_profiles(id),
                completed_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
            );
        `)
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
    }

}
