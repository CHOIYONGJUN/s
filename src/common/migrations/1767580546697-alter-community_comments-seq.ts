import type { MigrationInterface } from "typeorm";
import { QueryRunner } from "typeorm";

export class AlterCommunityCommentsSeq1767580546697 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            CREATE SEQUENCE IF NOT EXISTS community_comments_id_seq START WITH 1 INCREMENT BY 1 NO MINVALUE NO MAXVALUE CACHE 1;
            ALTER SEQUENCE community_comments_id_seq OWNED BY community_comments.id;
            ALTER TABLE community_comments ALTER COLUMN id SET DEFAULT nextval('community_comments_id_seq'::regclass);
        `)
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
    }

}
