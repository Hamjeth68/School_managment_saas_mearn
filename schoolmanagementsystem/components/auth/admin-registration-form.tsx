"use client"

import { useState, useMemo } from "react"
import { useRouter } from "next/navigation"
import bcrypt from "bcryptjs"
import useSWR from "swr"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { cn } from "@/lib/utils"
import { toast } from "@/hooks/use-toast"

const RegistrationSchema = z.object({
  username: z
    .string()
    .min(3, "Username must be at least 3 characters")
    .max(64, "Username is too long")
    .regex(/^[a-zA-Z0-9._-]+$/, "Only letters, numbers, dot, dash, underscore"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .regex(/[A-Z]/, "Include at least 1 uppercase letter")
    .regex(/[a-z]/, "Include at least 1 lowercase letter")
    .regex(/[0-9]/, "Include at least 1 number")
    .regex(/[^A-Za-z0-9]/, "Include at least 1 special character"),
  role: z.enum(["teacher", "student"], {
    required_error: "Role is required",
    invalid_type_error: "Role is invalid",
  }),
})

type RegistrationValues = z.infer<typeof RegistrationSchema>

const fetcher = (url: string) => fetch(url).then((r) => r.json())

export function AdminRegistrationForm({ className }: { className?: string }) {
  const router = useRouter()
  const [submitting, setSubmitting] = useState(false)

  const form = useForm<RegistrationValues>({
    resolver: zodResolver(RegistrationSchema),
    defaultValues: { username: "", password: "", role: "teacher" },
    mode: "onChange",
  })

  // Real-time username availability validation using SWR (debounced)
  const username = form.watch("username")
  const debouncedUsername = useDebounce(username, 400)
  const { data: validateData, isLoading: validating } = useSWR(
    debouncedUsername ? `/api/session/validate?username=${encodeURIComponent(debouncedUsername)}` : null,
    fetcher,
  )

  const isUsernameTaken = validateData?.exists === true

  async function onSubmit(values: RegistrationValues) {
    try {
      setSubmitting(true)

      if (isUsernameTaken) {
        toast({ title: "Username already exists", variant: "destructive" })
        return
      }

      // Hash the password in the browser with bcryptjs before sending
      const salt = await bcrypt.genSalt(10)
      const passwordHash = await bcrypt.hash(values.password, salt)

      // Endpoint can be adjusted; this assumes a registration endpoint
      const base = process.env.NEXT_PUBLIC_API_BASE_URL || ""
      const res = await fetch(`${base}/api/users/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: values.username,
          passwordHash,
          role: values.role,
        }),
      })

      if (!res.ok) {
        const err = await safeJson(res)
        throw new Error(err?.message || "Failed to register user")
      }

      toast({ title: "User created successfully" })
      router.replace("/admin")
    } catch (err: any) {
      toast({ title: "Registration failed", description: err.message, variant: "destructive" })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className={cn("max-w-md w-full space-y-6", className)}>
      <div>
        <h1 className="text-2xl font-semibold text-pretty">Create User</h1>
        <p className="text-sm text-muted-foreground">Admins can create Teacher and Student accounts.</p>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
          <FormField
            control={form.control}
            name="username"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Username</FormLabel>
                <FormControl>
                  <Input placeholder="e.g. john.smith" autoComplete="username" {...field} />
                </FormControl>
                <FormMessage />
                {field.value && (
                  <p className={cn("text-xs", isUsernameTaken ? "text-destructive" : "text-muted-foreground")}>
                    {validating
                      ? "Checking availability..."
                      : isUsernameTaken
                        ? "Username is already taken"
                        : "Username is available"}
                  </p>
                )}
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Password</FormLabel>
                <FormControl>
                  <Input type="password" placeholder="Strong password" autoComplete="new-password" {...field} />
                </FormControl>
                <FormMessage />
                <PasswordHints password={field.value} />
              </FormItem>
            )}
          />

          <div className="grid grid-cols-1 gap-4">
            <FormField
              control={form.control}
              name="role"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Role</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select role" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="teacher">Teacher</SelectItem>
                      <SelectItem value="student">Student</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <Button type="submit" className="w-full" disabled={submitting}>
            {submitting ? "Creating..." : "Create User"}
          </Button>
        </form>
      </Form>
    </div>
  )
}

function useDebounce<T>(value: T, delay = 400) {
  const [debounced, setDebounced] = useState(value)
  useMemo(() => {
    const t = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(t)
  }, [value, delay])
  return debounced
}

function PasswordHints({ password }: { password?: string }) {
  if (!password) return null
  const checks = [
    { label: "8+ chars", ok: password.length >= 8 },
    { label: "Uppercase", ok: /[A-Z]/.test(password) },
    { label: "Lowercase", ok: /[a-z]/.test(password) },
    { label: "Number", ok: /[0-9]/.test(password) },
    { label: "Special", ok: /[^A-Za-z0-9]/.test(password) },
  ]
  return (
    <ul className="mt-2 grid grid-cols-2 gap-1 text-xs text-muted-foreground">
      {checks.map((c) => (
        <li key={c.label} className={cn(c.ok ? "text-emerald-600" : "text-muted-foreground")}>
          {c.ok ? "✓" : "•"} {c.label}
        </li>
      ))}
    </ul>
  )
}

async function safeJson(res: Response) {
  try {
    return await res.json()
  } catch {
    return null
  }
}
