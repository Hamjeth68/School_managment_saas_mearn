export interface Fee {
  id: string
  studentId: string
  studentName: string
  class: string
  feeType: "tuition" | "transport" | "library" | "exam" | "activity"
  amount: number
  dueDate: Date
  paidDate?: Date
  status: "pending" | "paid" | "overdue" | "partial"
  paymentMethod?: "cash" | "card" | "bank_transfer" | "online"
  receiptNumber?: string
}

export interface LibraryBook {
  id: string
  title: string
  author: string
  isbn: string
  category: string
  totalCopies: number
  availableCopies: number
  location: string
  publishedYear: number
}

export interface BookIssue {
  id: string
  bookId: string
  bookTitle: string
  studentId: string
  studentName: string
  issueDate: Date
  dueDate: Date
  returnDate?: Date
  status: "issued" | "returned" | "overdue"
  fineAmount?: number
}

export interface TransportRoute {
  id: string
  routeName: string
  driverName: string
  vehicleNumber: string
  capacity: number
  currentOccupancy: number
  stops: string[]
  departureTime: string
  arrivalTime: string
  status: "active" | "inactive" | "maintenance"
}

export interface Report {
  id: string
  title: string
  type: "attendance" | "academic" | "financial" | "student" | "teacher"
  generatedBy: string
  generatedDate: Date
  parameters: Record<string, any>
  data: any[]
  format: "pdf" | "excel" | "csv"
}
