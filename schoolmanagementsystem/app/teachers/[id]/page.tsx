"use client"
import { useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { AdminLayout } from "@/components/layouts/AdminLayout"
import { TeacherProfile } from "@/components/teachers/teacher-profile"
import { mockTeachers } from "@/lib/mock-data"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Edit } from "lucide-react"
import Link from "next/link"

export default function TeacherDetailPage() {
  const params = useParams()
  const router = useRouter()
  const teacherId = params.id as string

  const [teacher] = useState(() => mockTeachers.find((t) => t.id === teacherId))

  if (!teacher) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-muted-foreground">Teacher Not Found</h2>
            <p className="text-muted-foreground mt-2">The requested teacher could not be found.</p>
            <Button asChild className="mt-4">
              <Link href="/teachers">Back to Teachers</Link>
            </Button>
          </div>
        </div>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="outline" asChild>
              <Link href="/teachers">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Teachers
              </Link>
            </Button>
            <div>
              <h1 className="text-3xl font-serif font-bold">
                {teacher.firstName} {teacher.lastName}
              </h1>
              <p className="text-muted-foreground">Employee ID: {teacher.employeeId}</p>
            </div>
          </div>
          <Button asChild>
            <Link href={`/teachers/${teacher.id}/edit`}>
              <Edit className="mr-2 h-4 w-4" />
              Edit Teacher
            </Link>
          </Button>
        </div>

        <TeacherProfile teacher={teacher} />
      </div>
    </AdminLayout>
  )
}
