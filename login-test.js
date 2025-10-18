const axios = require('axios');
const cookieParser = require('cookie-parser');

// Configuration
const API_URL = 'http://localhost:5000'; // Update with your backend URL
const credentials = {
  loginId: 'admin@saas.com', // Update with your SaaS owner credentials
  password: 'admin123'       // Update with your password
};

async function testAuthentication() {
  try {
    console.log('Attempting to login...');
    
    // Step 1: Login to get session cookie
    const loginResponse = await axios.post(`${API_URL}/api/auth/login`, credentials, {
      withCredentials: true
    });
    
    if (!loginResponse.data.success) {
      throw new Error('Login failed');
    }
    
    console.log('Login successful!');
    console.log('User details:', loginResponse.data.user);
    
    // Get token from response
    const token = loginResponse.data.token;
    if (!token) {
      throw new Error('No token received in response');
    }
    
    console.log('Authentication token received');
    
    // Step 2: Test authenticated endpoints
    const endpoints = [
      '/api/saas/schools?page=1&limit=10',
      '/api/saas/dashboard/kpis',
      '/api/saas/analytics/revenue?months=6',
      '/api/analytics/engagement?days=7',
      '/api/user-management/all?limit=1000'
    ];
    
    for (const endpoint of endpoints) {
      try {
        console.log(`Testing endpoint: ${endpoint}`);
        const response = await axios.get(`${API_URL}${endpoint}`, {
          headers: {
            Authorization: `Bearer ${token}`
          },
          withCredentials: true
        });
        
        console.log(`✅ ${endpoint} - Status: ${response.status}`);
      } catch (error) {
        console.error(`❌ ${endpoint} - Error:`, error.response ? error.response.status : error.message);
      }
    }
    
  } catch (error) {
    console.error('Authentication test failed:', error.message);
    if (error.response) {
      console.error('Response status:', error.response.status);
      console.error('Response data:', error.response.data);
    }
  }
}

testAuthentication();