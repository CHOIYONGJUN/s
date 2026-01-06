import type { MigrationInterface } from "typeorm";
import { QueryRunner } from "typeorm";

export class CreateChatAttachmentsTable1767578456280 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            CREATE TABLE chat_attachments (
                id BIGINT PRIMARY KEY,
                message_id BIGINT NOT NULL REFERENCES chat_messages(id) ON DELETE CASCADE,
                file_type VARCHAR(20),
                file_url TEXT NOT NULL,
                file_name VARCHAR(255),
                file_size BIGINT,
                file_extension VARCHAR(10),
                created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
            );    
        `)
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
    }

}
