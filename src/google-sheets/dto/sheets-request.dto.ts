import { IsString, IsOptional, IsArray, IsNotEmpty } from 'class-validator';

export class GetSheetDataDto {
  @IsString()
  @IsNotEmpty()
  spreadsheetId: string;

  @IsString()
  @IsNotEmpty()
  range: string;
}

export class GetMultipleRangesDto {
  @IsString()
  @IsNotEmpty()
  spreadsheetId: string;

  @IsArray()
  @IsString({ each: true })
  ranges: string[];
}

export class GetSpreadsheetMetadataDto {
  @IsString()
  @IsNotEmpty()
  spreadsheetId: string;
}

export class GetUserSpreadsheetsDto {
  @IsOptional()
  @IsString()
  query?: string;

  @IsOptional()
  @IsString()
  orderBy?: string;
}
