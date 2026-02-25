import * as SecureStore from "expo-secure-store"
import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react"
import { getCurrentUser, login } from "../services/auth"
import type { AuthUser, LoginPayload } from "../types/auth"

const AUTH_TOKEN_KEY = "auth_token"

type AuthContextValue = {
  user: AuthUser | null
  token: string | null
  loading: boolean
  signIn: (payload: LoginPayload) => Promise<void>
  signOut: () => Promise<void>
  refreshUser: () => Promise<void>
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null)
  const [token, setToken] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let isMounted = true

    const bootstrap = async () => {
      setLoading(true)
      const storedToken = await SecureStore.getItemAsync(AUTH_TOKEN_KEY)

      if (!storedToken) {
        if (isMounted) setLoading(false)
        return
      }

      try {
        const response = await getCurrentUser(storedToken)
        if (isMounted) {
          setToken(storedToken)
          setUser(response.user)
        }
      } catch {
        await SecureStore.deleteItemAsync(AUTH_TOKEN_KEY)
        if (isMounted) {
          setToken(null)
          setUser(null)
        }
      } finally {
        if (isMounted) setLoading(false)
      }
    }

    bootstrap()

    return () => {
      isMounted = false
    }
  }, [])

  const signIn = useCallback(async (payload: LoginPayload) => {
    const response = await login(payload)
    await SecureStore.setItemAsync(AUTH_TOKEN_KEY, response.token)
    setToken(response.token)
    setUser(response.user)
  }, [])

  const signOut = useCallback(async () => {
    setToken(null)
    setUser(null)
    await SecureStore.deleteItemAsync(AUTH_TOKEN_KEY)
  }, [])

  const refreshUser = useCallback(async () => {
    if (!token) return
    const response = await getCurrentUser(token)
    setUser(response.user)
  }, [token])

  const value = useMemo(
    () => ({
      user,
      token,
      loading,
      signIn,
      signOut,
      refreshUser
    }),
    [user, token, loading, signIn, signOut, refreshUser]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
