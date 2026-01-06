import type { MigrationInterface } from "typeorm";
import { QueryRunner } from "typeorm";

export class AlterSystemOptionSeq1767587736046 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            CREATE SEQUENCE IF NOT EXISTS system_option_id_seq START WITH 1 INCREMENT BY 1 NO MINVALUE NO MAXVALUE CACHE 1;
            ALTER SEQUENCE system_option_id_seq OWNED BY system_option.id;
            ALTER TABLE system_option ALTER COLUMN id SET DEFAULT nextval('system_option_id_seq'::regclass);    
        `)
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
    }

}
