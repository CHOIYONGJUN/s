import type { MigrationInterface } from "typeorm";
import { QueryRunner } from "typeorm";

export class AlterNoticeAttachmentsSeq1767584211481 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            CREATE SEQUENCE IF NOT EXISTS notice_attachments_id_seq START WITH 1 INCREMENT BY 1 NO MINVALUE NO MAXVALUE CACHE 1;
            ALTER SEQUENCE notice_attachments_id_seq OWNED BY notice_attachments.id;
            ALTER TABLE notice_attachments ALTER COLUMN id SET DEFAULT nextval('notice_attachments_id_seq'::regclass);
        `)
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
    }

}
