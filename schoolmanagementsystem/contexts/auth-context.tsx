"use client"

import type React from "react"
import { createContext, useContext, useEffect, useState, useCallback } from "react"

type Role = "admin" | "teacher" | "student" | "parent"
type User = { id: string; email: string; role: Role; tenantId?: string } | null

interface AuthContextType {
  user: User
  isAuthenticated: boolean
  isLoading: boolean
  login: (args: { email: string; password: string }) => Promise<boolean>
  register: (args: { email: string; password: string; role?: Role }) => Promise<boolean>
  logout: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User>(null)
  const [isLoading, setIsLoading] = useState(true)

  const fetchMe = useCallback(async () => {
    try {
      const resp = await fetch("/api/session/me", { credentials: "include" })
      if (resp.ok) {
        const data = await resp.json()
        setUser(data.user)
      } else {
        setUser(null)
      }
    } catch {
      setUser(null)
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchMe()
  }, [fetchMe])

  const login = useCallback(async ({ email, password }: { email: string; password: string }) => {
    try {
      const resp = await fetch("/api/session/login", {
        method: "POST",
        headers: { "content-type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ loginId: email, password }),
      })
      if (!resp.ok) return false
      const data = await resp.json()
      setUser(data.user)
      return true
    } catch {
      return false
    }
  }, [])

  // Stubbed register to keep shape; not used in this flow
  const register = useCallback(async () => {
    return false
  }, [])

  const logout = useCallback(async () => {
    try {
      await fetch("/api/session/logout", { method: "POST", credentials: "include" })
    } finally {
      setUser(null)
    }
  }, [])

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) {
    return {
      user: null,
      isAuthenticated: false,
      isLoading: false,
      login: async () => false,
      register: async () => false,
      logout: async () => {},
    }
  }
  return ctx
}
