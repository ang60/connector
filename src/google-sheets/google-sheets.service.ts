import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { google } from 'googleapis';
import { OAuth2Client } from 'google-auth-library';

@Injectable()
export class GoogleSheetsService {
  private readonly logger = new Logger(GoogleSheetsService.name);
  private oauth2Client: OAuth2Client;

  constructor(private readonly configService: ConfigService) {
    this.oauth2Client = new google.auth.OAuth2(
      this.configService.getOrThrow('GOOGLE_AUTH_CLIENT_ID'),
      this.configService.getOrThrow('GOOGLE_AUTH_CLIENT_SECRET'),
      this.configService.getOrThrow('GOOGLE_AUTH_REDIRECT_URI'),
    );
  }

  /**
   * Set access token for Google Sheets API calls
   */
  setAccessToken(accessToken: string) {
    this.oauth2Client.setCredentials({
      access_token: accessToken,
    });
  }

  /**
   * Get Google Sheets API client
   */
  private getSheetsClient() {
    return google.sheets({ version: 'v4', auth: this.oauth2Client });
  }

  /**
   * Get spreadsheet metadata
   */
  async getSpreadsheetMetadata(spreadsheetId: string) {
    try {
      const sheets = this.getSheetsClient();
      const response = await sheets.spreadsheets.get({
        spreadsheetId,
      });

      return {
        spreadsheetId: response.data.spreadsheetId,
        properties: response.data.properties,
        sheets: response.data.sheets?.map(sheet => ({
          sheetId: sheet.properties?.sheetId,
          title: sheet.properties?.title,
          index: sheet.properties?.index,
        })),
      };
    } catch (error) {
      this.logger.error(`Error getting spreadsheet metadata: ${error.message}`);
      throw error;
    }
  }

  /**
   * Get data from a specific range in a spreadsheet
   */
  async getSheetData(spreadsheetId: string, range: string) {
    try {
      const sheets = this.getSheetsClient();
      const response = await sheets.spreadsheets.values.get({
        spreadsheetId,
        range,
      });

      return {
        range: response.data.range,
        majorDimension: response.data.majorDimension,
        values: response.data.values || [],
      };
    } catch (error) {
      this.logger.error(`Error getting sheet data: ${error.message}`);
      throw error;
    }
  }

  /**
   * Get all data from a specific sheet
   */
  async getAllSheetData(spreadsheetId: string, sheetName: string) {
    try {
      const sheets = this.getSheetsClient();
      const response = await sheets.spreadsheets.values.get({
        spreadsheetId,
        range: sheetName,
      });

      return {
        range: response.data.range,
        majorDimension: response.data.majorDimension,
        values: response.data.values || [],
      };
    } catch (error) {
      this.logger.error(`Error getting all sheet data: ${error.message}`);
      throw error;
    }
  }

  /**
   * Get multiple ranges from a spreadsheet
   */
  async getMultipleRanges(spreadsheetId: string, ranges: string[]) {
    try {
      const sheets = this.getSheetsClient();
      const response = await sheets.spreadsheets.values.batchGet({
        spreadsheetId,
        ranges,
      });

      return response.data.valueRanges?.map(range => ({
        range: range.range,
        majorDimension: range.majorDimension,
        values: range.values || [],
      })) || [];
    } catch (error) {
      this.logger.error(`Error getting multiple ranges: ${error.message}`);
      throw error;
    }
  }

  /**
   * Get user's spreadsheets list
   */
  async getUserSpreadsheets() {
    try {
      const drive = google.drive({ version: 'v3', auth: this.oauth2Client });
      const response = await drive.files.list({
        q: "mimeType='application/vnd.google-apps.spreadsheet'",
        fields: 'files(id,name,createdTime,modifiedTime)',
        orderBy: 'modifiedTime desc',
      });

      return response.data.files || [];
    } catch (error) {
      this.logger.error(`Error getting user spreadsheets: ${error.message}`);
      throw error;
    }
  }
}
