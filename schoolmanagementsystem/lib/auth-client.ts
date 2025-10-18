"use client"

import type { AppRouterInstance } from "next/dist/shared/lib/app-router-context"

const STORAGE_KEY = "auth_token"

export type UserRole = "admin" | "teacher" | "student" | "parent"

export function setToken(token: string) {
  try {
    localStorage.setItem(STORAGE_KEY, token)
  } catch {}
}

export function getToken(): string | null {
  try {
    return localStorage.getItem(STORAGE_KEY)
  } catch {
    return null
  }
}

export function clearToken() {
  try {
    localStorage.removeItem(STORAGE_KEY)
  } catch {}
}

export function getRoleFromToken(token?: string | null): UserRole | null {
  const t = token ?? getToken()
  if (!t) return null
  try {
    const payload = parseJwt(t)
    const role = payload?.role as UserRole | undefined
    if (role === "admin" || role === "teacher" || role === "student" || role === "parent") return role
    return null
  } catch {
    return null
  }
}

export function redirectByRole(router: AppRouterInstance, role: UserRole) {
  if (role === "admin") router.replace("/admin")
  else if (role === "teacher") router.replace("/teacher")
  else if (role === "student") router.replace("/student")
  else router.replace("/dashboard")
}

function parseJwt(token: string): any {
  const base64Url = token.split(".")[1]
  if (!base64Url) return null
  const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/")
  const jsonPayload = decodeURIComponent(
    atob(base64)
      .split("")
      .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
      .join(""),
  )
  return JSON.parse(jsonPayload)
}

export async function getCurrentUser(): Promise<{ id: string; email: string; name?: string; role?: UserRole } | null> {
  try {
    const res = await fetch("/api/session/me", { credentials: "include" })
    if (!res.ok) return null
    const data = await res.json().catch(() => null)
    return data?.user ?? null
  } catch {
    return null
  }
}

export async function getCurrentRole(): Promise<UserRole | null> {
  const user = await getCurrentUser()
  return (user?.role as UserRole | undefined) || null
}
