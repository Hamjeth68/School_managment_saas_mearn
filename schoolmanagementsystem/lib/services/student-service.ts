"use client"

import type { Student, StudentFormData, StudentFilters, StudentAnalytics } from '@/types/student'

export class StudentService {
  private static baseUrl = '/api/students'

  // Mock data for development
  private static mockStudents: Student[] = [
    {
      id: "1",
      studentId: "STU001",
      firstName: "John",
      lastName: "Doe",
      email: "john.doe@student.edu",
      phone: "+1234567890",
      dateOfBirth: new Date("1995-03-15"),
      gender: "male",
      nationality: "Indian",
      religion: "Hindu",
      caste: "General",
      category: "general",
      address: {
        street: "123 Main Street",
        city: "Mumbai",
        state: "Maharashtra",
        zipCode: "400001",
        country: "India"
      },
      parentInfo: {
        fatherName: "Robert Doe",
        fatherOccupation: "Engineer",
        fatherPhone: "+1234567891",
        fatherEmail: "robert.doe@email.com",
        motherName: "Jane Doe",
        motherOccupation: "Teacher",
        motherPhone: "+1234567892",
        motherEmail: "jane.doe@email.com",
        guardianName: "Robert Doe",
        guardianRelation: "Father",
        guardianPhone: "+1234567891",
        guardianEmail: "robert.doe@email.com",
        annualIncome: 500000
      },
      academicInfo: {
        grade: "10",
        section: "A",
        rollNumber: "001",
        admissionDate: new Date("2023-04-01"),
        admissionNumber: "ADM001",
        previousSchool: "ABC School",
        status: "active",
        academicYear: "2024-25",
        stream: "Science",
        subjects: ["Mathematics", "Physics", "Chemistry", "Biology", "English"]
      },
      medicalInfo: {
        bloodGroup: "O+",
        allergies: ["Peanuts"],
        medications: [],
        medicalConditions: [],
        emergencyContact: "+1234567891",
        doctorName: "Dr. Smith",
        doctorPhone: "+1234567893",
        insuranceDetails: "Health Insurance Policy #12345"
      },
      transportInfo: {
        busRoute: "Route A",
        pickupPoint: "Main Gate",
        dropPoint: "School Gate",
        transportFee: 5000
      },
      hostelInfo: {
        isHostelite: false,
        roomNumber: "",
        hostelBlock: "",
        hostelFee: 0
      },
      feeInfo: {
        totalFee: 50000,
        paidAmount: 25000,
        pendingAmount: 25000,
        feeStructure: [],
        paymentHistory: [],
        scholarships: []
      },
      documents: [],
      customFields: {},
      tags: ["new_admission", "science_stream"],
      avatar: "/placeholder-user.jpg",
      tenantId: "default",
      createdAt: new Date(),
      updatedAt: new Date(),
      createdBy: "admin",
      lastModifiedBy: "admin"
    },
    // Add more mock students...
  ]

  static async getStudents(filters?: StudentFilters): Promise<{ students: Student[]; total: number }> {
    // In production, this would be an API call
    let filteredStudents = [...this.mockStudents]

    if (filters?.search) {
      const search = filters.search.toLowerCase()
      filteredStudents = filteredStudents.filter(student =>
        student.firstName.toLowerCase().includes(search) ||
        student.lastName.toLowerCase().includes(search) ||
        student.studentId.toLowerCase().includes(search) ||
        student.email.toLowerCase().includes(search)
      )
    }

    if (filters?.grade) {
      filteredStudents = filteredStudents.filter(student =>
        student.academicInfo.grade === filters.grade
      )
    }

    if (filters?.section) {
      filteredStudents = filteredStudents.filter(student =>
        student.academicInfo.section === filters.section
      )
    }

    if (filters?.status) {
      filteredStudents = filteredStudents.filter(student =>
        student.academicInfo.status === filters.status
      )
    }

    return {
      students: filteredStudents,
      total: filteredStudents.length
    }
  }

  static async getStudent(id: string): Promise<Student | null> {
    return this.mockStudents.find(student => student.id === id) || null
  }

