import type { MigrationInterface } from "typeorm";
import { QueryRunner } from "typeorm";

export class AlterRequestsSeq1767579832449 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            CREATE SEQUENCE IF NOT EXISTS requests_id_seq START WITH 1 INCREMENT BY 1 NO MINVALUE NO MAXVALUE CACHE 1;
            ALTER SEQUENCE requests_id_seq OWNED BY requests.id;
            ALTER TABLE requests ALTER COLUMN id SET DEFAULT nextval('requests_id_seq'::regclass);
            `)
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
    }

}
