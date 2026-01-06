import type { MigrationInterface } from "typeorm";
import { QueryRunner } from "typeorm";

export class AlterUserSocialAccountsSeq1767579695501 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            CREATE SEQUENCE IF NOT EXISTS user_social_accounts_id_seq START WITH 1 INCREMENT BY 1 NO MINVALUE NO MAXVALUE CACHE 1;
            ALTER SEQUENCE user_social_accounts_id_seq OWNED BY user_social_accounts.id;
            ALTER TABLE user_social_accounts ALTER COLUMN id SET DEFAULT nextval('user_social_accounts_id_seq'::regclass);
        `)
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
    }

}
