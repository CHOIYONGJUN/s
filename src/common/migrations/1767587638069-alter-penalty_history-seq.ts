import type { MigrationInterface } from "typeorm";
import { QueryRunner } from "typeorm";

export class AlterPenaltyHistorySeq1767587638069 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`      
            CREATE SEQUENCE IF NOT EXISTS penalty_history_id_seq START WITH 1 INCREMENT BY 1 NO MINVALUE NO MAXVALUE CACHE 1;
            ALTER SEQUENCE penalty_history_id_seq OWNED BY penalty_history.id;
            ALTER TABLE penalty_history ALTER COLUMN id SET DEFAULT nextval('penalty_history_id_seq'::regclass);
        `)
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
    }

}
