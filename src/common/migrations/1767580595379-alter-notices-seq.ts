import type { MigrationInterface } from "typeorm";
import { QueryRunner } from "typeorm";

export class AlterNoticesSeq1767580595379 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            CREATE SEQUENCE IF NOT EXISTS notices_id_seq START WITH 1 INCREMENT BY 1 NO MINVALUE NO MAXVALUE CACHE 1;
            ALTER SEQUENCE notices_id_seq OWNED BY notices.id;
            ALTER TABLE notices ALTER COLUMN id SET DEFAULT nextval('notices_id_seq'::regclass);
        `)
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
    }

}
