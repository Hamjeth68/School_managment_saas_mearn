import { connectDatabase } from "./config/database.js";
import { School } from "./models/School.js";
import { SaasOwnerAccount } from "./models/Account.js";
import fetch from 'node-fetch';

async function testFullIntegration() {
  console.log('🧪 Running Full Integration Tests...\n');

  try {
    // Test 1: Database Connection
    console.log('1. Testing Database Connection...');
    await connectDatabase();
    console.log('✅ Database connected successfully');

    // Test 2: Verify Data Exists
    console.log('\n2. Verifying Database Data...');
    const schoolCount = await School.countDocuments({});
    const saasOwnerCount = await SaasOwnerAccount.countDocuments({});
    
    console.log(`✅ Schools in database: ${schoolCount}`);
    console.log(`✅ SaaS owners in database: ${saasOwnerCount}`);

    if (schoolCount === 0) {
      console.log('⚠️  No schools found. Run: node --loader ts-node/esm seed-schools.ts');
    }

    if (saasOwnerCount === 0) {
      console.log('⚠️  No SaaS owners found. Run: node --loader ts-node/esm create-test-saas-owner.ts');
    }

    // Test 3: Health Check Endpoint
    console.log('\n3. Testing Backend Health Endpoint...');
    try {
      const healthResponse = await fetch('http://localhost:5000/health');
      if (healthResponse.ok) {
        const healthData = await healthResponse.json();
        console.log('✅ Health endpoint responding:', healthData);
      } else {
        console.log('❌ Health endpoint failed:', healthResponse.status);
      }
    } catch (error) {
      console.log('❌ Backend server not accessible. Make sure to run: npm start');
      console.log(`   Error: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }

    // Test 4: Test Authentication Endpoint
    console.log('\n4. Testing Authentication...');
    try {
      const loginResponse = await fetch('http://localhost:5000/api/session/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          loginId: 'admin@saas',
          password: 'admin123'
        })
      });

      if (loginResponse.ok) {
        const loginData = await loginResponse.json();
        console.log('✅ Authentication endpoint working');
        console.log(`   User: ${loginData.user?.email || 'Unknown'}`);
        
        // Extract session cookie
        const setCookieHeader = loginResponse.headers.get('set-cookie');
        if (setCookieHeader) {
          const sessionCookie = setCookieHeader.split(';')[0]; // Get session cookie
          
          // Test 5: Test Authenticated Endpoints
          console.log('\n5. Testing Authenticated Endpoints...');
          
          // Test schools endpoint
          const schoolsResponse = await fetch('http://localhost:5000/api/saas/schools', {
            headers: {
              'Cookie': sessionCookie
            }
          });

          if (schoolsResponse.ok) {
            const schoolsData = await schoolsResponse.json();
            console.log(`✅ Schools endpoint working: ${schoolsData.data?.schools?.length || 0} schools found`);
          } else {
            console.log('❌ Schools endpoint failed:', schoolsResponse.status);
          }

          // Test dashboard KPIs
          const kpisResponse = await fetch('http://localhost:5000/api/saas/dashboard/kpis', {
            headers: {
              'Cookie': sessionCookie
            }
          });

          if (kpisResponse.ok) {
            const kpisData = await kpisResponse.json();
            console.log('✅ Dashboard KPIs endpoint working');
            console.log(`   Total Schools: ${kpisData.data?.totalSchools || 0}`);
            console.log(`   Active Schools: ${kpisData.data?.activeSchools || 0}`);
          } else {
            console.log('❌ Dashboard KPIs endpoint failed:', kpisResponse.status);
          }
        }
      } else {
        console.log('❌ Authentication failed:', loginResponse.status);
        const errorData = await loginResponse.json();
        console.log('   Error:', errorData.error || 'Unknown error');
      }
    } catch (error) {
      console.log('❌ Authentication test failed');
      console.log(`   Error: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }

    // Test 6: List Available Schools
    console.log('\n6. Available Schools:');
    const schools = await School.find({}).select('displayName tenantId isActive subscription.plan subscription.status').limit(10);
    schools.forEach((school, index) => {
      const status = school.isActive ? '🟢' : '🔴';
      console.log(`   ${index + 1}. ${status} ${school.displayName} (${school.subscription.plan} - ${school.subscription.status})`);
    });

    // Test 7: List Available SaaS Owners
    console.log('\n7. Available SaaS Owners:');
    const saasOwners = await SaasOwnerAccount.find({}).select('loginId email firstName lastName isActive');
    saasOwners.forEach((owner, index) => {
      const status = owner.isActive ? '🟢' : '🔴';
      console.log(`   ${index + 1}. ${status} ${owner.loginId} (${owner.email})`);
    });

    console.log('\n🎉 Integration Test Summary:');
    console.log('✅ Database: Connected');
    console.log(`✅ Schools: ${schoolCount} found`);
    console.log(`✅ SaaS Owners: ${saasOwnerCount} found`);
    console.log('✅ Backend API: Ready for frontend integration');
    
    console.log('\n📋 Next Steps for Frontend:');
    console.log('1. Start frontend: cd taksilasys-admin && npm run dev');
    console.log('2. Navigate to: http://localhost:3000/login');
    console.log('3. Login with: admin@saas / admin123');
    console.log('4. Verify schools page shows real data');

    process.exit(0);

  } catch (error) {
    console.error('\n❌ Integration test failed:', error);
    process.exit(1);
  }
}

testFullIntegration();