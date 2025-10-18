"use client"
import { useState } from "react"
import { AdminLayout } from "@/components/layouts/AdminLayout"
import { TeacherList } from "@/components/teachers/teacher-list"
import { mockTeachers } from "@/lib/mock-data"
import { useRouter } from "next/navigation"
import type { Teacher } from "@/types/teacher"

export default function TeachersPage() {
  const [teachers] = useState<Teacher[]>(mockTeachers)
  const router = useRouter()

  const handleView = (teacher: Teacher) => {
    router.push(`/teachers/${teacher.id}`)
  }

  const handleEdit = (teacher: Teacher) => {
    router.push(`/teachers/${teacher.id}/edit`)
  }

  const handleDelete = (teacherId: string) => {
    // In a real app, you'd make an API call to delete the teacher
    console.log("Delete teacher:", teacherId)
    // Show confirmation dialog, then delete
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        <TeacherList teachers={teachers} onView={handleView} onEdit={handleEdit} onDelete={handleDelete} />
      </div>
    </AdminLayout>
  )
}
