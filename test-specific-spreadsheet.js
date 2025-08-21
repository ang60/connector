const axios = require('axios');

// Configuration
const BASE_URL = 'http://localhost:3000';
const JWT_TOKEN = 'your_jwt_token_here'; // Replace with your actual JWT token
const SPREADSHEET_ID = '18SuMRt2B2c5mNI54M4vYBAj7o-SLOJOJ'; // Your spreadsheet ID

// Test functions
async function testSpecificSpreadsheet() {
  const headers = {
    'Authorization': `Bearer ${JWT_TOKEN}`,
    'Content-Type': 'application/json'
  };

  try {
    console.log('🔍 Testing your specific spreadsheet...\n');

    // 1. Get spreadsheet metadata
    console.log('1. Getting spreadsheet metadata...');
    const metadataResponse = await axios.post(`${BASE_URL}/google-sheets/metadata`, {
      spreadsheetId: SPREADSHEET_ID
    }, { headers });
    
    console.log('✅ Spreadsheet metadata:');
    console.log('   Title:', metadataResponse.data.properties?.title);
    console.log('   Sheets:', metadataResponse.data.sheets?.map(s => s.title).join(', '));
    console.log('');

    // 2. Get data from the first sheet
    if (metadataResponse.data.sheets && metadataResponse.data.sheets.length > 0) {
      const firstSheet = metadataResponse.data.sheets[0];
      console.log('2. Getting data from first sheet:', firstSheet.title);
      
      const dataResponse = await axios.post(`${BASE_URL}/google-sheets/data`, {
        spreadsheetId: SPREADSHEET_ID,
        range: `${firstSheet.title}!A1:D10`
      }, { headers });
      
      console.log('✅ Sample data (first 10 rows):');
      console.log('   Columns:', dataResponse.data.columns);
      console.log('   Total rows:', dataResponse.data.totalRows);
      console.log('   Sample rows:', dataResponse.data.rows.slice(0, 3));
      console.log('');

      // 3. Get all data from the sheet
      console.log('3. Getting all data from sheet...');
      const allDataResponse = await axios.post(`${BASE_URL}/google-sheets/sheet-data`, {
        spreadsheetId: SPREADSHEET_ID,
        sheetName: firstSheet.title
      }, { headers });
      
      console.log('✅ Complete sheet data:');
      console.log('   Total rows:', allDataResponse.data.totalRows);
      console.log('   Columns:', allDataResponse.data.columns);
      console.log('   First few rows:', allDataResponse.data.rows.slice(0, 2));
      console.log('');

      // 4. PowerBI-ready data format
      console.log('4. PowerBI-ready data format:');
      console.log('   This data is ready to be consumed by PowerBI');
      console.log('   Format: JSON with columns and rows arrays');
      console.log('   Each row is an object with column names as keys');
    }

  } catch (error) {
    console.error('❌ Error:', error.response?.data || error.message);
    
    if (error.response?.status === 401) {
      console.log('\n💡 Make sure you:');
      console.log('   1. Have authenticated with Google');
      console.log('   2. Have the correct JWT token');
      console.log('   3. Have access to this spreadsheet');
    }
  }
}

// Authentication helper
async function authenticateWithGoogle() {
  console.log('🔐 To authenticate with Google:');
  console.log('1. Visit: http://localhost:3000');
  console.log('2. Click "Sign in with Google"');
  console.log('3. Complete the OAuth flow');
  console.log('4. Copy the JWT token from the page');
  console.log('5. Update the JWT_TOKEN variable in this script');
  console.log('');
}

// Main execution
async function main() {
  if (JWT_TOKEN === 'your_jwt_token_here') {
    console.log('⚠️  Please update the JWT_TOKEN variable with your actual token');
    await authenticateWithGoogle();
    return;
  }

  await testSpecificSpreadsheet();
}

// Run the test
main().catch(console.error);
