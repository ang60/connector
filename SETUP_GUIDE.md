# 🚀 PowerBI Google Sheets Connector - Setup Guide

## Prerequisites

- Node.js (v16 or higher)
- MongoDB (local or cloud)
- Google Cloud Console account

## Step 1: Environment Configuration

Create a `.env` file in the root directory with the following variables:

```env
# Google OAuth Configuration
GOOGLE_AUTH_CLIENT_ID=your_google_client_id_here
GOOGLE_AUTH_CLIENT_SECRET=your_google_client_secret_here
GOOGLE_AUTH_REDIRECT_URI=http://localhost:3000/auth/google/callback

# JWT Configuration
JWT_ACCESS_TOKEN_SECRET=your_jwt_access_secret_here_make_it_long_and_random
JWT_REFRESH_TOKEN_SECRET=your_jwt_refresh_secret_here_make_it_long_and_random
JWT_ACCESS_TOKEN_EXPIRATION_MS=900000
JWT_REFRESH_TOKEN_EXPIRATION_MS=604800000

# Database
MONGODB_URI=mongodb://localhost:27017/powerbi-connector

# App Configuration
NODE_ENV=development
AUTH_UI_REDIRECT=http://localhost:3000
PORT=3000
```

## Step 2: Google Cloud Console Setup

1. **Go to Google Cloud Console**
   - Visit [https://console.cloud.google.com/](https://console.cloud.google.com/)
   - Create a new project or select an existing one

2. **Enable APIs**
   - Go to "APIs & Services" > "Library"
   - Search for and enable:
     - Google Sheets API
     - Google Drive API

3. **Create OAuth 2.0 Credentials**
   - Go to "APIs & Services" > "Credentials"
   - Click "Create Credentials" > "OAuth 2.0 Client IDs"
   - Application type: Web application
   - Name: "PowerBI Connector"
   - Authorized redirect URIs: `http://localhost:3000/auth/google/callback`
   - Click "Create"

4. **Download Credentials**
   - Download the JSON file
   - Copy the `client_id` and `client_secret` to your `.env` file

## Step 3: Install Dependencies

```bash
npm install
```

## Step 4: Start the Application

```bash
npm run start:dev
```

The application will start on `http://localhost:3000`

## Step 5: Test the Setup

1. **Visit the Application**
   - Open your browser and go to `http://localhost:3000`
   - You should see the PowerBI Connector interface

2. **Authenticate with Google**
   - Click "Sign in with Google"
   - Complete the OAuth flow
   - You'll be redirected back with a JWT token

3. **Test the Connection**
   - Click "Test Connection" to verify everything is working
   - You should see a success message

## Step 6: Use with PowerBI

### Method 1: Web Connector

1. In PowerBI Desktop, go to **Get Data** > **Web**
2. Enter your API endpoint URL (e.g., `http://localhost:3000/google-sheets/data`)
3. Set the HTTP request header: `Authorization: Bearer YOUR_JWT_TOKEN`
4. Set the request body to JSON format with your parameters
5. PowerBI will prompt for authentication - use your JWT token

### Method 2: Power Query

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

## Troubleshooting

### Common Issues

1. **"Google OAuth tokens not found"**
   - Make sure you've completed the Google OAuth flow
   - Check that your Google Cloud Console credentials are correct

2. **"Failed to get user spreadsheets"**
   - Verify that Google Sheets API is enabled in Google Cloud Console
   - Check that your OAuth scopes include Sheets access

3. **CORS Errors**
   - The application is configured to allow CORS for PowerBI
   - If you're still getting CORS errors, check your browser's developer tools

4. **Database Connection Issues**
   - Make sure MongoDB is running
   - Check your `MONGODB_URI` in the `.env` file

### Debug Mode

To enable debug logging, update your `main.ts`:

```typescript
const app = await NestFactory.create<NestExpressApplication>(AppModule, {
  logger: ['error', 'warn', 'debug', 'log', 'verbose'],
});
```

## Production Deployment

For production deployment:

1. **Update Environment Variables**
   - Use HTTPS URLs
   - Set proper JWT secrets
   - Use production MongoDB instance

2. **Security Considerations**
   - Use HTTPS in production
   - Implement rate limiting
   - Add proper logging and monitoring

3. **Google Cloud Console**
   - Add your production domain to authorized redirect URIs
   - Consider using a service account for production

## Support

If you encounter issues:

1. Check the browser's developer console for errors
2. Check the application logs
3. Verify your Google Cloud Console configuration
4. Ensure all environment variables are set correctly

## Next Steps

Once the basic setup is working:

1. **Customize the Interface**: Modify the HTML/CSS in `public/index.html`
2. **Add More Features**: Extend the API endpoints as needed
3. **Implement Caching**: Add caching for better performance
4. **Add Monitoring**: Implement logging and monitoring
5. **Security Enhancements**: Add rate limiting and additional security measures
