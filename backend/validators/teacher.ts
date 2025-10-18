import { z } from "zod"

export const teacherCreateSchema = z.object({
  // Personal
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  email: z.string().email(),
  phone: z.string().optional(),
  dateOfBirth: z.string().optional(),
  gender: z.enum(["male", "female", "other", "prefer-not-to-say"]).optional(),
  // Address
  street: z.string().optional(),
  city: z.string().optional(),
  state: z.string().optional(),
  zipCode: z.string().optional(),
  country: z.string().optional(),
  // Employment
  employeeId: z.string().min(1),
  department: z.string().min(1),
  position: z.string().min(1),
  subjects: z.array(z.string()).optional(),
  joinDate: z.string().optional(),
  salary: z.coerce.number().optional(),
  employmentType: z.enum(["full-time", "part-time", "contract", "temporary"]).optional(),
  status: z.enum(["active", "inactive", "on-leave"]).optional(),
  workSchedule: z.string().optional(),
  // Qualifications
  highestDegree: z.string().optional(),
  institution: z.string().optional(),
  graduationYear: z.coerce.number().optional(),
  certifications: z.array(z.string()).optional(),
  // Emergency
  emergencyContactName: z.string().optional(),
  emergencyContactRelation: z.string().optional(),
  emergencyContactPhone: z.string().optional(),
  emergencyContactEmail: z.string().optional(),
  // Additional
  bio: z.string().optional(),
  specializations: z.array(z.string()).optional(),
  languages: z.array(z.string()).optional(),
  experience: z.coerce.number().optional(),
  avatar: z.string().optional(),
})

export const teacherUpdateSchema = teacherCreateSchema.partial()
