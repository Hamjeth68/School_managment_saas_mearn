import mongoose from 'mongoose';

// School schema (simplified for cleanup)
const SchoolSchema = new mongoose.Schema({
  tenantId: { type: String, required: true, unique: true, index: true },
  name: { type: String, required: true },
  displayName: { type: String, required: true },
  isActive: { type: Boolean, default: true },
}, { timestamps: true });

const School = mongoose.model('School', SchoolSchema);

// Admin account schema (simplified for cleanup)
const AccountSchema = new mongoose.Schema({
  tenantId: { type: String, required: true },
  email: { type: String, required: true },
  loginId: { type: String, required: true },
  firstName: String,
  lastName: String,
}, { timestamps: true });

const SchoolAdminAccount = mongoose.model('SchoolAdminAccount', AccountSchema);

async function cleanupTestSchools() {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/school_management');
    console.log('Connected to MongoDB');
    
    // Find test schools (those with common test names)
    const testNames = [
      'test school', 'test_school', 'demo school', 'demo_school',
      'example school', 'example_school', 'sample school', 'sample_school',
      'my school', 'my_school', 'new school', 'new_school'
    ];
    
    const testSchools = await School.find({
      $or: [
        { name: { $in: testNames } },
        { displayName: { $regex: /test|demo|example|sample/i } },
        { name: { $regex: /test|demo|example|sample/i } }
      ]
    });
    
    console.log(`Found ${testSchools.length} test schools:`);
    testSchools.forEach((school, index) => {
      console.log(`${index + 1}. ${school.displayName} (${school.name}) - ${school.tenantId}`);
    });
    
    if (testSchools.length > 0) {
      console.log('\nRemoving test schools and their admin accounts...');
      
      // Get tenant IDs
      const tenantIds = testSchools.map(school => school.tenantId);
      
      // Delete associated admin accounts first
      const deletedAdmins = await SchoolAdminAccount.deleteMany({
        tenantId: { $in: tenantIds }
      });
      console.log(`Deleted ${deletedAdmins.deletedCount} admin accounts`);
      
      // Delete schools
      const deletedSchools = await School.deleteMany({
        _id: { $in: testSchools.map(s => s._id) }
      });
      console.log(`Deleted ${deletedSchools.deletedCount} schools`);
      
      console.log('Cleanup completed successfully!');
    } else {
      console.log('No test schools found to cleanup.');
    }
    
    process.exit(0);
  } catch (error) {
    console.error('Error during cleanup:', error);
    process.exit(1);
  }
}

cleanupTestSchools();