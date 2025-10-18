/**
 * Quick fix for existing test users - adds sample personal data
 */

import mongoose from 'mongoose'
import { StudentAccount, TeacherAccount } from './models/Account.js'
import { ENV } from './config/env.js'

async function fixExistingUsers() {
  try {
    console.log('Connecting to MongoDB...')
    await mongoose.connect(ENV.MONGODB_URI)
    console.log('Connected to MongoDB')

    // Update student accounts with sample data
    const studentUpdates = await StudentAccount.updateMany(
      { 
        $or: [
          { firstName: { $exists: false } },
          { firstName: { $eq: '' } },
          { firstName: { $eq: null } }
        ]
      },
      {
        $set: {
          firstName: 'Student',
          lastName: 'User',
          email: function() { return this.loginId },  // Use loginId as email fallback
          phone: '+1-555-0000'
        }
      }
    )

    console.log(`Updated ${studentUpdates.modifiedCount} student accounts`)

    // Update individual student accounts with more realistic data
    const studentAccounts = await StudentAccount.find()
    for (let i = 0; i < studentAccounts.length; i++) {
      const account = studentAccounts[i]
      await StudentAccount.findByIdAndUpdate(account._id, {
        firstName: account.firstName || 'Student',
        lastName: account.lastName || `User ${i + 1}`,
        email: account.email || account.loginId,
        phone: account.phone || `+1-555-010${i}`
      })
    }

    // Update teacher accounts with sample data
    const teacherUpdates = await TeacherAccount.updateMany(
      { 
        $or: [
          { firstName: { $exists: false } },
          { firstName: { $eq: '' } },
          { firstName: { $eq: null } }
        ]
      },
      {
        $set: {
          firstName: 'Teacher',
          lastName: 'User',
          phone: '+1-555-0000'
        }
      }
    )

    console.log(`Updated ${teacherUpdates.modifiedCount} teacher accounts`)

    // Update individual teacher accounts with more realistic data
    const teacherAccounts = await TeacherAccount.find()
    const teacherNames = ['Sarah Johnson', 'Mike Davis', 'Emma Wilson', 'James Smith']
    
    for (let i = 0; i < teacherAccounts.length; i++) {
      const account = teacherAccounts[i]
      const [firstName, lastName] = teacherNames[i % teacherNames.length].split(' ')
      
      await TeacherAccount.findByIdAndUpdate(account._id, {
        firstName: account.firstName || firstName,
        lastName: account.lastName || lastName,
        email: account.email || account.loginId,
        phone: account.phone || `+1-555-020${i}`
      })
    }

    console.log('Fix completed successfully!')
    
    // Display summary
    const studentsWithInfo = await StudentAccount.countDocuments({
      firstName: { $exists: true, $ne: '' },
      lastName: { $exists: true, $ne: '' },
      email: { $exists: true, $ne: '' }
    })
    
    const teachersWithInfo = await TeacherAccount.countDocuments({
      firstName: { $exists: true, $ne: '' },
      lastName: { $exists: true, $ne: '' },
      email: { $exists: true, $ne: '' }
    })

    console.log(`\nFinal Summary:`)
    console.log(`- Student accounts with complete info: ${studentsWithInfo}`)
    console.log(`- Teacher accounts with complete info: ${teachersWithInfo}`)

  } catch (error) {
    console.error('Fix failed:', error)
    process.exit(1)
  } finally {
    await mongoose.connection.close()
    console.log('Database connection closed')
  }
}

// Run fix
fixExistingUsers()