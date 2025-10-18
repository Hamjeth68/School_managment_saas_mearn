"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { Formik, Form, Field, ErrorMessage } from "formik"
import * as Yup from "yup"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useAuth } from "@/contexts/auth-context"
import { Loader2, GraduationCap, Shield, BookOpen, Heart, ArrowLeft } from "lucide-react"
import Link from "next/link"
import type { UserRole } from "@/types/auth"

const roleConfig = {
  admin: {
    icon: Shield,
    color: "text-red-600",
    bgColor: "bg-red-50",
    description: "System administrator with full access",
  },
  teacher: {
    icon: BookOpen,
    color: "text-blue-600",
    bgColor: "bg-blue-50",
    description: "Educator managing classes and students",
  },
  student: {
    icon: GraduationCap,
    color: "text-green-600",
    bgColor: "bg-green-50",
    description: "Student accessing coursework and grades",
  },
  parent: {
    icon: Heart,
    color: "text-purple-600",
    bgColor: "bg-purple-50",
    description: "Parent monitoring child's progress",
  },
}

const validationSchema = Yup.object({
  name: Yup.string()
    .min(2, "Name must be at least 2 characters")
    .max(50, "Name must be less than 50 characters")
    .required("Full name is required"),
  email: Yup.string().email("Invalid email address").required("Email is required"),
  password: Yup.string()
    .min(8, "Password must be at least 8 characters")
    .matches(/[A-Z]/, "Password must contain at least one uppercase letter")
    .matches(/[a-z]/, "Password must contain at least one lowercase letter")
    .matches(/[0-9]/, "Password must contain at least one number")
    .required("Password is required"),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref("password")], "Passwords must match")
    .required("Please confirm your password"),
  schoolId: Yup.string().required("School ID is required"),
})

interface FormValues {
  name: string
  email: string
  password: string
  confirmPassword: string
  schoolId: string
}

export function RegisterForm() {
  const [selectedRole, setSelectedRole] = useState<UserRole>("student")
  const [error, setError] = useState("")
  const { register, isLoading } = useAuth()
  const router = useRouter()

  const initialValues: FormValues = {
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    schoolId: "school-1",
  }

  const handleSubmit = async (values: FormValues) => {
    setError("")

    const success = await register({
      name: values.name,
      email: values.email,
      password: values.password,
      role: selectedRole,
      schoolId: values.schoolId,
    })

    if (success) {
      router.push("/dashboard")
    } else {
      setError("Registration failed. Please try again.")
    }
  }

  const SelectedIcon = roleConfig[selectedRole].icon

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-2xl"
      >
        <div className="text-center mb-8">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="flex justify-center mb-4"
          >
            <div className="p-4 bg-primary rounded-full">
              <GraduationCap className="h-10 w-10 text-primary-foreground" />
            </div>
          </motion.div>
          <h1 className="text-3xl font-serif font-bold text-foreground mb-2">Join EduManage</h1>
          <p className="text-muted-foreground">Create your account to get started</p>
        </div>

        <Card className="w-full">
          <CardHeader>
            <CardTitle className="text-2xl font-serif text-center">Create Account</CardTitle>
            <CardDescription className="text-center">Choose your role and fill in your details</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs value={selectedRole} onValueChange={(value) => setSelectedRole(value as UserRole)}>
              <TabsList className="grid w-full grid-cols-4 mb-6">
                {Object.entries(roleConfig).map(([role, config]) => {
                  const IconComponent = config.icon
                  return (
                    <TabsTrigger
                      key={role}
                      value={role}
                      className="flex flex-col gap-1 h-16 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                    >
                      <IconComponent className="h-4 w-4" />
                      <span className="text-xs capitalize">{role}</span>
                    </TabsTrigger>
                  )
                })}
              </TabsList>

              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedRole}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className={`p-4 rounded-lg mb-6 ${roleConfig[selectedRole].bgColor}`}
                >
                  <div className="flex items-center gap-3">
                    <SelectedIcon className={`h-5 w-5 ${roleConfig[selectedRole].color}`} />
                    <div>
                      <h3 className={`font-semibold capitalize ${roleConfig[selectedRole].color}`}>{selectedRole}</h3>
                      <p className="text-sm text-muted-foreground">{roleConfig[selectedRole].description}</p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              <Formik initialValues={initialValues} validationSchema={validationSchema} onSubmit={handleSubmit}>
                {({ errors, touched }) => (
                  <Form className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name</Label>
                      <Field
                        as={Input}
                        id="name"
                        name="name"
                        placeholder="Enter your full name"
                        className={errors.name && touched.name ? "border-red-500" : ""}
                      />
                      <ErrorMessage name="name" component="p" className="text-sm text-red-500" />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address</Label>
                      <Field
                        as={Input}
                        id="email"
                        name="email"
                        type="email"
                        placeholder="Enter your email"
                        className={errors.email && touched.email ? "border-red-500" : ""}
                      />
                      <ErrorMessage name="email" component="p" className="text-sm text-red-500" />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="password">Password</Label>
                      <Field
                        as={Input}
                        id="password"
                        name="password"
                        type="password"
                        placeholder="Create a strong password"
                        className={errors.password && touched.password ? "border-red-500" : ""}
                      />
                      <ErrorMessage name="password" component="p" className="text-sm text-red-500" />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="confirmPassword">Confirm Password</Label>
                      <Field
                        as={Input}
                        id="confirmPassword"
                        name="confirmPassword"
                        type="password"
                        placeholder="Confirm your password"
                        className={errors.confirmPassword && touched.confirmPassword ? "border-red-500" : ""}
                      />
                      <ErrorMessage name="confirmPassword" component="p" className="text-sm text-red-500" />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="schoolId">School ID</Label>
                      <Field
                        as={Input}
                        id="schoolId"
                        name="schoolId"
                        placeholder="Enter your school ID"
                        className={errors.schoolId && touched.schoolId ? "border-red-500" : ""}
                      />
                      <ErrorMessage name="schoolId" component="p" className="text-sm text-red-500" />
                    </div>

                    {error && (
                      <Alert variant="destructive">
                        <AlertDescription>{error}</AlertDescription>
                      </Alert>
                    )}

                    <Button
                      type="submit"
                      className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                      disabled={isLoading}
                    >
                      {isLoading ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Creating Account...
                        </>
                      ) : (
                        "Create Account"
                      )}
                    </Button>
                  </Form>
                )}
              </Formik>
            </Tabs>

            <div className="mt-6 text-center space-y-4">
              <p className="text-sm text-muted-foreground">
                Already have an account?{" "}
                <Link href="/login" className="text-primary hover:underline font-medium">
                  Sign in here
                </Link>
              </p>

              <Link
                href="/login"
                className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to Login
              </Link>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}
