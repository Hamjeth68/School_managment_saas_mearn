import { connectDatabase } from "./config/database.js";
import { School } from "./models/School.js";
import { SaasOwnerAccount } from "./models/Account.js";

async function debugSchools() {
  try {
    console.log('Connecting to database...');
    await connectDatabase();
    console.log('Connected to database successfully');

    // Check total documents
    const totalSchools = await School.countDocuments({});
    console.log(`Total schools in database: ${totalSchools}`);

    // List all schools with basic info
    const allSchools = await School.find({}).limit(5).exec();
    console.log('First 5 schools:');
    allSchools.forEach((school, index) => {
      console.log(`${index + 1}. ID: ${school._id}, Name: ${school.name}, DisplayName: ${school.displayName}, Active: ${school.isActive}`);
      console.log(`   Subscription: ${JSON.stringify(school.subscription)}`);
      console.log(`   Contact: ${JSON.stringify(school.contactInfo)}`);
    });

    // Test the filter logic
    console.log('\n--- Testing Filter Logic ---');
    
    // Test empty filter
    const emptyFilterCount = await School.countDocuments({});
    console.log(`Empty filter count: ${emptyFilterCount}`);

    // Test active filter
    const activeFilterCount = await School.countDocuments({ isActive: true });
    console.log(`Active schools: ${activeFilterCount}`);

    const inactiveFilterCount = await School.countDocuments({ isActive: false });
    console.log(`Inactive schools: ${inactiveFilterCount}`);

    // Test pagination
    const paginatedSchools = await School.find({})
      .sort({ createdAt: -1 })
      .skip(0)
      .limit(20)
      .exec();
    console.log(`Paginated schools (first 20): ${paginatedSchools.length}`);

    // Check SaaS Owner accounts
    const saasOwnerCount = await SaasOwnerAccount.countDocuments({});
    console.log(`SaaS Owner accounts: ${saasOwnerCount}`);

    if (saasOwnerCount > 0) {
      const firstOwner = await SaasOwnerAccount.findOne({}).exec();
      console.log(`First SaaS Owner: ${firstOwner?.email}, ID: ${firstOwner?._id}`);
    }

    process.exit(0);

  } catch (error) {
    console.error('Debug error:', error);
    process.exit(1);
  }
}

debugSchools();