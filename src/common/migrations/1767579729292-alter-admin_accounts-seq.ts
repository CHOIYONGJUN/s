import type { MigrationInterface } from "typeorm";
import { QueryRunner } from "typeorm";

export class AlterAdminAccountsSeq1767579729292 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            CREATE SEQUENCE IF NOT EXISTS admin_accounts_id_seq START WITH 1 INCREMENT BY 1 NO MINVALUE NO MAXVALUE CACHE 1;
            ALTER SEQUENCE admin_accounts_id_seq OWNED BY admin_accounts.id;
            ALTER TABLE admin_accounts ALTER COLUMN id SET DEFAULT nextval('admin_accounts_id_seq'::regclass);
            `)
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
    }

}
