import { apiRequest } from "./api"
import type { CurrentUserResponse, LoginPayload, LoginResponse } from "../types/auth"

export async function login(payload: LoginPayload): Promise<LoginResponse> {
  return apiRequest<LoginResponse>("/api/auth/login", {
    method: "POST",
    body: payload
  })
}

export async function getCurrentUser(token: string): Promise<CurrentUserResponse> {
  return apiRequest<CurrentUserResponse>("/api/auth/me", { token })
}
