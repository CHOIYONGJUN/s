import type { MigrationInterface } from "typeorm";
import { QueryRunner } from "typeorm";

export class AlterNotificationsSeq1767584293920 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            CREATE SEQUENCE IF NOT EXISTS notifications_id_seq START WITH 1 INCREMENT BY 1 NO MINVALUE NO MAXVALUE CACHE 1;
            ALTER SEQUENCE notifications_id_seq OWNED BY notifications.id;
            ALTER TABLE notifications ALTER COLUMN id SET DEFAULT nextval('notifications_id_seq'::regclass);

        `)
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
    }

}
