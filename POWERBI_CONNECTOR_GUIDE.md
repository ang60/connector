# PowerBI Google Sheets Connector

This NestJS backend provides a REST API that allows PowerBI to connect to Google Sheets data through the Google Sheets API.

## Features

- 🔐 Secure authentication using JWT tokens
- 📊 Google Sheets API integration
- 🔄 Real-time data retrieval
- 📋 Multiple data retrieval methods
- 🛡️ Input validation and error handling

## Setup Instructions

### 1. Environment Variables

Add the following environment variables to your `.env` file:

```env
# Google OAuth Configuration
GOOGLE_AUTH_CLIENT_ID=your_google_client_id
GOOGLE_AUTH_CLIENT_SECRET=your_google_client_secret
GOOGLE_AUTH_REDIRECT_URI=http://localhost:3000/auth/google/callback

# JWT Configuration
JWT_ACCESS_TOKEN_SECRET=your_jwt_access_secret
JWT_REFRESH_TOKEN_SECRET=your_jwt_refresh_secret
JWT_ACCESS_TOKEN_EXPIRATION_MS=900000
JWT_REFRESH_TOKEN_EXPIRATION_MS=604800000

# Database
MONGODB_URI=your_mongodb_connection_string

# App Configuration
NODE_ENV=development
AUTH_UI_REDIRECT=http://localhost:3000
```

### 2. Google Cloud Console Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Enable the Google Sheets API and Google Drive API
4. Create OAuth 2.0 credentials
5. Add your redirect URI to the authorized redirect URIs
6. Download the client credentials and update your environment variables

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Server

```bash
npm run start:dev
```

## API Endpoints

### Authentication

First, users need to authenticate through Google OAuth:

1. **Google OAuth Login**: `GET /auth/google`
2. **Google OAuth Callback**: `GET /auth/google/callback`
3. **Refresh Token**: `POST /auth/refresh`

### Google Sheets Endpoints

All endpoints require JWT authentication. Include the JWT token in the Authorization header:
```
Authorization: Bearer <your_jwt_token>
```

#### 1. Get User's Spreadsheets
```http
GET /google-sheets/spreadsheets
```

Returns a list of all Google Sheets accessible to the authenticated user.

#### 2. Get Spreadsheet Metadata
```http
POST /google-sheets/metadata
Content-Type: application/json

{
  "spreadsheetId": "1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms"
}
```

Returns metadata about the spreadsheet including sheet names and IDs.

#### 3. Get Sheet Data
```http
POST /google-sheets/data
Content-Type: application/json

{
  "spreadsheetId": "1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms",
  "range": "Sheet1!A1:D10"
}
```

Returns data from a specific range in the spreadsheet.

#### 4. Get Multiple Ranges
```http
POST /google-sheets/batch-data
Content-Type: application/json

{
  "spreadsheetId": "1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms",
  "ranges": ["Sheet1!A1:D10", "Sheet2!A1:C5"]
}
```

Returns data from multiple ranges in a single request.

#### 5. Get All Sheet Data
```http
POST /google-sheets/sheet-data
Content-Type: application/json

{
  "spreadsheetId": "1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms",
  "sheetName": "Sheet1"
}
```

Returns all data from a specific sheet.

## PowerBI Integration

### Method 1: Using Web Connector

1. In PowerBI Desktop, go to **Get Data** > **Web**
2. Enter your API endpoint URL (e.g., `http://localhost:3000/google-sheets/data`)
3. Set the HTTP request header: `Authorization: Bearer <your_jwt_token>`
4. Set the request body to JSON format with your parameters
5. PowerBI will prompt for authentication - use your JWT token

### Method 2: Using Custom Connector

Create a custom PowerBI connector that handles authentication and data retrieval:

```typescript
// Example PowerBI connector code
[Version = "1.0.0"]
section GoogleSheetsConnector;

shared GoogleSheetsConnector.Contents = (optional message as text) =>
    let
        Source = #table({"Name", "Key", "Type"}, {
            {"spreadsheetId", "spreadsheetId", type text},
            {"range", "range", type text}
        })
    in
        Source;

shared GoogleSheetsConnector.GetData = (spreadsheetId as text, range as text, accessToken as text) =>
    let
        url = "http://localhost:3000/google-sheets/data",
        headers = [
            #"Authorization" = "Bearer " & accessToken,
            #"Content-Type" = "application/json"
        ],
        body = Json.FromValue([
            spreadsheetId = spreadsheetId,
            range = range
        ]),
        response = Web.Contents(url, [
            Headers = headers,
            Content = body
        ]),
        data = Json.Document(response)
    in
        data;
```

### Method 3: Using Power Query

1. In PowerBI Desktop, go to **Get Data** > **Blank Query**
2. Use the following Power Query code:

```m
let
    Source = Json.Document(Web.Contents("http://localhost:3000/google-sheets/data", [
        Headers = [
            #"Authorization" = "Bearer " & accessToken,
            #"Content-Type" = "application/json"
        ],
        Content = Json.FromValue([
            spreadsheetId = "your_spreadsheet_id",
            range = "Sheet1!A1:D100"
        ])
    ])),
    rows = Source[rows],
    table = Table.FromRecords(rows)
in
    table
```

## Data Format

The API returns data in the following format:

```json
{
  "columns": ["Name", "Age", "City"],
  "rows": [
    {"Name": "John Doe", "Age": "30", "City": "New York"},
    {"Name": "Jane Smith", "Age": "25", "City": "Los Angeles"}
  ],
  "range": "Sheet1!A1:C3",
  "totalRows": 2
}
```

## Security Considerations

1. **JWT Tokens**: Store JWT tokens securely and implement proper token refresh
2. **Google OAuth**: Implement proper Google OAuth token storage and refresh
3. **HTTPS**: Use HTTPS in production for secure communication
4. **Rate Limiting**: Implement rate limiting to prevent abuse
5. **Input Validation**: All inputs are validated using class-validator

## Troubleshooting

### Common Issues

1. **Authentication Errors**: Ensure your Google OAuth credentials are correct
2. **CORS Issues**: Configure CORS properly for your frontend domain
3. **Token Expiration**: Implement proper token refresh logic
4. **API Limits**: Google Sheets API has rate limits - implement caching if needed

### Debug Mode

Enable debug logging by setting the log level in your NestJS configuration:

```typescript
// main.ts
import { Logger } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    logger: ['error', 'warn', 'debug', 'log', 'verbose'],
  });
  await app.listen(3000);
}
```

## Next Steps

1. **Token Management**: Implement proper Google OAuth token storage and refresh
2. **Caching**: Add caching for frequently accessed data
3. **Rate Limiting**: Implement rate limiting for API endpoints
4. **Monitoring**: Add logging and monitoring for production use
5. **Error Handling**: Enhance error handling for better user experience

## Support

For issues and questions, please refer to:
- [NestJS Documentation](https://docs.nestjs.com/)
- [Google Sheets API Documentation](https://developers.google.com/sheets/api)
- [PowerBI Documentation](https://docs.microsoft.com/en-us/power-bi/)
