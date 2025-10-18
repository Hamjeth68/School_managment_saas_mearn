/**
 * Test authentication flow and cookie handling
 */

async function testAuth() {
  const baseUrl = 'http://localhost:5000'
  
  try {
    console.log('Testing authentication flow...\n')
    
    // Test 1: Health check
    console.log('1. Health check...')
    const healthResponse = await fetch(`${baseUrl}/health`)
    console.log(`Health status: ${healthResponse.status}`)
    
    // Test 2: Login
    console.log('\n2. Login attempt...')
    const loginResponse = await fetch(`${baseUrl}/api/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        loginId: 'abhinandmaurya',
        password: 'Abhi@1602'
      })
    })
    
    console.log(`Login status: ${loginResponse.status}`)
    
    if (loginResponse.ok) {
      const loginData = await loginResponse.json()
      console.log('Login successful! User:', loginData.user?.role, loginData.user?.email)
      
      // Get the session cookie
      const setCookieHeader = loginResponse.headers.get('set-cookie')
      console.log('Set-Cookie header:', setCookieHeader)
      
      if (setCookieHeader) {
        // Extract session cookie value
        const sessionCookie = setCookieHeader.split(';')[0]
        console.log('Session cookie:', sessionCookie)
        
        // Test 3: Use session cookie for authenticated request
        console.log('\n3. Testing authenticated request...')
        const protectedResponse = await fetch(`${baseUrl}/api/user-management/all?limit=10`, {
          method: 'GET',
          headers: {
            'Cookie': sessionCookie,
            'Content-Type': 'application/json'
          }
        })
        
        console.log(`Protected endpoint status: ${protectedResponse.status}`)
        
        if (protectedResponse.ok) {
          const protectedData = await protectedResponse.json()
          console.log('Authenticated request successful! Found users:', protectedData.users?.length || 0)
        } else {
          const errorText = await protectedResponse.text()
          console.log('Authenticated request failed:', errorText)
        }
        
        // Test 4: Check current user
        console.log('\n4. Testing getCurrentUser...')
        const userResponse = await fetch(`${baseUrl}/api/auth/me`, {
          method: 'GET',
          headers: {
            'Cookie': sessionCookie,
            'Content-Type': 'application/json'
          }
        })
        
        console.log(`getCurrentUser status: ${userResponse.status}`)
        
        if (userResponse.ok) {
          const userData = await userResponse.json()
          console.log('Current user:', userData.user?.role, userData.user?.email)
        } else {
          const errorText = await userResponse.text()
          console.log('getCurrentUser failed:', errorText)
        }
        
      } else {
        console.log('No session cookie found in response')
      }
    } else {
      const loginError = await loginResponse.text()
      console.log('Login failed:', loginError)
    }
    
  } catch (error) {
    console.error('Test failed:', error.message)
  }
}

testAuth()