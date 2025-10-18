import { z } from "zod"

export const gradeCreateSchema = z.object({
  studentId: z.string().min(1),
  classId: z.string().optional(),
  subjectId: z.string().optional(),
  assignment: z.string().optional(),
  score: z.number().nonnegative(),
  total: z.number().positive(),
  grade: z.string().optional(),
  date: z.coerce.date().optional(),
  teacherId: z.string().optional(),
  term: z.string().optional(),
})

export const gradeUpdateSchema = gradeCreateSchema.partial()

export const gradeBulkUpdateSchema = z.object({
  grades: z.array(
    z.object({
      id: z.string().min(1),
      score: z.number().optional(),
      total: z.number().optional(),
      grade: z.string().optional(),
      assignment: z.string().optional(),
      date: z.coerce.date().optional(),
      classId: z.string().optional(),
      subjectId: z.string().optional(),
      term: z.string().optional(),
    }),
  ),
})

export const curriculumUnitCreateSchema = z.object({
  subjectId: z.string().min(1),
  title: z.string().min(1),
  description: z.string().optional(),
  gradeLevel: z.string().optional(),
  unitNumber: z.number().optional(),
  objectives: z.array(z.string()).optional(),
  resources: z.array(z.string()).optional(),
  startDate: z.coerce.date().optional(),
  endDate: z.coerce.date().optional(),
  progress: z.number().min(0).max(100).optional(),
})
export const curriculumUnitUpdateSchema = curriculumUnitCreateSchema.partial()

export const calendarEventCreateSchema = z.object({
  title: z.string().min(1),
  description: z.string().optional(),
  type: z.string().optional(),
  startDate: z.coerce.date(),
  endDate: z.coerce.date().optional(),
  location: z.string().optional(),
  classId: z.string().optional(),
  subjectId: z.string().optional(),
})
export const calendarEventUpdateSchema = calendarEventCreateSchema.partial()

export const subjectCreateSchema = z.object({
  name: z.string().min(1),
  code: z.string().min(1),
  department: z.string().optional(),
  gradeLevels: z.array(z.string()).optional(),
  active: z.boolean().optional(),
})
export const subjectUpdateSchema = subjectCreateSchema.partial()

export const classCreateSchema = z.object({
  name: z.string().min(1),
  gradeLevel: z.string().optional(),
  section: z.string().optional(),
  homeroomTeacherId: z.string().optional(),
  capacity: z.number().int().positive().optional(),
  subjectIds: z.array(z.string()).optional(),
})
export const classUpdateSchema = classCreateSchema.partial()
