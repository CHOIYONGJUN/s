import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { databaseConfig } from './config/database.config';
import { GlobalModule } from './global/global.module';

@Module({
  imports: [
    GlobalModule,
    TypeOrmModule.forRoot(databaseConfig.options)
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
