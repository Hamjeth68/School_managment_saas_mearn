import type { Student } from "@/types/student"
import type { Teacher } from "@/types/teacher"
import type { AttendanceRecord } from "@/types/attendance"

interface Class {
  id: string
  name: string
  grade: string
  section: string
  teacher: string
  students: number
  schedule: string
}

export const mockStudents: Student[] = [
  {
    id: "1",
    studentId: "STU001",
    firstName: "Emma",
    lastName: "Johnson",
    email: "emma.johnson@student.edu",
    phone: "+1234567890",
    dateOfBirth: new Date("2008-05-15"),
    gender: "female",
    address: {
      street: "123 Oak Street",
      city: "Springfield",
      state: "IL",
      zipCode: "62701",
      country: "USA",
    },
    parentInfo: {
      fatherName: "Robert Johnson",
      motherName: "Sarah Johnson",
      guardianPhone: "+1234567891",
      guardianEmail: "robert.johnson@email.com",
    },
    academicInfo: {
      grade: "10",
      section: "A",
      rollNumber: "001",
      admissionDate: new Date("2020-08-15"),
      status: "active",
    },
    medicalInfo: {
      bloodGroup: "A+",
      allergies: "None",
      medications: "None",
      emergencyContact: "+1234567891",
    },
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: "2",
    studentId: "STU002",
    firstName: "Michael",
    lastName: "Davis",
    email: "michael.davis@student.edu",
    phone: "+1234567892",
    dateOfBirth: new Date("2007-09-22"),
    gender: "male",
    address: {
      street: "456 Pine Avenue",
      city: "Springfield",
      state: "IL",
      zipCode: "62702",
      country: "USA",
    },
    parentInfo: {
      fatherName: "James Davis",
      motherName: "Lisa Davis",
      guardianPhone: "+1234567893",
      guardianEmail: "james.davis@email.com",
    },
    academicInfo: {
      grade: "11",
      section: "B",
      rollNumber: "002",
      admissionDate: new Date("2019-08-15"),
      status: "active",
    },
    medicalInfo: {
      bloodGroup: "B+",
      allergies: "Peanuts",
      medications: "None",
      emergencyContact: "+1234567893",
    },
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: "3",
    studentId: "STU003",
    firstName: "Sophia",
    lastName: "Wilson",
    email: "sophia.wilson@student.edu",
    phone: "+1234567894",
    dateOfBirth: new Date("2008-12-03"),
    gender: "female",
    address: {
      street: "789 Maple Drive",
      city: "Springfield",
      state: "IL",
      zipCode: "62703",
      country: "USA",
    },
    parentInfo: {
      fatherName: "David Wilson",
      motherName: "Jennifer Wilson",
      guardianPhone: "+1234567895",
      guardianEmail: "david.wilson@email.com",
    },
    academicInfo: {
      grade: "10",
      section: "A",
      rollNumber: "003",
      admissionDate: new Date("2020-08-15"),
      status: "active",
    },
    medicalInfo: {
      bloodGroup: "A+",
      allergies: "None",
      medications: "None",
      emergencyContact: "+1234567895",
    },
    createdAt: new Date(),
    updatedAt: new Date(),
  },
]

export const mockTeachers: Teacher[] = [
  {
    id: "1",
    employeeId: "EMP001",
    firstName: "Dr. Sarah",
    lastName: "Thompson",
    email: "sarah.thompson@school.edu",
    phone: "+1234567896",
    dateOfBirth: new Date("1985-03-12"),
    gender: "female",
    address: {
      street: "321 University Ave",
      city: "Springfield",
      state: "IL",
      zipCode: "62704",
      country: "USA",
    },
    employmentInfo: {
      department: "Mathematics",
      position: "Senior Teacher",
      subjects: ["Algebra", "Geometry", "Calculus"],
      joinDate: new Date("2015-08-15"),
      salary: 65000,
      employmentType: "full-time",
      status: "active",
    },
    qualifications: [
      {
        degree: "Ph.D. in Mathematics",
        institution: "University of Illinois",
        year: 2012,
      },
      {
        degree: "M.S. in Mathematics",
        institution: "Northwestern University",
        year: 2008,
      },
    ],
    emergencyContact: {
      name: "John Thompson",
      relationship: "Spouse",
      phone: "+1234567897",
    },
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: "2",
    employeeId: "EMP002",
    firstName: "Mr. James",
    lastName: "Rodriguez",
    email: "james.rodriguez@school.edu",
    phone: "+1234567898",
    dateOfBirth: new Date("1982-07-25"),
    gender: "male",
    address: {
      street: "654 College Street",
      city: "Springfield",
      state: "IL",
      zipCode: "62705",
      country: "USA",
    },
    employmentInfo: {
      department: "Science",
      position: "Head of Department",
      subjects: ["Physics", "Chemistry", "Biology"],
      joinDate: new Date("2012-08-15"),
      salary: 72000,
      employmentType: "full-time",
      status: "active",
    },
    qualifications: [
      {
        degree: "M.S. in Physics",
        institution: "University of Chicago",
        year: 2010,
      },
      {
        degree: "B.S. in Physics",
        institution: "Illinois Institute of Technology",
        year: 2006,
      },
    ],
    emergencyContact: {
      name: "Maria Rodriguez",
      relationship: "Spouse",
      phone: "+1234567899",
    },
    createdAt: new Date(),
    updatedAt: new Date(),
  },
]

export const mockAttendanceRecords: AttendanceRecord[] = [
  {
    id: "1",
    studentId: "STU001",
    studentName: "Emma Johnson",
    class: "Grade 10-A",
    date: new Date("2024-01-15"),
    status: "present",
    checkInTime: "08:30",
    remarks: "",
  },
  {
    id: "2",
    studentId: "STU002",
    studentName: "Michael Davis",
    class: "Grade 11-B",
    date: new Date("2024-01-15"),
    status: "absent",
    checkInTime: "",
    remarks: "Sick leave",
  },
  {
    id: "3",
    studentId: "STU003",
    studentName: "Sophia Wilson",
    class: "Grade 10-A",
    date: new Date("2024-01-15"),
    status: "late",
    checkInTime: "09:15",
    remarks: "Traffic delay",
  },
  {
    id: "4",
    studentId: "STU001",
    studentName: "Emma Johnson",
    class: "Grade 10-A",
    date: new Date("2024-01-14"),
    status: "present",
    checkInTime: "08:25",
    remarks: "",
  },
  {
    id: "5",
    studentId: "STU002",
    studentName: "Michael Davis",
    class: "Grade 11-B",
    date: new Date("2024-01-14"),
    status: "present",
    checkInTime: "08:35",
    remarks: "",
  },
]

export const mockClasses: Class[] = [
  {
    id: "1",
    name: "Mathematics - Grade 10A",
    grade: "10",
    section: "A",
    teacher: "Dr. Sarah Thompson",
    students: 25,
    schedule: "Mon, Wed, Fri - 9:00 AM"
  },
  {
    id: "2",
    name: "Physics - Grade 11B",
    grade: "11",
    section: "B", 
    teacher: "Mr. James Rodriguez",
    students: 22,
    schedule: "Tue, Thu - 10:00 AM"
  },
  {
    id: "3",
    name: "Chemistry - Grade 12A",
    grade: "12",
    section: "A",
    teacher: "Dr. Emily Chen",
    students: 18,
    schedule: "Mon, Wed, Fri - 11:00 AM"
  }
]
