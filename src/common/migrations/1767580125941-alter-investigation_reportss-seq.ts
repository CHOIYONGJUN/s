import type { MigrationInterface } from "typeorm";
import { QueryRunner } from "typeorm";

export class AlterInvestigationReportssSeq1767580125941 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            CREATE SEQUENCE IF NOT EXISTS investigation_reports_id_seq START WITH 1 INCREMENT BY 1 NO MINVALUE NO MAXVALUE CACHE 1;
            ALTER SEQUENCE investigation_reports_id_seq OWNED BY investigation_reports.id;
            ALTER TABLE investigation_reports ALTER COLUMN id SET DEFAULT nextval('investigation_reports_id_seq'::regclass);
        `)
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
    }

}
