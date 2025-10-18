import { connectDatabase } from "./config/database.js";
import { SaasOwnerAccount } from "./models/Account.js";
import { hashPassword } from "./utils/password.js";

async function createTestSaasOwner() {
  try {
    console.log('Connecting to database...');
    await connectDatabase();
    console.log('Connected to database successfully');

    // Test credentials
    const testCredentials = {
      loginId: 'admin@saas',
      email: 'admin@saas-platform.com', 
      password: 'admin123',
      firstName: 'SaaS',
      lastName: 'Admin'
    };

    // Check if test account already exists
    const existing = await SaasOwnerAccount.findOne({ 
      loginId: testCredentials.loginId 
    }).exec();

    if (existing) {
      console.log(`✅ Test SaaS Owner already exists:`);
      console.log(`   Login ID: ${existing.loginId}`);
      console.log(`   Email: ${existing.email}`);
      console.log(`   Password: admin123 (if not changed)`);
      process.exit(0);
    }

    // Hash password
    const passwordHash = await hashPassword(testCredentials.password);

    // Create new SaaS owner
    const saasOwner = new SaasOwnerAccount({
      loginId: testCredentials.loginId,
      email: testCredentials.email,
      passwordHash: passwordHash,
      firstName: testCredentials.firstName,
      lastName: testCredentials.lastName,
      isActive: true,
      permissions: ['all'], // SaaS owners have all permissions
    });

    await saasOwner.save();

    console.log(`🎉 Created test SaaS Owner account:`);
    console.log(`   Login ID: ${testCredentials.loginId}`);
    console.log(`   Email: ${testCredentials.email}`);
    console.log(`   Password: ${testCredentials.password}`);
    console.log(`   ID: ${saasOwner._id}`);

    console.log(`\n✅ You can now login to the frontend with:`);
    console.log(`   Username: ${testCredentials.loginId}`);
    console.log(`   Password: ${testCredentials.password}`);

    process.exit(0);

  } catch (error) {
    console.error('Error creating test SaaS owner:', error);
    process.exit(1);
  }
}

createTestSaasOwner();