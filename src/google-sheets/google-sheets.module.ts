import { Module } from '@nestjs/common';
import { GoogleSheetsController } from './google-sheets.controller';
import { GoogleSheetsService } from './google-sheets.service';
import { GoogleTokenService } from '../auth/google-token.service';
import { UsersModule } from '../users/users.module';

@Module({
  imports: [UsersModule],
  controllers: [GoogleSheetsController],
  providers: [GoogleSheetsService, GoogleTokenService],
  exports: [GoogleSheetsService],
})
export class GoogleSheetsModule {}
