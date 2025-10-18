import mongoose from 'mongoose';

// School schema
const ContactInfoSchema = new mongoose.Schema({
  phone: String,
  email: { type: String, required: true },
  website: String,
  fax: String,
}, { _id: false });

const AddressSchema = new mongoose.Schema({
  street: { type: String, required: true },
  city: { type: String, required: true },
  state: { type: String, required: true },
  zipCode: { type: String, required: true },
  country: { type: String, required: true },
}, { _id: false });

const SubscriptionSchema = new mongoose.Schema({
  plan: { type: String, enum: ["basic", "standard", "premium"], default: "basic" },
  status: { type: String, enum: ["active", "inactive", "suspended", "trial"], default: "trial" },
  startDate: { type: Date, default: Date.now },
  endDate: Date,
  maxStudents: { type: Number, default: 100 },
  maxTeachers: { type: Number, default: 10 },
  features: { type: [String], default: [] },
}, { _id: false });

const SchoolSchema = new mongoose.Schema({
  tenantId: { type: String, required: true, unique: true, index: true },
  name: { type: String, required: true },
  displayName: { type: String, required: true },
  description: String,
  establishedYear: Number,
  schoolType: { type: String, enum: ["public", "private", "charter", "international"], default: "private" },
  address: { type: AddressSchema, required: true },
  contactInfo: { type: ContactInfoSchema, required: true },
  logo: String,
  domain: String,
  settings: {
    timezone: { type: String, default: "UTC" },
    currency: { type: String, default: "USD" },
    language: { type: String, default: "en" },
    academicYearStart: { type: String, default: "April" },
    weekStartsOn: { type: String, enum: ["Monday", "Sunday"], default: "Monday" },
  },
  subscription: { type: SubscriptionSchema, required: true },
  isActive: { type: Boolean, default: true },
  createdBy: String,
  lastModifiedBy: String,
}, { timestamps: true });

const School = mongoose.model('School', SchoolSchema);

async function checkExistingSchools() {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/school_management');
    console.log('Connected to MongoDB');
    
    const schools = await School.find({});
    console.log(`Found ${schools.length} existing schools:`);
    
    schools.forEach((school, index) => {
      console.log(`\n${index + 1}. School:`, {
        id: school._id,
        name: school.name,
        displayName: school.displayName,
        domain: school.domain || '(no domain)',
        contactEmail: school.contactInfo?.email || '(no email)',
        tenantId: school.tenantId,
        isActive: school.isActive
      });
    });
    
    // Check for potential duplicates
    console.log('\n--- Checking for potential conflicts ---');
    
    const names = schools.map(s => s.name.toLowerCase());
    const domains = schools.map(s => s.domain?.toLowerCase()).filter(Boolean);
    const emails = schools.map(s => s.contactInfo?.email?.toLowerCase()).filter(Boolean);
    
    console.log('School names (lowercase):', names);
    console.log('Domains (lowercase):', domains);
    console.log('Contact emails (lowercase):', emails);
    
    // Check for duplicate names
    const duplicateNames = names.filter((name, index) => names.indexOf(name) !== index);
    if (duplicateNames.length > 0) {
      console.log('DUPLICATE NAMES FOUND:', duplicateNames);
    }
    
    // Check for duplicate domains
    const duplicateDomains = domains.filter((domain, index) => domains.indexOf(domain) !== index);
    if (duplicateDomains.length > 0) {
      console.log('DUPLICATE DOMAINS FOUND:', duplicateDomains);
    }
    
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

checkExistingSchools();