import type { MigrationInterface } from "typeorm";
import { QueryRunner } from "typeorm";

export class AlterUserReportsSeq1767584322571 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            CREATE SEQUENCE IF NOT EXISTS user_reports_id_seq START WITH 1 INCREMENT BY 1 NO MINVALUE NO MAXVALUE CACHE 1;
            ALTER SEQUENCE user_reports_id_seq OWNED BY user_reports.id;
            ALTER TABLE user_reports ALTER COLUMN id SET DEFAULT nextval('user_reports_id_seq'::regclass);
        `)
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
    }

}
