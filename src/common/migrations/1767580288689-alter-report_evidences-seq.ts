import type { MigrationInterface } from "typeorm";
import { QueryRunner } from "typeorm";

export class AlterReportEvidencesSeq1767580288689 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            CREATE SEQUENCE IF NOT EXISTS report_evidences_id_seq START WITH 1 INCREMENT BY 1 NO MINVALUE NO MAXVALUE CACHE 1;
            ALTER SEQUENCE report_evidences_id_seq OWNED BY report_evidences.id;
            ALTER TABLE report_evidences ALTER COLUMN id SET DEFAULT nextval('report_evidences_id_seq'::regclass);
        `)
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
    }

}
