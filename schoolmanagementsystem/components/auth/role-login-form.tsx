"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import useSWR from "swr"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { toast } from "@/hooks/use-toast"
import { redirectByRole, type UserRole } from "@/lib/auth-client" // remove getRoleFromToken/setToken

const LoginSchema = z.object({
  username: z.string().min(1, "Username is required"),
  password: z.string().min(1, "Password is required"),
})

type LoginValues = z.infer<typeof LoginSchema>

const fetcher = (url: string) => fetch(url, { credentials: "include" }).then((r) => r.json())

export function RoleLoginForm() {
  const router = useRouter()
  const [submitting, setSubmitting] = useState(false)

  const { control, handleSubmit, watch } = useForm<LoginValues>({
    resolver: zodResolver(LoginSchema),
    defaultValues: { username: "", password: "" },
    mode: "onChange",
  })

  const username = watch("username")
  const { data: existsData } = useSWR(
    username ? `/api/session/validate?username=${encodeURIComponent(username)}` : null,
    fetcher,
  )
  const userExists = existsData?.exists

  async function onSubmit(values: LoginValues) {
    try {
      setSubmitting(true)
      const base = process.env.NEXT_PUBLIC_API_BASE_URL || ""
      const res = await fetch(`${base}/api/session/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include", // ensure cookie set
        body: JSON.stringify({ loginId: values.username, password: values.password }), // match API contract
      })
      if (!res.ok) {
        const err = await safeJson(res)
        throw new Error(err?.error || err?.message || "Invalid credentials")
      }
      const data = await res.json().catch(() => null)
      const role = (data?.user?.role as UserRole | undefined) || null // read role from response
      if (!role) {
        toast({ title: "Login failed", description: "Missing role in response", variant: "destructive" })
        return
      }
      toast({ title: "Welcome back!" })
      redirectByRole(router, role)
    } catch (err: any) {
      toast({ title: "Sign in failed", description: err?.message || "Please try again", variant: "destructive" })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="max-w-md w-full space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Sign in</h1>
        <p className="text-sm text-muted-foreground">
          {userExists === false ? "No account found for this username." : "Enter your credentials to continue."}
        </p>
      </div>
      <Form {...{ control }}>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <FormField
            control={control}
            name="username"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Username</FormLabel>
                <FormControl>
                  <Input autoComplete="username" placeholder="your.username" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Password</FormLabel>
                <FormControl>
                  <Input type="password" autoComplete="current-password" placeholder="••••••••" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button className="w-full" type="submit" disabled={submitting}>
            {submitting ? "Signing in..." : "Sign in"}
          </Button>
          <div className="text-sm text-center">
            <a className="underline text-primary hover:opacity-90" href="/auth/forgot-password">
              Forgot password?
            </a>
          </div>
        </form>
      </Form>
    </div>
  )
}

async function safeJson(res: Response) {
  try {
    return await res.json()
  } catch {
    return null
  }
}
