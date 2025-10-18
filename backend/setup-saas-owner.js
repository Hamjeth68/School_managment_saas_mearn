/**
 * Setup script to create the initial SaaS Owner account
 * 
 * This script creates the first SaaS Owner account that can then create School Admins.
 * 
 * Run with: node setup-saas-owner.js
 */

import mongoose from 'mongoose'
import bcrypt from 'bcryptjs'
import dotenv from 'dotenv'
dotenv.config()

// Import the SaasOwnerAccount model
const { Schema, model } = mongoose

const BaseAccount = {
  loginId: { type: String, required: true, index: true },
  passwordHash: { type: String, required: true },
  isActive: { type: Boolean, default: true },
  lastLogin: Date,
  loginAttempts: { type: Number, default: 0 },
  lockedUntil: Date,
  passwordResetToken: String,
  passwordResetExpiry: Date,
  twoFactorEnabled: { type: Boolean, default: false },
  twoFactorSecret: String,
  tenantId: { type: String, required: true, index: true },
}

const SaasOwnerAccountSchema = new Schema(
  {
    ...BaseAccount,
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    phone: String,
    permissions: { type: [String], default: ["create_schools", "manage_subscriptions", "view_analytics"] },
    tenantId: { type: String, default: "saas_platform", index: true },
  },
  { timestamps: true }
)

SaasOwnerAccountSchema.index({ loginId: 1 }, { unique: true })

const SaasOwnerAccount = model("SaasOwnerAccount", SaasOwnerAccountSchema)

async function setupSaasOwner() {
  try {
    // Connect to MongoDB
    const mongoUri = process.env.MONGODB_URI || process.env.DATABASE_URL || 'mongodb://localhost:27017/school-management'
    console.log('📡 Connecting to MongoDB...')
    await mongoose.connect(mongoUri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    })
    console.log('✅ Connected to MongoDB')

    // Check if SaaS Owner already exists
    const existingOwner = await SaasOwnerAccount.findOne({ tenantId: "saas_platform" })
    if (existingOwner) {
      console.log('⚠️  SaaS Owner already exists with email:', existingOwner.email)
      console.log('   Use this account to login and create School Admins.')
      return
    }

    // Create SaaS Owner account
    const saasOwnerData = {
      loginId: 'abhinandmaurya',
      email: 'abhinandmaurya@saas-platform.com',
      firstName: 'Abhinand',
      lastName: 'Maurya',
      phone: '+91-9876543210',
      passwordHash: await bcrypt.hash('Abhi@1602', 12), // Strong password hash
      tenantId: 'saas_platform',
      permissions: [
        'create_schools',
        'manage_subscriptions', 
        'view_analytics',
        'manage_platform',
        'access_all_tenants'
      ],
      isActive: true
    }

    const saasOwner = await SaasOwnerAccount.create(saasOwnerData)
    
    console.log('🎉 SaaS Owner account created successfully!')
    console.log('📧 Email/Login ID:', saasOwnerData.loginId)
    console.log('🔑 Password: Abhi@1602')
    console.log('🆔 Account ID:', saasOwner._id.toString())
    console.log('🏢 Tenant ID:', saasOwnerData.tenantId)
    
    console.log('\n📋 Next Steps:')
    console.log('1. Start your application server')
    console.log('2. Login with the credentials above')
    console.log('3. Create School Admin accounts using POST /api/users/createSchoolAdmin')
    console.log('4. School Admins can then create Teachers and Parents for their schools')

  } catch (error) {
    console.error('💥 Error setting up SaaS Owner:', error.message)
    if (error.code === 11000) {
      console.log('   This usually means a SaaS Owner with this email already exists.')
    }
  } finally {
    await mongoose.disconnect()
    console.log('📡 Disconnected from MongoDB')
  }
}

// Additional utility function to create a test School Admin
async function createTestSchoolAdmin() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/school-management')

    // Import SchoolAdminAccount model (simplified for this script)
    const SchoolAdminAccountSchema = new Schema({
      ...BaseAccount,
      firstName: { type: String, required: true },
      lastName: { type: String, required: true },
      email: { type: String, required: true },
      phone: String,
      schoolId: { type: String, required: true, index: true },
      permissions: { type: [String], default: ["manage_teachers", "manage_students", "manage_parents", "view_reports"] },
    }, { timestamps: true })

    const SchoolAdminAccount = model("SchoolAdminAccount", SchoolAdminAccountSchema)

    const testSchoolAdmin = {
      loginId: 'admin@testschool.edu',
      email: 'admin@testschool.edu',
      firstName: 'Test',
      lastName: 'School Admin',
      phone: '+1-555-TEST-SCHOOL',
      passwordHash: await bcrypt.hash('school123', 12),
      tenantId: 'test-school-tenant',
      schoolId: 'test-school-id',
      permissions: ["manage_teachers", "manage_students", "manage_parents", "view_reports"],
      isActive: true
    }

    await SchoolAdminAccount.create(testSchoolAdmin)
    console.log('🏫 Test School Admin created')
    console.log('📧 Email:', testSchoolAdmin.loginId)
    console.log('🔑 Password: school123')

  } catch (error) {
    console.error('Error creating test school admin:', error.message)
  } finally {
    await mongoose.disconnect()
  }
}

// Check command line arguments
const args = process.argv.slice(2)

if (args.includes('--with-test-school')) {
  setupSaasOwner().then(() => createTestSchoolAdmin())
} else if (args.includes('--test-school-only')) {
  createTestSchoolAdmin()
} else {
  setupSaasOwner()
}