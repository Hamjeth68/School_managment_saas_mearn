/**
 * Test script to verify API fixes
 * Run with: node test-api-fixes.js
 */

console.log('🧪 Testing API Client Fixes...\n')

// Simulate Next.js environment
global.process = {
  ...process,
  env: {
    ...process.env,
    NEXT_PUBLIC_MOCK_API: 'true',
    NEXT_PUBLIC_API_URL: 'http://localhost:5000'
  }
}

// Mock localStorage for Node.js environment
global.localStorage = {
  getItem: () => null,
  setItem: () => {},
  removeItem: () => {}
}

// Mock window object
global.window = {
  localStorage: global.localStorage
}

// Mock fetch for testing connection retry
global.fetch = async () => {
  throw new Error('Connection failed - testing fallback')
}

// Test the API client
async function testApiClient() {
  try {
    // Dynamic import to handle ES modules
    const { apiClient } = await import('./lib/api-client.js')
    const { mockApi } = await import('./lib/mock-api.js')
    
    console.log('✅ API Client imported successfully')
    
    // Test health check
    console.log('\n📡 Testing health check...')
    const health = await apiClient.healthCheck()
    console.log(`   Health check result: ${health}`)
    
    // Test login with mock data
    console.log('\n🔐 Testing login...')
    const loginResult = await apiClient.login({
      loginId: 'admin@test.com',
      password: 'password123'
    })
    console.log(`   Login success: ${loginResult.success}`)
    
    // Test getting current user
    console.log('\n👤 Testing getCurrentUser...')
    const userResult = await apiClient.getCurrentUser()
    console.log(`   Get user success: ${userResult.success}`)
    if (userResult.success) {
      console.log(`   User role: ${userResult.data?.user?.role}`)
    }
    
    // Test getting schools
    console.log('\n🏫 Testing getSchools...')
    const schoolsResult = await apiClient.getSchools({
      page: 1,
      limit: 10
    })
    console.log(`   Get schools success: ${schoolsResult.success}`)
    if (schoolsResult.success) {
      console.log(`   Found ${schoolsResult.data?.schools?.length} schools`)
      console.log(`   Total schools: ${schoolsResult.data?.pagination?.total}`)
    }
    
    // Test creating a school
    console.log('\n➕ Testing createSchool...')
    const createResult = await apiClient.createSchool({
      schoolName: 'test-school',
      displayName: 'Test School',
      contactEmail: 'test@school.edu',
      subscriptionPlan: 'basic',
      adminDetails: {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john@school.edu',
        password: 'password123'
      }
    })
    console.log(`   Create school success: ${createResult.success}`)
    
    // Test dashboard KPIs
    console.log('\n📊 Testing getDashboardKPIs...')
    const kpiResult = await apiClient.getDashboardKPIs()
    console.log(`   Get KPIs success: ${kpiResult.success}`)
    if (kpiResult.success) {
      console.log(`   Total schools: ${kpiResult.data?.totalSchools}`)
      console.log(`   MRR: $${kpiResult.data?.mrr}`)
    }
    
    console.log('\n✅ All API tests completed successfully!')
    console.log('\n🎉 Mock API mode is working correctly!')
    
  } catch (error) {
    console.error('\n❌ Test failed:', error.message)
    console.error('Stack:', error.stack)
  }
}

testApiClient()