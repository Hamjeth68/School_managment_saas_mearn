import { connectDatabase } from "./config/database.js";
import { School } from "./models/School.js";
import { SaasOwnerAccount, SchoolAdminAccount } from "./models/Account.js";
import { hashPassword } from "./utils/password.js";

async function seedSchools() {
  try {
    console.log('Connecting to database...');
    await connectDatabase();
    console.log('Connected to database successfully');

    // Get a SaaS owner for the createdBy field
    const saasOwner = await SaasOwnerAccount.findOne({}).exec();
    if (!saasOwner) {
      console.error('No SaaS owner found. Please create a SaaS owner account first.');
      process.exit(1);
    }

    console.log(`Using SaaS owner: ${saasOwner.email}`);

    // Clear existing schools (optional - for testing)
    await School.deleteMany({});
    await SchoolAdminAccount.deleteMany({});
    console.log('Cleared existing schools and admins');

    // Create sample schools
    const schoolsData = [
      {
        tenantId: `school_${Date.now()}_001`,
        name: "greenwood_high_school",
        displayName: "Greenwood High School",
        description: "A prestigious educational institution",
        address: {
          street: "123 Oak Street",
          city: "Springfield",
          state: "IL",
          zipCode: "62701",
          country: "USA"
        },
        contactInfo: {
          email: "admin@greenwood.edu",
          phone: "+1-555-0123",
          website: "https://greenwood.edu"
        },
        subscription: {
          plan: "premium" as const,
          status: "active" as const,
          startDate: new Date(),
          endDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000), // 1 year
          maxStudents: 1000,
          maxTeachers: 50,
          features: ["analytics", "sms", "api_access"]
        },
        isActive: true,
        createdBy: saasOwner._id.toString(),
        settings: {
          timezone: "America/Chicago",
          currency: "USD",
          language: "en",
          academicYearStart: "September",
          weekStartsOn: "Monday" as const
        }
      },
      {
        tenantId: `school_${Date.now()}_002`,
        name: "riverside_elementary",
        displayName: "Riverside Elementary School",
        description: "Quality education for young minds",
        address: {
          street: "456 River Road",
          city: "Riverside",
          state: "CA",
          zipCode: "92501",
          country: "USA"
        },
        contactInfo: {
          email: "contact@riverside-elem.edu",
          phone: "+1-555-0456"
        },
        subscription: {
          plan: "standard" as const,
          status: "active" as const,
          startDate: new Date(),
          endDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000),
          maxStudents: 500,
          maxTeachers: 25,
          features: ["basic_analytics"]
        },
        isActive: true,
        createdBy: saasOwner._id.toString(),
        settings: {
          timezone: "America/Los_Angeles",
          currency: "USD",
          language: "en",
          academicYearStart: "August",
          weekStartsOn: "Monday" as const
        }
      },
      {
        tenantId: `school_${Date.now()}_003`,
        name: "mountain_view_academy",
        displayName: "Mountain View Academy",
        description: "Excellence in education since 1995",
        address: {
          street: "789 Mountain View Drive",
          city: "Denver",
          state: "CO",
          zipCode: "80201",
          country: "USA"
        },
        contactInfo: {
          email: "info@mountainview.academy",
          phone: "+1-555-0789"
        },
        subscription: {
          plan: "basic" as const,
          status: "trial" as const,
          startDate: new Date(),
          endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days trial
          maxStudents: 200,
          maxTeachers: 15,
          features: []
        },
        isActive: true,
        createdBy: saasOwner._id.toString(),
        settings: {
          timezone: "America/Denver",
          currency: "USD",
          language: "en",
          academicYearStart: "September",
          weekStartsOn: "Monday" as const
        }
      },
      {
        tenantId: `school_${Date.now()}_004`,
        name: "sunset_middle_school",
        displayName: "Sunset Middle School",
        description: "Bridging elementary and high school education",
        address: {
          street: "321 Sunset Boulevard",
          city: "Phoenix",
          state: "AZ",
          zipCode: "85001",
          country: "USA"
        },
        contactInfo: {
          email: "admin@sunset-middle.edu",
          phone: "+1-555-0321"
        },
        subscription: {
          plan: "standard" as const,
          status: "suspended" as const,
          startDate: new Date(Date.now() - 180 * 24 * 60 * 60 * 1000), // Started 6 months ago
          endDate: new Date(Date.now() + 185 * 24 * 60 * 60 * 1000),
          maxStudents: 400,
          maxTeachers: 20,
          features: ["basic_analytics"]
        },
        isActive: false,
        createdBy: saasOwner._id.toString(),
        settings: {
          timezone: "America/Phoenix",
          currency: "USD",
          language: "en",
          academicYearStart: "August",
          weekStartsOn: "Monday" as const
        }
      },
      {
        tenantId: `school_${Date.now()}_005`,
        name: "tech_innovation_high",
        displayName: "Tech Innovation High School",
        description: "Preparing students for the digital future",
        address: {
          street: "555 Innovation Way",
          city: "Austin",
          state: "TX",
          zipCode: "73301",
          country: "USA"
        },
        contactInfo: {
          email: "hello@techinnovation.edu",
          phone: "+1-555-0555"
        },
        subscription: {
          plan: "premium" as const,
          status: "active" as const,
          startDate: new Date(),
          endDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000),
          maxStudents: 800,
          maxTeachers: 40,
          features: ["analytics", "sms", "api_access", "custom_branding"]
        },
        isActive: true,
        createdBy: saasOwner._id.toString(),
        settings: {
          timezone: "America/Chicago",
          currency: "USD",
          language: "en",
          academicYearStart: "August",
          weekStartsOn: "Monday" as const
        }
      }
    ];

    console.log(`Creating ${schoolsData.length} schools...`);

    for (const schoolData of schoolsData) {
      // Create school
      const school = new School(schoolData);
      await school.save();
      
      // Create admin for each school
      const adminPassword = await hashPassword('admin123');
      const admin = new SchoolAdminAccount({
        tenantId: school.tenantId,
        loginId: schoolData.contactInfo.email,
        email: schoolData.contactInfo.email,
        passwordHash: adminPassword,
        firstName: 'Admin',
        lastName: 'User',
        phone: schoolData.contactInfo.phone || '',
        isActive: schoolData.isActive,
        permissions: [
          "students:read", "students:write", "students:delete",
          "teachers:read", "teachers:write", "teachers:delete",
          "parents:read", "parents:write",
          "academics:read", "academics:write", "academics:delete",
          "fees:read", "fees:write",
          "hr:read", "hr:write",
          "attendance:read", "attendance:write",
          "reports:read",
          "settings:read", "settings:write"
        ],
        schoolId: school._id.toString(),
        createdBy: saasOwner._id.toString()
      });
      await admin.save();

      console.log(`✅ Created: ${school.displayName} (${school.tenantId}) with admin: ${admin.email}`);
    }

    // Verify creation
    const totalSchools = await School.countDocuments({});
    const totalAdmins = await SchoolAdminAccount.countDocuments({});
    
    console.log(`\n🎉 Successfully created ${totalSchools} schools with ${totalAdmins} admin accounts`);
    
    // Show summary
    const activeSchools = await School.countDocuments({ isActive: true });
    const inactiveSchools = await School.countDocuments({ isActive: false });
    const planBreakdown = await School.aggregate([
      { $group: { _id: '$subscription.plan', count: { $sum: 1 } } }
    ]);
    
    console.log(`\nSummary:`);
    console.log(`- Active: ${activeSchools}`);
    console.log(`- Inactive: ${inactiveSchools}`);
    console.log(`- Plans:`, planBreakdown.map(p => `${p._id}: ${p.count}`).join(', '));

    process.exit(0);

  } catch (error) {
    console.error('Seed error:', error);
    process.exit(1);
  }
}

seedSchools();