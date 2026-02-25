export type UserRole = "saas_owner" | "school_admin" | "teacher" | "student" | "parent"

export type SchoolInfo = {
  id?: string
  name?: string
  tenantId?: string
}

export type AuthUser = {
  id: string
  loginId: string
  firstName?: string
  lastName?: string
  email?: string
  phone?: string
  role: UserRole
  tenantId: string
  permissions?: string[]
  school?: SchoolInfo
}

export type LoginPayload = {
  loginId: string
  password: string
  tenantId?: string
}

export type LoginResponse = {
  message?: string
  token: string
  user: AuthUser
  expiresAt?: string
}

export type CurrentUserResponse = {
  user: AuthUser
}
