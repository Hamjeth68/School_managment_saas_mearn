export type UserRole = "admin" | "teacher" | "student" | "parent"

export interface User {
  id: string
  email: string
  name: string
  role: UserRole
  avatar?: string
  schoolId: string
  createdAt: Date
  updatedAt: Date
}

export interface AuthState {
  user: User | null
  isLoading: boolean
  isAuthenticated: boolean
}

export interface LoginCredentials {
  email: string
  password: string
}

export interface RegisterData {
  email: string
  password: string
  name: string
  role: UserRole
  schoolId: string
}
