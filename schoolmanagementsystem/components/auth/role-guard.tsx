"use client"

import type React from "react"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { redirectByRole, type UserRole } from "@/lib/auth-client" // remove getRoleFromToken import

export function RoleGuard({
  allow,
  children,
}: {
  allow?: UserRole[] // if omitted, any logged-in user is allowed
  children: React.ReactNode
}) {
  const router = useRouter()
  const [ready, setReady] = useState(false)

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      try {
        const res = await fetch("/api/session/me", { credentials: "include" })
        if (!res.ok) {
          if (!cancelled) router.replace("/auth/login") // redirect path fixed to existing login page
          return
        }
        const data = await res.json().catch(() => null)
        const role = (data?.user?.role as UserRole | undefined) || null
        if (!role) {
          if (!cancelled) router.replace("/auth/login")
          return
        }
        if (allow && !allow.includes(role)) {
          if (!cancelled) redirectByRole(router, role)
          return
        }
        if (!cancelled) setReady(true)
      } catch {
        if (!cancelled) router.replace("/auth/login")
      }
    })()
    return () => {
      cancelled = true
    }
  }, [router, allow])

  if (!ready) return null
  return <>{children}</>
}
