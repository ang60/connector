<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

[circleci-image]: https://img.shields.io/circleci/build/github/nestjs/nest/master?token=abc123def456
[circleci-url]: https://circleci.com/gh/nestjs/nest

  <p align="center">A progressive <a href="http://nodejs.org" target="_blank">Node.js</a> framework for building efficient and scalable server-side applications.</p>
    <p align="center">
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/v/@nestjs/core.svg" alt="NPM Version" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/l/@nestjs/core.svg" alt="Package License" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/dm/@nestjs/common.svg" alt="NPM Downloads" /></a>
<a href="https://circleci.com/gh/nestjs/nest" target="_blank"><img src="https://img.shields.io/circleci/build/github/nestjs/nest/master" alt="CircleCI" /></a>
<a href="https://discord.gg/G7Qnnhy" target="_blank"><img src="https://img.shields.io/badge/discord-online-brightgreen.svg" alt="Discord"/></a>
<a href="https://opencollective.com/nest#backer" target="_blank"><img src="https://opencollective.com/nest/backers/badge.svg" alt="Backers on Open Collective" /></a>
<a href="https://opencollective.com/nest#sponsor" target="_blank"><img src="https://opencollective.com/nest/sponsors/badge.svg" alt="Sponsors on Open Collective" /></a>
  <a href="https://paypal.me/kamilmysliwiec" target="_blank"><img src="https://img.shields.io/badge/Donate-PayPal-ff3f59.svg" alt="Donate us"/></a>
    <a href="https://opencollective.com/nest#sponsor"  target="_blank"><img src="https://img.shields.io/badge/Support%20us-Open%20Collective-41B883.svg" alt="Support us"></a>
  <a href="https://twitter.com/nestframework" target="_blank"><img src="https://img.shields.io/twitter/follow/nestframework.svg?style=social&label=Follow" alt="Follow us on Twitter"></a>
