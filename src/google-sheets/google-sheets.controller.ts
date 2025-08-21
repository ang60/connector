import {
  Controller,
  Post,
  Body,
  UseGuards,
  Request,
  Get,
  Query,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { GoogleSheetsService } from './google-sheets.service';
import {
  GetSheetDataDto,
  GetMultipleRangesDto,
  GetSpreadsheetMetadataDto,
  GetUserSpreadsheetsDto,
} from './dto/sheets-request.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../auth/current-user.decorator';
import { User } from '../users/schema/user.schema';
import { GoogleTokenService } from '../auth/google-token.service';

@Controller('google-sheets')
@UseGuards(JwtAuthGuard)
export class GoogleSheetsController {
  constructor(
    private readonly googleSheetsService: GoogleSheetsService,
    private readonly googleTokenService: GoogleTokenService,
  ) {}

  /**
   * Get user's Google Sheets list
   * This endpoint allows PowerBI to discover available spreadsheets
   */
  @Get('spreadsheets')
  async getUserSpreadsheets(
    @CurrentUser() user: User,
    @Query() query: GetUserSpreadsheetsDto,
  ) {
    try {
      const tokens = await this.googleTokenService.getTokens(user._id.toHexString());
      if (!tokens) {
        throw new HttpException(
          'Google OAuth tokens not found. Please authenticate with Google first.',
          HttpStatus.UNAUTHORIZED,
        );
      }

      this.googleSheetsService.setAccessToken(tokens.access_token);
      return await this.googleSheetsService.getUserSpreadsheets();
    } catch (error) {
      throw new HttpException(
        `Failed to get user spreadsheets: ${error.message}`,
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  /**
   * Get spreadsheet metadata
   * PowerBI can use this to understand the structure of a spreadsheet
   */
  @Post('metadata')
  async getSpreadsheetMetadata(
    @CurrentUser() user: User,
    @Body() dto: GetSpreadsheetMetadataDto,
  ) {
    try {
      const tokens = await this.googleTokenService.getTokens(user._id.toHexString());
      if (!tokens) {
        throw new HttpException(
          'Google OAuth tokens not found. Please authenticate with Google first.',
          HttpStatus.UNAUTHORIZED,
        );
      }

      this.googleSheetsService.setAccessToken(tokens.access_token);
      return await this.googleSheetsService.getSpreadsheetMetadata(
        dto.spreadsheetId,
      );
    } catch (error) {
      throw new HttpException(
        `Failed to get spreadsheet metadata: ${error.message}`,
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  /**
   * Get data from a specific range in a spreadsheet
   * This is the main endpoint PowerBI will use to fetch data
   */
  @Post('data')
  async getSheetData(
    @CurrentUser() user: User,
    @Body() dto: GetSheetDataDto,
  ) {
    try {
      const tokens = await this.googleTokenService.getTokens(user._id.toHexString());
      if (!tokens) {
        throw new HttpException(
          'Google OAuth tokens not found. Please authenticate with Google first.',
          HttpStatus.UNAUTHORIZED,
        );
      }

      this.googleSheetsService.setAccessToken(tokens.access_token);
      const data = await this.googleSheetsService.getSheetData(
        dto.spreadsheetId,
        dto.range,
      );

      // Transform data for PowerBI consumption
      return this.transformDataForPowerBI(data);
    } catch (error) {
      throw new HttpException(
        `Failed to get sheet data: ${error.message}`,
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  /**
   * Get data from multiple ranges in a spreadsheet
   * PowerBI can use this for more complex data retrieval scenarios
   */
  @Post('batch-data')
  async getMultipleRanges(
    @CurrentUser() user: User,
    @Body() dto: GetMultipleRangesDto,
  ) {
    try {
      const tokens = await this.googleTokenService.getTokens(user._id.toHexString());
      if (!tokens) {
        throw new HttpException(
          'Google OAuth tokens not found. Please authenticate with Google first.',
          HttpStatus.UNAUTHORIZED,
        );
      }

      this.googleSheetsService.setAccessToken(tokens.access_token);
      const data = await this.googleSheetsService.getMultipleRanges(
        dto.spreadsheetId,
        dto.ranges,
      );

      // Transform data for PowerBI consumption
      return data.map(range => this.transformDataForPowerBI(range));
    } catch (error) {
      throw new HttpException(
        `Failed to get multiple ranges: ${error.message}`,
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  /**
   * Get all data from a specific sheet
   * PowerBI can use this to get complete sheet data
   */
  @Post('sheet-data')
  async getAllSheetData(
    @CurrentUser() user: User,
    @Body() dto: { spreadsheetId: string; sheetName: string },
  ) {
    try {
      const tokens = await this.googleTokenService.getTokens(user._id.toHexString());
      if (!tokens) {
        throw new HttpException(
          'Google OAuth tokens not found. Please authenticate with Google first.',
          HttpStatus.UNAUTHORIZED,
        );
      }

      this.googleSheetsService.setAccessToken(tokens.access_token);
      const data = await this.googleSheetsService.getAllSheetData(
        dto.spreadsheetId,
        dto.sheetName,
      );

      return this.transformDataForPowerBI(data);
    } catch (error) {
      throw new HttpException(
        `Failed to get sheet data: ${error.message}`,
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  /**
   * Test endpoint to verify Google Sheets integration
   */
  @Get('test')
  async testConnection(@CurrentUser() user: User) {
    try {
      const tokens = await this.googleTokenService.getTokens(user._id.toHexString());
      if (!tokens) {
        return {
          status: 'error',
          message: 'Google OAuth tokens not found. Please authenticate with Google first.',
        };
      }

      return {
        status: 'success',
        message: 'Google Sheets integration is working',
        user: user.email,
        hasTokens: true,
        tokenExpiry: tokens.expiry_date ? new Date(tokens.expiry_date).toISOString() : 'No expiry set',
      };
    } catch (error) {
      return {
        status: 'error',
        message: `Test failed: ${error.message}`,
      };
    }
  }

  /**
   * Transform Google Sheets data into a format suitable for PowerBI
   */
  private transformDataForPowerBI(data: any) {
    if (!data.values || data.values.length === 0) {
      return {
        columns: [],
        rows: [],
        range: data.range,
      };
    }

    const headers = data.values[0];
    const rows = data.values.slice(1);

    // Convert rows to objects with column names
    const transformedRows = rows.map(row => {
      const rowObject = {};
      headers.forEach((header, index) => {
        rowObject[header] = row[index] || null;
      });
      return rowObject;
    });

    return {
      columns: headers,
      rows: transformedRows,
      range: data.range,
      totalRows: rows.length,
    };
  }

}
