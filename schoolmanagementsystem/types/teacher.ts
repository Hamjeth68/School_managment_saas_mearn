export interface Teacher {
  id: string
  employeeId: string
  firstName: string
  lastName: string
  email: string
  phone: string
  dateOfBirth: Date
  gender: "male" | "female" | "other"
  address: {
    street: string
    city: string
    state: string
    zipCode: string
    country: string
  }
  employmentInfo: {
    department: string
    position: string
    subjects: string[]
    joinDate: Date
    salary: number
    employmentType: "full-time" | "part-time" | "contract"
    status: "active" | "inactive" | "on-leave"
  }
  qualifications: {
    degree: string
    institution: string
    year: number
  }[]
  emergencyContact: {
    name: string
    relationship: string
    phone: string
  }
  avatar?: string
  createdAt: Date
  updatedAt: Date
}

export interface TeacherFormData {
  firstName: string
  lastName: string
  email: string
  phone: string
  dateOfBirth: string
  gender: "male" | "female" | "other"
  street: string
  city: string
  state: string
  zipCode: string
  country: string
  department: string
  position: string
  subjects: string[]
  joinDate: string
  salary: number
  employmentType: "full-time" | "part-time" | "contract"
  degree: string
  institution: string
  year: number
  emergencyContactName: string
  emergencyContactRelationship: string
  emergencyContactPhone: string
}
