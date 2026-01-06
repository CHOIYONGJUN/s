import type { MigrationInterface } from "typeorm";
import { QueryRunner } from "typeorm";

export class AlterDetectiveMatchesSeq1767579864537 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            CREATE SEQUENCE IF NOT EXISTS detective_matches_id_seq START WITH 1 INCREMENT BY 1 NO MINVALUE NO MAXVALUE CACHE 1;
            ALTER SEQUENCE detective_matches_id_seq OWNED BY detective_matches.id;
            ALTER TABLE detective_matches ALTER COLUMN id SET DEFAULT nextval('detective_matches_id_seq'::regclass);
        `)
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
    }

}
