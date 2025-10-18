import { connectDatabase } from "./config/database.js";
import { SaasOwnerAccount } from "./models/Account.js";

async function checkSaasCredentials() {
  try {
    console.log('Connecting to database...');
    await connectDatabase();
    console.log('Connected to database successfully');

    // Get all SaaS owner accounts
    const saasOwners = await SaasOwnerAccount.find({}).exec();
    
    console.log(`\nFound ${saasOwners.length} SaaS Owner accounts:\n`);
    
    saasOwners.forEach((owner, index) => {
      console.log(`${index + 1}. ID: ${owner._id}`);
      console.log(`   Login ID: ${owner.loginId}`);
      console.log(`   Email: ${owner.email}`);
      console.log(`   First Name: ${owner.firstName || 'N/A'}`);
      console.log(`   Last Name: ${owner.lastName || 'N/A'}`);
      console.log(`   Is Active: ${owner.isActive}`);
      console.log(`   Created At: ${owner.createdAt}`);
      console.log(`   Password Hash: ${owner.passwordHash ? '[SET]' : '[NOT SET]'}`);
      console.log('   ---');
    });

    if (saasOwners.length > 0) {
      console.log('\n🔐 To login to the frontend:');
      console.log(`   Login ID: ${saasOwners[0].loginId}`);
      console.log(`   Password: [You need to know this - it was set during account creation]`);
      console.log('\n💡 If you don\'t know the password, you can:');
      console.log('   1. Check if there\'s a default password in the seed/setup scripts');
      console.log('   2. Use the password reset functionality');
      console.log('   3. Create a new SaaS owner account with known credentials');
    }

    process.exit(0);

  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

checkSaasCredentials();