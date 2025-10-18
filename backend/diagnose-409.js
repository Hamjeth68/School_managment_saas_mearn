import mongoose from 'mongoose';

// Simplified schemas for diagnosis
const SchoolSchema = new mongoose.Schema({
  tenantId: String,
  name: String,
  displayName: String,
  domain: String,
  contactInfo: {
    email: String,
    phone: String,
    address: String
  },
  isActive: Boolean,
}, { timestamps: true });

const AdminAccountSchema = new mongoose.Schema({
  tenantId: String,
  loginId: String,
  email: String,
  firstName: String,
  lastName: String,
  isActive: Boolean,
}, { timestamps: true });

const School = mongoose.model('School', SchoolSchema);
const SchoolAdminAccount = mongoose.model('SchoolAdminAccount', AdminAccountSchema);

async function diagnose409Issue() {
  try {
    const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/school_management';
    console.log(`Connecting to: ${mongoUri}`);
    
    await mongoose.connect(mongoUri);
    console.log('✅ Connected to MongoDB successfully\n');

    // Get all schools
    const allSchools = await School.find({}).lean();
    console.log(`📊 Total schools in database: ${allSchools.length}\n`);

    if (allSchools.length === 0) {
      console.log('❗ No schools found in database. This suggests the 409 might be from a different source.');
      
      // Check if collections exist
      const collections = await mongoose.connection.db.listCollections().toArray();
      console.log('Available collections:', collections.map(c => c.name));
      
      // Check for any admin accounts
      const allAdmins = await SchoolAdminAccount.find({}).lean();
      console.log(`👥 Total admin accounts: ${allAdmins.length}`);
      
      if (allAdmins.length > 0) {
        console.log('\n🔍 Admin accounts:');
        allAdmins.forEach((admin, i) => {
          console.log(`${i + 1}. Email: ${admin.email}, LoginId: ${admin.loginId}, TenantId: ${admin.tenantId}`);
        });
      }
      
      process.exit(0);
      return;
    }

    console.log('🏫 Schools in database:');
    allSchools.forEach((school, index) => {
      console.log(`\n${index + 1}. School Details:`);
      console.log(`   ID: ${school._id}`);
      console.log(`   Name: "${school.name}" (stored)`);
      console.log(`   Display Name: "${school.displayName}"`);
      console.log(`   Contact Email: "${school.contactInfo?.email}"`);
      console.log(`   Domain: "${school.domain || 'none'}"`);
      console.log(`   Tenant ID: ${school.tenantId}`);
      console.log(`   Active: ${school.isActive}`);
      console.log(`   Created: ${school.createdAt}`);
    });

    // Check for potential conflicts
    console.log('\n🔍 CONFLICT ANALYSIS:');
    
    // Check school names (lowercase)
    const schoolNames = allSchools.map(s => s.name?.toLowerCase()).filter(Boolean);
    const duplicateNames = schoolNames.filter((name, index) => schoolNames.indexOf(name) !== index);
    
    if (duplicateNames.length > 0) {
      console.log(`❌ DUPLICATE SCHOOL NAMES FOUND: ${duplicateNames.join(', ')}`);
    } else {
      console.log('✅ No duplicate school names');
    }

    // Check domains
    const domains = allSchools.map(s => s.domain?.toLowerCase()).filter(Boolean);
    const duplicateDomains = domains.filter((domain, index) => domains.indexOf(domain) !== index);
    
    if (duplicateDomains.length > 0) {
      console.log(`❌ DUPLICATE DOMAINS FOUND: ${duplicateDomains.join(', ')}`);
    } else {
      console.log('✅ No duplicate domains');
    }

    // Check contact emails
    const contactEmails = allSchools.map(s => s.contactInfo?.email?.toLowerCase()).filter(Boolean);
    const duplicateContactEmails = contactEmails.filter((email, index) => contactEmails.indexOf(email) !== index);
    
    if (duplicateContactEmails.length > 0) {
      console.log(`❌ DUPLICATE CONTACT EMAILS FOUND: ${duplicateContactEmails.join(', ')}`);
    } else {
      console.log('✅ No duplicate contact emails');
    }

    // Check admin accounts
    const allAdmins = await SchoolAdminAccount.find({}).lean();
    console.log(`\n👥 Total admin accounts: ${allAdmins.length}`);
    
    if (allAdmins.length > 0) {
      const adminEmails = allAdmins.map(a => a.email?.toLowerCase()).filter(Boolean);
      const duplicateAdminEmails = adminEmails.filter((email, index) => adminEmails.indexOf(email) !== index);
      
      if (duplicateAdminEmails.length > 0) {
        console.log(`❌ DUPLICATE ADMIN EMAILS FOUND: ${duplicateAdminEmails.join(', ')}`);
        
        // Show which admins have duplicate emails
        duplicateAdminEmails.forEach(email => {
          const duplicateAdmins = allAdmins.filter(a => a.email?.toLowerCase() === email);
          console.log(`   Email "${email}" used by ${duplicateAdmins.length} admins:`);
          duplicateAdmins.forEach(admin => {
            console.log(`     - ${admin.firstName} ${admin.lastName} (${admin.tenantId})`);
          });
        });
      } else {
        console.log('✅ No duplicate admin emails');
      }
    }

    console.log('\n📝 TESTING COMMON CONFLICT SCENARIOS:');
    
    // Test with common test names
    const testNames = ['test school', 'test_school', 'demo school', 'new school', 'my school'];
    for (const testName of testNames) {
      const exists = await School.findOne({ name: testName.toLowerCase() });
      if (exists) {
        console.log(`❌ "${testName}" already exists in database`);
      }
    }
    
    // Test with common emails
    const testEmails = ['test@example.com', 'admin@test.com', 'contact@school.com'];
    for (const testEmail of testEmails) {
      const schoolExists = await School.findOne({ 'contactInfo.email': testEmail.toLowerCase() });
      const adminExists = await SchoolAdminAccount.findOne({ email: testEmail.toLowerCase() });
      
      if (schoolExists) {
        console.log(`❌ Contact email "${testEmail}" already used by school: ${schoolExists.displayName}`);
      }
      if (adminExists) {
        console.log(`❌ Admin email "${testEmail}" already used by: ${adminExists.firstName} ${adminExists.lastName}`);
      }
    }

    console.log('\n🧹 CLEANUP RECOMMENDATIONS:');
    
    // Suggest cleanup if needed
    const testSchools = allSchools.filter(school => {
      const name = school.name?.toLowerCase() || '';
      const displayName = school.displayName?.toLowerCase() || '';
      return name.includes('test') || name.includes('demo') || name.includes('example') || 
             displayName.includes('test') || displayName.includes('demo') || displayName.includes('example');
    });
    
    if (testSchools.length > 0) {
      console.log(`Found ${testSchools.length} test schools that could be cleaned up:`);
      testSchools.forEach(school => {
        console.log(`  - "${school.displayName}" (${school.name})`);
      });
      console.log('\nTo clean up, run: node cleanup-test-schools.js');
    } else {
      console.log('No obvious test schools found for cleanup');
    }

    process.exit(0);
    
  } catch (error) {
    console.error('❌ Error during diagnosis:', error.message);
    if (error.code === 'ECONNREFUSED') {
      console.log('\n💡 MongoDB is not running. Please start MongoDB first:');
      console.log('   - Start MongoDB service');
      console.log('   - Or run: mongod');
    }
    process.exit(1);
  }
}

console.log('🔍 Starting 409 Conflict Diagnosis...\n');
diagnose409Issue();