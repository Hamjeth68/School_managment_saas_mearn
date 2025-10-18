export interface AttendanceRecord {
  id: string
  studentId: string
  classId: string
  date: Date
  status: "present" | "absent" | "late" | "excused"
  notes?: string
  markedBy: string
  markedAt: Date
}

export interface ClassAttendance {
  id: string
  classId: string
  className: string
  date: Date
  totalStudents: number
  presentCount: number
  absentCount: number
  lateCount: number
  excusedCount: number
  records: AttendanceRecord[]
  markedBy: string
  markedAt: Date
}

export interface AttendanceStats {
  studentId: string
  totalDays: number
  presentDays: number
  absentDays: number
  lateDays: number
  excusedDays: number
  attendancePercentage: number
}

export interface AttendanceSummary {
  id: string
  className: string
  date: Date
  presentCount: number
  totalStudents: number
  absentCount: number
  lateCount: number
  excusedCount: number
}
