const axios = require('axios');

// Configuration
const BASE_URL = 'http://localhost:3000';
const JWT_TOKEN = 'your_jwt_token_here'; // Replace with actual JWT token after authentication

// Test functions
async function testGoogleSheetsIntegration() {
  const headers = {
    'Authorization': `Bearer ${JWT_TOKEN}`,
    'Content-Type': 'application/json'
  };

  try {
    console.log('🔍 Testing Google Sheets integration...\n');

    // 1. Test connection
    console.log('1. Testing connection...');
    const testResponse = await axios.get(`${BASE_URL}/google-sheets/test`, { headers });
    console.log('✅ Test response:', testResponse.data);
    console.log('');

    // 2. Get user's spreadsheets
    console.log('2. Getting user spreadsheets...');
    const spreadsheetsResponse = await axios.get(`${BASE_URL}/google-sheets/spreadsheets`, { headers });
    console.log('✅ Spreadsheets found:', spreadsheetsResponse.data.length);
    console.log('📊 First spreadsheet:', spreadsheetsResponse.data[0]);
    console.log('');

    if (spreadsheetsResponse.data.length > 0) {
      const spreadsheetId = spreadsheetsResponse.data[0].id;

      // 3. Get spreadsheet metadata
      console.log('3. Getting spreadsheet metadata...');
      const metadataResponse = await axios.post(`${BASE_URL}/google-sheets/metadata`, {
        spreadsheetId: spreadsheetId
      }, { headers });
      console.log('✅ Metadata:', metadataResponse.data);
      console.log('');

      // 4. Get sheet data (assuming first sheet)
      if (metadataResponse.data.sheets && metadataResponse.data.sheets.length > 0) {
        const sheetName = metadataResponse.data.sheets[0].title;
        console.log('4. Getting sheet data...');
        const dataResponse = await axios.post(`${BASE_URL}/google-sheets/data`, {
          spreadsheetId: spreadsheetId,
          range: `${sheetName}!A1:D10`
        }, { headers });
        console.log('✅ Sheet data:', dataResponse.data);
        console.log('');

        // 5. Get all sheet data
        console.log('5. Getting all sheet data...');
        const allDataResponse = await axios.post(`${BASE_URL}/google-sheets/sheet-data`, {
          spreadsheetId: spreadsheetId,
          sheetName: sheetName
        }, { headers });
        console.log('✅ All sheet data rows:', allDataResponse.data.totalRows);
        console.log('📋 Sample data:', allDataResponse.data.rows.slice(0, 3));
      }
    }

  } catch (error) {
    console.error('❌ Error:', error.response?.data || error.message);
  }
}

// Authentication helper
async function authenticateWithGoogle() {
  console.log('🔐 To authenticate with Google:');
  console.log('1. Visit: http://localhost:3000/auth/google');
  console.log('2. Complete Google OAuth flow');
  console.log('3. Get the JWT token from the response');
  console.log('4. Update the JWT_TOKEN variable in this script');
  console.log('');
}

// Main execution
async function main() {
  if (JWT_TOKEN === 'your_jwt_token_here') {
    console.log('⚠️  Please update the JWT_TOKEN variable with your actual token');
    await authenticateWithGoogle();
    return;
  }

  await testGoogleSheetsIntegration();
}

// Run the test
main().catch(console.error);
