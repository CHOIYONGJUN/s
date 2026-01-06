import type { MigrationInterface } from "typeorm";
import { QueryRunner } from "typeorm";

export class AlterIpAccessControlSeq1767587710552 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            CREATE SEQUENCE IF NOT EXISTS ip_access_control_id_seq START WITH 1 INCREMENT BY 1 NO MINVALUE NO MAXVALUE CACHE 1;
            ALTER SEQUENCE ip_access_control_id_seq OWNED BY ip_access_control.id;
            ALTER TABLE ip_access_control ALTER COLUMN id SET DEFAULT nextval('ip_access_control_id_seq'::regclass);
        `)
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
    }

}