  static async createStudent(data: StudentFormData): Promise<Student> {
    const newStudent: Student = {
      id: `STU${Date.now()}`,
      studentId: data.studentId || `STU${Date.now()}`,
      firstName: data.firstName,
      lastName: data.lastName,
      email: data.email,
      phone: data.phone,
      dateOfBirth: new Date(data.dateOfBirth),
      gender: data.gender,
      nationality: data.nationality,
      religion: data.religion,
      caste: data.caste,
      category: data.category,
      address: {
        street: data.street,
        city: data.city,
        state: data.state,
        zipCode: data.zipCode,
        country: data.country
      },
      parentInfo: {
        fatherName: data.fatherName,
        fatherOccupation: data.fatherOccupation,
        fatherPhone: data.fatherPhone,
        fatherEmail: data.fatherEmail,
        motherName: data.motherName,
        motherOccupation: data.motherOccupation,
        motherPhone: data.motherPhone,
        motherEmail: data.motherEmail,
        guardianName: data.guardianName,
        guardianRelation: data.guardianRelation,
        guardianPhone: data.guardianPhone,
        guardianEmail: data.guardianEmail,
        annualIncome: data.annualIncome
      },
      academicInfo: {
        grade: data.grade,
        section: data.section,
        rollNumber: data.rollNumber,
        admissionDate: new Date(data.admissionDate),
        admissionNumber: data.admissionNumber,
        previousSchool: data.previousSchool,
        status: "active",
        academicYear: data.academicYear,
        stream: data.stream,
        subjects: data.subjects
      },
      medicalInfo: {
        bloodGroup: data.bloodGroup,
        allergies: data.allergies,
        medications: data.medications,
        medicalConditions: data.medicalConditions,
        emergencyContact: data.emergencyContact,
        doctorName: data.doctorName,
        doctorPhone: data.doctorPhone,
        insuranceDetails: data.insuranceDetails
      },
      transportInfo: {
        busRoute: data.busRoute,
        pickupPoint: data.pickupPoint,
        dropPoint: data.dropPoint,
        transportFee: data.transportFee
      },
      hostelInfo: {
        isHostelite: data.isHostelite,
        roomNumber: data.roomNumber,
        hostelBlock: data.hostelBlock,
        hostelFee: data.hostelFee
      },
      feeInfo: {
        totalFee: data.totalFee,
        paidAmount: 0,
        pendingAmount: data.totalFee,
        feeStructure: [],
        paymentHistory: [],
        scholarships: []
      },
      documents: [],
      customFields: data.customFields || {},
      tags: data.tags || [],
      avatar: data.avatar,
      tenantId: "default",
      createdAt: new Date(),
      updatedAt: new Date(),
      createdBy: "admin",
      lastModifiedBy: "admin"
    }

    this.mockStudents.push(newStudent)
    return newStudent
  }

  static async updateStudent(id: string, data: Partial<StudentFormData>): Promise<Student> {
    const studentIndex = this.mockStudents.findIndex(student => student.id === id)
    if (studentIndex === -1) {
      throw new Error('Student not found')
    }

    const existingStudent = this.mockStudents[studentIndex]
    const updatedStudent: Student = {
      ...existingStudent,
      ...data,
      updatedAt: new Date(),
      lastModifiedBy: "admin"
    }

    this.mockStudents[studentIndex] = updatedStudent
    return updatedStudent
  }

  static async deleteStudent(id: string): Promise<void> {
    const studentIndex = this.mockStudents.findIndex(student => student.id === id)
    if (studentIndex === -1) {
      throw new Error('Student not found')
    }

    this.mockStudents.splice(studentIndex, 1)
  }

  static async getAnalytics(): Promise<StudentAnalytics> {
    const students = this.mockStudents
    const totalStudents = students.length
    const activeStudents = students.filter(s => s.academicInfo.status === 'active').length
    const newAdmissions = students.filter(s => {
      const admissionDate = new Date(s.academicInfo.admissionDate)
      const oneMonthAgo = new Date()
      oneMonthAgo.setMonth(oneMonthAgo.getMonth() - 1)
      return admissionDate > oneMonthAgo
    }).length

    const gradeDistribution = students.reduce((acc, student) => {
      const grade = student.academicInfo.grade
      acc[grade] = (acc[grade] || 0) + 1
      return acc
    }, {} as Record<string, number>)

    return {
      totalStudents,
      activeStudents,
      newAdmissions,
      graduatedStudents: students.filter(s => s.academicInfo.status === 'graduated').length,
      averageAttendance: 85.5,
      feeCollection: {
        total: students.reduce((sum, s) => sum + s.feeInfo.totalFee, 0),
        collected: students.reduce((sum, s) => sum + s.feeInfo.paidAmount, 0),
        pending: students.reduce((sum, s) => sum + s.feeInfo.pendingAmount, 0),
        overdue: students.filter(s => s.feeInfo.pendingAmount > 0).length
      },
      gradeDistribution,
      performanceMetrics: {
        topPerformers: students.slice(0, 5),
        atRiskStudents: students.slice(0, 3),
        chronicAbsentees: students.slice(0, 2)
      }
    }
  }

  static async searchStudents(query: string): Promise<Student[]> {
    const search = query.toLowerCase()
    return this.mockStudents.filter(student =>
      student.firstName.toLowerCase().includes(search) ||
      student.lastName.toLowerCase().includes(search) ||
      student.studentId.toLowerCase().includes(search) ||
      student.email.toLowerCase().includes(search) ||
      student.academicInfo.grade.includes(search) ||
      student.academicInfo.section.toLowerCase().includes(search)
    )
  }

  static async exportStudents(format: 'pdf' | 'excel' | 'csv', filters?: any): Promise<string> {
    // In production, this would generate and return a download URL
    await new Promise(resolve => setTimeout(resolve, 1000))
    return `https://api.school.edu/exports/students.${format}`
  }

  static async performBulkOperation(operationData: any): Promise<any> {
    // In production, this would make an API call to perform the bulk operation
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    return {
      success: true,
      processed: operationData.studentIds.length,
      errors: 0,
      message: `Successfully performed ${operationData.operation} on ${operationData.studentIds.length} students`
    }
  }

  static async bulkUpdate(studentIds: string[], updates: Partial<StudentFormData>): Promise<void> {
    studentIds.forEach(id => {
      const studentIndex = this.mockStudents.findIndex(s => s.id === id)
      if (studentIndex !== -1) {
        this.mockStudents[studentIndex] = {
          ...this.mockStudents[studentIndex],
          ...updates,
          updatedAt: new Date(),
          lastModifiedBy: "admin"
        } as Student
      }
    })
  }
}
