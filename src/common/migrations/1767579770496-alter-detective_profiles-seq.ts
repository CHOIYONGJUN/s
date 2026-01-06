import type { MigrationInterface } from "typeorm";
import { QueryRunner } from "typeorm";

export class AlterDetectiveProfilesSeq1767579770496 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            CREATE SEQUENCE IF NOT EXISTS detective_profiles_id_seq START WITH 1 INCREMENT BY 1 NO MINVALUE NO MAXVALUE CACHE 1;
            ALTER SEQUENCE detective_profiles_id_seq OWNED BY detective_profiles.id;
            ALTER TABLE detective_profiles ALTER COLUMN id SET DEFAULT nextval('detective_profiles_id_seq'::regclass);
            `)
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
    }

}
