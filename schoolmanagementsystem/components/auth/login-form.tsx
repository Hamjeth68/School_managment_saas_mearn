"use client"

import type React from "react"
import useSWR from "swr"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { useAuth } from "@/contexts/auth-context"
import { Loader2, GraduationCap, Shield, BookOpen, Heart } from "lucide-react"

const roleCards = [
  {
    role: "Admin",
    email: "admin@school.edu",
    password: "password",
    icon: Shield,
    description: "Full system access and management",
    color: "bg-red-500 hover:bg-red-600",
    textColor: "text-red-600",
    bgColor: "bg-red-50 border-red-200",
  },
  {
    role: "Teacher",
    email: "teacher@school.edu",
    password: "password",
    icon: BookOpen,
    description: "Manage classes, students, and academics",
    color: "bg-blue-500 hover:bg-blue-600",
    textColor: "text-blue-600",
    bgColor: "bg-blue-50 border-blue-200",
  },
  {
    role: "Student",
    email: "student@school.edu",
    password: "password",
    icon: GraduationCap,
    description: "Access assignments, grades, and schedule",
    color: "bg-green-500 hover:bg-green-600",
    textColor: "text-green-600",
    bgColor: "bg-green-50 border-green-200",
  },
  {
    role: "Parent",
    email: "parent@school.edu",
    password: "password",
    icon: Heart,
    description: "Monitor child's progress and activities",
    color: "bg-purple-500 hover:bg-purple-600",
    textColor: "text-purple-600",
    bgColor: "bg-purple-50 border-purple-200",
  },
]

const fetcher = (url: string) => fetch(url).then((r) => r.json())

export function LoginForm() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [showManualLogin, setShowManualLogin] = useState(false)
  const { login, isLoading } = useAuth()
  const router = useRouter()

  const { data: validation, isLoading: validating } = useSWR(
    email && email.length > 3 ? `/api/session/validate?loginId=${encodeURIComponent(email)}` : null,
    fetcher,
    { revalidateOnFocus: false },
  )

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    const success = await login({ email, password })
    if (success) {
      router.push("/dashboard")
    } else {
      setError("Invalid email or password")
    }
  }

  const handleRoleLogin = async (roleEmail: string, rolePassword: string) => {
    setError("")
    const success = await login({ email: roleEmail, password: rolePassword })
    if (success) {
      router.push("/dashboard")
    } else {
      setError("Login failed")
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4 py-8">
      <div className="w-full max-w-4xl">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="p-4 bg-primary rounded-full">
              <GraduationCap className="h-10 w-10 text-primary-foreground" />
            </div>
          </div>
          <h1 className="text-3xl font-serif font-bold text-foreground mb-2">EduManage School System</h1>
          <p className="text-muted-foreground">Choose your role to access the system</p>
        </div>

        {!showManualLogin ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              {roleCards.map((roleCard) => {
                const IconComponent = roleCard.icon
                return (
                  <Card
                    key={roleCard.role}
                    className={`cursor-pointer transition-all duration-200 hover:shadow-lg ${roleCard.bgColor} border-2`}
                  >
                    <CardHeader className="text-center pb-3">
                      <div className="flex justify-center mb-3">
                        <div className={`p-3 rounded-full ${roleCard.color}`}>
                          <IconComponent className="h-6 w-6 text-white" />
                        </div>
                      </div>
                      <CardTitle className={`text-lg font-serif ${roleCard.textColor}`}>{roleCard.role}</CardTitle>
                      <CardDescription className="text-xs text-muted-foreground">
                        {roleCard.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <div className="space-y-2 text-xs text-center mb-4">
                        <p className="font-medium">Demo Account:</p>
                        <p className="text-muted-foreground break-all">{roleCard.email}</p>
                        <p className="text-muted-foreground">Password: {roleCard.password}</p>
                      </div>
                      <Button
                        onClick={() => handleRoleLogin(roleCard.email, roleCard.password)}
                        className={`w-full ${roleCard.color} text-white`}
                        disabled={isLoading}
                      >
                        {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : `Login as ${roleCard.role}`}
                      </Button>
                    </CardContent>
                  </Card>
                )
              })}
            </div>

            <div className="text-center">
              <Button
                variant="outline"
                onClick={() => setShowManualLogin(true)}
                className="text-muted-foreground hover:text-foreground"
              >
                Use Manual Login Instead
              </Button>
            </div>
          </>
        ) : (
          <Card className="w-full max-w-md mx-auto">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl font-serif font-bold text-foreground">Manual Login</CardTitle>
              <CardDescription className="text-muted-foreground">Enter your credentials manually</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className={`bg-input ${validation?.exists ? "border-green-500" : email ? "border-destructive" : ""}`}
                  />
                  <p className="text-xs text-muted-foreground">
                    {validating
                      ? "Checking account..."
                      : email
                        ? validation?.exists
                          ? "Account found"
                          : "No account found"
                        : ""}
                  </p>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <Input
                    id="password"
                    type="password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="bg-input"
                  />
                </div>
                {error && (
                  <Alert variant="destructive">
                    <AlertDescription>{error}</AlertDescription>
                  </Alert>
                )}
                <div className="flex items-center justify-between">
                  <Button
                    type="submit"
                    className="bg-primary hover:bg-primary/90 text-primary-foreground"
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Signing in...
                      </>
                    ) : (
                      "Sign In"
                    )}
                  </Button>
                  <a href="/forgot-password" className="text-sm text-primary hover:underline">
                    Forgot password?
                  </a>
                </div>
              </form>
              <div className="mt-4 text-center">
                <Button
                  variant="ghost"
                  onClick={() => setShowManualLogin(false)}
                  className="text-muted-foreground hover:text-foreground"
                >
                  Back to Role Cards
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {error && !showManualLogin && (
          <div className="mt-4 max-w-md mx-auto">
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          </div>
        )}
      </div>
    </div>
  )
}
