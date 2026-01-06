import type { MigrationInterface } from "typeorm";
import { QueryRunner } from "typeorm";

export class AlterUsersSeq1767579697344 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            CREATE SEQUENCE IF NOT EXISTS users_id_seq START WITH 1 INCREMENT BY 1 NO MINVALUE NO MAXVALUE CACHE 1;
            ALTER SEQUENCE users_id_seq OWNED BY users.id;
            ALTER TABLE users ALTER COLUMN id SET DEFAULT nextval('users_id_seq'::regclass);
        `)
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
    }

}
