import type { MigrationInterface } from "typeorm";
import { QueryRunner } from "typeorm";

export class AlterChatAttachmentsSeq1767580063740 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            CREATE SEQUENCE IF NOT EXISTS chat_attachments_id_seq START WITH 1 INCREMENT BY 1 NO MINVALUE NO MAXVALUE CACHE 1;
            ALTER SEQUENCE chat_attachments_id_seq OWNED BY chat_attachments.id;
            ALTER TABLE chat_attachments ALTER COLUMN id SET DEFAULT nextval('chat_attachments_id_seq'::regclass);
        `)
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
    }

}
