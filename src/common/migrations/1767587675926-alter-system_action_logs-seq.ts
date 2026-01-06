import type { MigrationInterface } from "typeorm";
import { QueryRunner } from "typeorm";

export class AlterSystemActionLogsSeq1767587675926 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            CREATE SEQUENCE IF NOT EXISTS system_action_logs_id_seq START WITH 1 INCREMENT BY 1 NO MINVALUE NO MAXVALUE CACHE 1;
            ALTER SEQUENCE system_action_logs_id_seq OWNED BY system_action_logs.id;
            ALTER TABLE system_action_logs ALTER COLUMN id SET DEFAULT nextval('system_action_logs_id_seq'::regclass);
        `)
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
    }

}
