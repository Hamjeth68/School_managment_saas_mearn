export interface Assignment {
  id: string
  title: string
  description: string
  classId: string
  className: string
  subjectId: string
  subjectName: string
  teacherId: string
  teacherName: string
  dueDate: Date
  maxPoints: number
  attachments?: string[]
  instructions: string
  status: "draft" | "published" | "closed"
  createdAt: Date
  updatedAt: Date
}

export interface AssignmentSubmission {
  id: string
  assignmentId: string
  studentId: string
  studentName: string
  submittedAt: Date
  content: string
  attachments?: string[]
  grade?: number
  feedback?: string
  status: "submitted" | "graded" | "late" | "missing"
  gradedBy?: string
  gradedAt?: Date
}

export interface Exam {
  id: string
  title: string
  description: string
  classId: string
  className: string
  subjectId: string
  subjectName: string
  teacherId: string
  teacherName: string
  examDate: Date
  duration: number // in minutes
  maxMarks: number
  examType: "quiz" | "midterm" | "final" | "unit-test"
  status: "scheduled" | "ongoing" | "completed" | "cancelled"
  createdAt: Date
  updatedAt: Date
}

export interface ExamResult {
  id: string
  examId: string
  studentId: string
  studentName: string
  marksObtained: number
  maxMarks: number
  percentage: number
  grade: string
  remarks?: string
  submittedAt?: Date
  gradedBy: string
  gradedAt: Date
}

export interface Grade {
  id: string
  studentId: string
  subjectId: string
  subjectName: string
  classId: string
  term: "first" | "second" | "third" | "final"
  academicYear: string
  assignments: number
  quizzes: number
  midterm: number
  final: number
  total: number
  letterGrade: string
  gpa: number
  teacherId: string
  createdAt: Date
  updatedAt: Date
}

export interface GradeEntry {
  id: string
  studentId: string
  studentName: string
  assignment: string
  grade: string
  points: number
  maxPoints: number
  percentage: number
  submittedAt: Date
  gradedAt?: Date
  feedback?: string
}

export interface CurriculumUnit {
  id: string
  title: string
  subject: string
  grade: string
  duration: string
  objectives: string[]
  status: "planned" | "active" | "completed"
  progress: number
  resources: string[]
}

export interface AcademicCalendarEvent {
  id: string
  title: string
  type: "exam" | "holiday" | "event" | "deadline" | "meeting"
  date: Date
  endDate?: Date
  description: string
  classes: string[]
  priority: "high" | "medium" | "low"
  color: string
}

export interface Subject {
  id: string
  name: string
  code: string
  description: string
  gradeLevel: string
  credits: number
  teacherId: string
  teacherName: string
  isActive: boolean
  createdAt: Date
  updatedAt: Date
}

export interface Class {
  id: string
  name: string
  gradeLevel: string
  section: string
  classTeacherId: string
  classTeacherName: string
  studentCount: number
  maxCapacity: number
  subjects: string[]
  isActive: boolean
  createdAt: Date
  updatedAt: Date
}
