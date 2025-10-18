"use client"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { StudentForm } from "@/components/students/student-form"
import { StudentErrorBoundary } from "@/components/students/student-error-boundary"
import { StudentLoading } from "@/components/students/student-loading"
import { StudentService } from "@/lib/services/student-service"
import { useToast } from "@/hooks/use-toast"
import type { StudentFormData } from "@/types/student"

export default function NewStudentPage() {
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()
  const { toast } = useToast()

  const handleSubmit = async (data: StudentFormData) => {
    setIsLoading(true)
    try {
      const created = await StudentService.createStudent(data)
      toast({
        title: "Success",
        description: "Student created successfully",
        variant: "default",
      })
      router.push(`/students/${created.id}`)
    } catch (error) {
      console.error("Error creating student:", error)
      toast({
        title: "Error",
        description: "Failed to create student. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleCancel = () => {
    router.push("/students")
  }

  return (
    <StudentErrorBoundary>
      <div className="space-y-4 p-4 md:p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Add New Student</h1>
            <p className="text-muted-foreground">Complete the form to register a new student</p>
          </div>
        </div>
        {isLoading ? (
          <StudentLoading variant="form" message="Creating student..." />
        ) : (
          <StudentForm onSubmit={handleSubmit} onCancel={handleCancel} isLoading={isLoading} />
        )}
      </div>
    </StudentErrorBoundary>
  )
}
