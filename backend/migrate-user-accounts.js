/**
 * Migration script to sync existing User Account data with Student/Teacher collections
 * This fixes the issue where Teacher and Student accounts don't have personal info
 */

import mongoose from 'mongoose'
import { StudentAccount, TeacherAccount } from './models/Account.js'
import { Student } from './models/Student.js'
import { Teacher } from './models/Teacher.js'
import { ENV } from './config/env.js'

async function migrateUserAccounts() {
  try {
    console.log('Connecting to MongoDB...')
    await mongoose.connect(ENV.MONGODB_URI)
    console.log('Connected to MongoDB')

    // Sync Student accounts
    console.log('Starting Student account migration...')
    const studentAccounts = await StudentAccount.find({
      $or: [
        { firstName: { $exists: false } },
        { lastName: { $exists: false } },
        { email: { $exists: false } }
      ]
    })

    console.log(`Found ${studentAccounts.length} student accounts to update`)

    for (const account of studentAccounts) {
      try {
        const studentData = await Student.findOne({
          tenantId: account.tenantId,
          studentId: account.studentId
        })

        if (studentData) {
          await StudentAccount.findByIdAndUpdate(account._id, {
            firstName: studentData.firstName,
            lastName: studentData.lastName,
            email: studentData.email,
            phone: studentData.phone
          })
          console.log(`Updated student account: ${account.loginId}`)
        } else {
          console.warn(`No student data found for account: ${account.loginId} (studentId: ${account.studentId})`)
        }
      } catch (error) {
        console.error(`Error updating student account ${account.loginId}:`, error.message)
      }
    }

    // Sync Teacher accounts
    console.log('Starting Teacher account migration...')
    const teacherAccounts = await TeacherAccount.find({
      $or: [
        { firstName: { $exists: false } },
        { lastName: { $exists: false } },
        { email: { $exists: false } }
      ]
    })

    console.log(`Found ${teacherAccounts.length} teacher accounts to update`)

    for (const account of teacherAccounts) {
      try {
        const teacherData = await Teacher.findOne({
          tenantId: account.tenantId,
          employeeId: account.teacherId
        })

        if (teacherData) {
          await TeacherAccount.findByIdAndUpdate(account._id, {
            firstName: teacherData.firstName,
            lastName: teacherData.lastName,
            email: teacherData.email,
            phone: teacherData.phone
          })
          console.log(`Updated teacher account: ${account.loginId}`)
        } else {
          console.warn(`No teacher data found for account: ${account.loginId} (teacherId: ${account.teacherId})`)
        }
      } catch (error) {
        console.error(`Error updating teacher account ${account.loginId}:`, error.message)
      }
    }

    console.log('Migration completed successfully!')
    
    // Display summary
    const updatedStudents = await StudentAccount.countDocuments({
      firstName: { $exists: true },
      lastName: { $exists: true },
      email: { $exists: true }
    })
    
    const updatedTeachers = await TeacherAccount.countDocuments({
      firstName: { $exists: true },
      lastName: { $exists: true },
      email: { $exists: true }
    })

    console.log(`\nSummary:`)
    console.log(`- Student accounts with complete info: ${updatedStudents}`)
    console.log(`- Teacher accounts with complete info: ${updatedTeachers}`)

  } catch (error) {
    console.error('Migration failed:', error)
    process.exit(1)
  } finally {
    await mongoose.connection.close()
    console.log('Database connection closed')
  }
}

// Run migration
migrateUserAccounts()