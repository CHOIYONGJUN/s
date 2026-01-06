import type { MigrationInterface } from "typeorm";
import { QueryRunner } from "typeorm";

export class CreateUserSocialAccountsTable1767577778341 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            CREATE TABLE user_social_accounts (
                id BIGINT PRIMARY KEY,
                user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
                provider VARCHAR(20) NOT NULL,
                provider_user_id VARCHAR(100) NOT NULL,
                email VARCHAR(100),
                profile_image_url TEXT,
                access_token TEXT,
                refresh_token TEXT,
                token_expires_at TIMESTAMPTZ,
                connected_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
                last_login_at TIMESTAMPTZ
            );
        `)
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
    }

}
