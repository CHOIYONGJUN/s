import type { MigrationInterface } from "typeorm";
import { QueryRunner } from "typeorm";

export class AlterCommunityPostsSeq1767580502624 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            CREATE SEQUENCE IF NOT EXISTS community_posts_id_seq START WITH 1 INCREMENT BY 1 NO MINVALUE NO MAXVALUE CACHE 1;
            ALTER SEQUENCE community_posts_id_seq OWNED BY community_posts.id;
            ALTER TABLE community_posts ALTER COLUMN id SET DEFAULT nextval('community_posts_id_seq'::regclass);
        `)
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
    }

}
