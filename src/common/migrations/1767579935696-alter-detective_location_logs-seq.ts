import type { MigrationInterface } from "typeorm";
import { QueryRunner } from "typeorm";

export class AlterDetectiveLocationLogsSeq1767579935696 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            CREATE SEQUENCE IF NOT EXISTS detective_location_logs_id_seq START WITH 1 INCREMENT BY 1 NO MINVALUE NO MAXVALUE CACHE 1;
            ALTER SEQUENCE detective_location_logs_id_seq OWNED BY detective_location_logs.id;
            ALTER TABLE detective_location_logs ALTER COLUMN id SET DEFAULT nextval('detective_location_logs_id_seq'::regclass);
        `)
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
    }

}
