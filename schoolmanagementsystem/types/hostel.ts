export interface HostelRoom {
  id: string
  roomNumber: string
  blockName: string
  floor: number
  roomType: "single" | "double" | "triple" | "quad"
  capacity: number
  currentOccupancy: number
  amenities: string[]
  status: "available" | "occupied" | "maintenance" | "reserved"
  monthlyRent: number
}

export interface HostelStudent {
  id: string
  studentId: string
  studentName: string
  class: string
  roomId: string
  roomNumber: string
  checkInDate: Date
  checkOutDate?: Date
  guardianContact: string
  emergencyContact: string
  medicalInfo?: string
  status: "active" | "inactive" | "suspended"
}

export interface MessMenu {
  id: string
  date: Date
  mealType: "breakfast" | "lunch" | "dinner" | "snacks"
  items: string[]
  specialDiet?: string[]
  cost: number
}

export interface MaintenanceRequest {
  id: string
  roomId: string
  roomNumber: string
  studentId: string
  studentName: string
  issueType: "plumbing" | "electrical" | "furniture" | "cleaning" | "other"
  description: string
  priority: "low" | "medium" | "high" | "urgent"
  status: "pending" | "in-progress" | "completed" | "cancelled"
  reportedDate: Date
  completedDate?: Date
  assignedTo?: string
  cost?: number
}

export interface HostelStaff {
  id: string
  name: string
  role: "warden" | "assistant-warden" | "security" | "maintenance" | "mess-staff"
  contactNumber: string
  email: string
  shift: "morning" | "evening" | "night" | "full-time"
  blockAssigned?: string
  joinDate: Date
  status: "active" | "inactive"
}
