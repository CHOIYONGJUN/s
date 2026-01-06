import type { MigrationInterface } from "typeorm";
import { QueryRunner } from "typeorm";

export class AlterExpenseClaimsSeq1767580357276 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`            
            CREATE SEQUENCE IF NOT EXISTS expense_claims_id_seq START WITH 1 INCREMENT BY 1 NO MINVALUE NO MAXVALUE CACHE 1;
            ALTER SEQUENCE expense_claims_id_seq OWNED BY expense_claims.id;
            ALTER TABLE expense_claims ALTER COLUMN id SET DEFAULT nextval('expense_claims_id_seq'::regclass);
        `)
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
    }

}
