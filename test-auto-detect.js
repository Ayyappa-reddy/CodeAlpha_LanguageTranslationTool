const axios = require('axios');

// Test auto-detect functionality
async function testAutoDetect() {
    const testText = "Hello, how are you?";
    
    try {
        console.log('Testing auto-detect with text:', testText);
        
        const response = await axios.post('http://localhost:3000/api/translate', {
            text: testText,
            fromLang: 'auto',
            toLang: 'es'
        });
        
        console.log('✅ Auto-detect test successful!');
        console.log('Response:', response.data);
        
    } catch (error) {
        console.error('❌ Auto-detect test failed!');
        console.error('Error:', error.response?.data || error.message);
    }
}

// Test with specific language
async function testSpecificLanguage() {
    const testText = "Bonjour, comment allez-vous?";
    
    try {
        console.log('\nTesting specific language (French) with text:', testText);
        
        const response = await axios.post('http://localhost:3000/api/translate', {
            text: testText,
            fromLang: 'fr',
            toLang: 'en'
        });
        
        console.log('✅ Specific language test successful!');
        console.log('Response:', response.data);
        
    } catch (error) {
        console.error('❌ Specific language test failed!');
        console.error('Error:', error.response?.data || error.message);
    }
}

// Run tests
async function runTests() {
    console.log('🧪 Running translation tests...\n');
    
    await testAutoDetect();
    await testSpecificLanguage();
    
    console.log('\n🏁 Tests completed!');
}

// Check if server is running
async function checkServer() {
    try {
        const response = await axios.get('http://localhost:3000/api/health');
        console.log('✅ Server is running:', response.data);
        return true;
    } catch (error) {
        console.error('❌ Server is not running. Please start the server first with: node app.js');
        return false;
    }
}

// Main execution
async function main() {
    const serverRunning = await checkServer();
    if (serverRunning) {
        await runTests();
    }
}

main().catch(console.error);