</p>
  <!--[![Backers on Open Collective](https://opencollective.com/nest/backers/badge.svg)](https://opencollective.com/nest#backer)
  [![Sponsors on Open Collective](https://opencollective.com/nest/sponsors/badge.svg)](https://opencollective.com/nest#sponsor)-->

## Description

[Nest](https://github.com/nestjs/nest) framework TypeScript starter repository.

## Project setup

```bash
$ pnpm install
```

## Compile and run the project

```bash
# development
$ pnpm run start

# watch mode
$ pnpm run start:dev

# production mode
$ pnpm run start:prod
```

## Run tests

```bash
# unit tests
$ pnpm run test

# e2e tests
$ pnpm run test:e2e

# test coverage
$ pnpm run test:cov
```

## Deployment

When you're ready to deploy your NestJS application to production, there are some key steps you can take to ensure it runs as efficiently as possible. Check out the [deployment documentation](https://docs.nestjs.com/deployment) for more information.

If you are looking for a cloud-based platform to deploy your NestJS application, check out [Mau](https://mau.nestjs.com), our official platform for deploying NestJS applications on AWS. Mau makes deployment straightforward and fast, requiring just a few simple steps:

```bash
$ pnpm install -g @nestjs/mau
$ mau deploy
```

With Mau, you can deploy your application in just a few clicks, allowing you to focus on building features rather than managing infrastructure.

## Resources

Check out a few resources that may come in handy when working with NestJS:

- Visit the [NestJS Documentation](https://docs.nestjs.com) to learn more about the framework.
- For questions and support, please visit our [Discord channel](https://discord.gg/G7Qnnhy).
- To dive deeper and get more hands-on experience, check out our official video [courses](https://courses.nestjs.com/).
- Deploy your application to AWS with the help of [NestJS Mau](https://mau.nestjs.com) in just a few clicks.
- Visualize your application graph and interact with the NestJS application in real-time using [NestJS Devtools](https://devtools.nestjs.com).
- Need help with your project (part-time to full-time)? Check out our official [enterprise support](https://enterprise.nestjs.com).
- To stay in the loop and get updates, follow us on [X](https://x.com/nestframework) and [LinkedIn](https://linkedin.com/company/nestjs).
- Looking for a job, or have a job to offer? Check out our official [Jobs board](https://jobs.nestjs.com).

## Support

Nest is an MIT-licensed open source project. It can grow thanks to the sponsors and support by the amazing backers. If you'd like to join them, please [read more here](https://docs.nestjs.com/support).

## Stay in touch

- Author - [Kamil Myśliwiec](https://twitter.com/kammysliwiec)
- Website - [https://nestjs.com](https://nestjs.com/)
- Twitter - [@nestframework](https://twitter.com/nestframework)

## License

Nest is [MIT licensed](https://github.com/nestjs/nest/blob/master/LICENSE).

# PowerBI Google Sheets Connector

A NestJS backend that provides a REST API for PowerBI to connect to Google Sheets data through the Google Sheets API.

## 🚀 Features

- **Secure Authentication**: JWT-based authentication with Google OAuth integration
- **Google Sheets API**: Full integration with Google Sheets API for data retrieval
- **PowerBI Ready**: REST endpoints optimized for PowerBI consumption
- **Token Management**: Automatic Google OAuth token storage and management
- **Data Transformation**: Automatic data formatting for PowerBI
- **Multiple Data Sources**: Support for single ranges, multiple ranges, and full sheets

## 📋 Prerequisites

- Node.js (v16 or higher)
- MongoDB
- Google Cloud Console project with Google Sheets API enabled
- Google OAuth 2.0 credentials

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd PowerBI-Connector
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env` file in the root directory:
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

4. **Start the development server**
   ```bash
   npm run start:dev
   ```

## 🔧 Google Cloud Console Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Enable the following APIs:
   - Google Sheets API
   - Google Drive API
4. Create OAuth 2.0 credentials:
   - Application type: Web application
   - Authorized redirect URIs: `http://localhost:3000/auth/google/callback`
5. Download the credentials and update your `.env` file

## 🔐 Authentication Flow

1. **User Authentication**: Users authenticate through Google OAuth
2. **Token Storage**: Google OAuth tokens are stored securely in the database
3. **JWT Issuance**: JWT tokens are issued for API access
4. **API Access**: PowerBI uses JWT tokens to access Google Sheets data

## 📊 API Endpoints

### Authentication
- `GET /auth/google` - Initiate Google OAuth
- `GET /auth/google/callback` - Google OAuth callback
- `POST /auth/refresh` - Refresh JWT token

### Google Sheets (Requires JWT Authentication)
- `GET /google-sheets/test` - Test connection
- `GET /google-sheets/spreadsheets` - Get user's spreadsheets
- `POST /google-sheets/metadata` - Get spreadsheet metadata
- `POST /google-sheets/data` - Get data from specific range
- `POST /google-sheets/batch-data` - Get data from multiple ranges
- `POST /google-sheets/sheet-data` - Get all data from a sheet

## 🔗 PowerBI Integration

### Method 1: Web Connector
1. In PowerBI Desktop, go to **Get Data** > **Web**
2. Enter your API endpoint URL
3. Set authentication headers with your JWT token
4. Configure request body with spreadsheet parameters

### Method 2: Custom Connector
Create a custom PowerBI connector using the provided template in `POWERBI_CONNECTOR_GUIDE.md`

### Method 3: Power Query
Use Power Query M code to connect directly to the API endpoints

## 🧪 Testing

Run the test script to verify the integration:

```bash
# Install axios for testing
npm install axios

# Update the JWT token in test-google-sheets.js
# Then run the test
node test-google-sheets.js
```

## 📁 Project Structure

```
src/
├── auth/                    # Authentication module
│   ├── guards/             # JWT and OAuth guards
│   ├── strategies/         # Passport strategies
│   └── google-token.service.ts  # Google token management
├── google-sheets/          # Google Sheets integration
│   ├── dto/               # Data transfer objects
│   ├── google-sheets.controller.ts
│   ├── google-sheets.service.ts
│   └── google-sheets.module.ts
├── users/                  # User management
└── app.module.ts          # Main application module
```

## 🔒 Security Features

- JWT token-based authentication
- Google OAuth 2.0 integration
- Input validation using class-validator
- Secure token storage in MongoDB
- CORS configuration
- Rate limiting (to be implemented)

## 🚀 Deployment

1. **Production Environment**
   ```bash
   npm run build
   npm run start:prod
   ```

2. **Environment Variables**
   - Update all environment variables for production
   - Use HTTPS in production
   - Configure proper CORS settings

3. **Database**
   - Use a production MongoDB instance
   - Configure proper indexes for performance

## 📚 Documentation

- [PowerBI Connector Guide](POWERBI_CONNECTOR_GUIDE.md) - Detailed integration guide
- [API Documentation](docs/api.md) - Complete API reference
- [Deployment Guide](docs/deployment.md) - Production deployment instructions

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Check the [PowerBI Connector Guide](POWERBI_CONNECTOR_GUIDE.md)
- Refer to the [NestJS documentation](https://docs.nestjs.com/)
- Check [Google Sheets API documentation](https://developers.google.com/sheets/api)
