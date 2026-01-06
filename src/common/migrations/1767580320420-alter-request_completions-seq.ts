import type { MigrationInterface } from "typeorm";
import { QueryRunner } from "typeorm";

export class AlterRequestCompletionsSeq1767580320420 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            CREATE SEQUENCE IF NOT EXISTS request_completions_id_seq START WITH 1 INCREMENT BY 1 NO MINVALUE NO MAXVALUE CACHE 1;
            ALTER SEQUENCE request_completions_id_seq OWNED BY request_completions.id;
            ALTER TABLE request_completions ALTER COLUMN id SET DEFAULT nextval('request_completions_id_seq'::regclass);
        `)
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
    }

}
