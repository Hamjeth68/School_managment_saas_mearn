"use client"
import { useState } from "react"
import { AdminLayout } from "@/components/layouts/AdminLayout"
import { ClassManagement } from "@/components/classes/class-management"
import { mockClasses } from "@/lib/mock-data"
import type { Class } from "@/types/class"

export default function ClassesPage() {
  const [classes] = useState<Class[]>(mockClasses)

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold">Class Management</h1>
          <p className="text-muted-foreground">Manage classes, sections, and class assignments</p>
        </div>
        <ClassManagement classes={classes} />
      </div>
    </AdminLayout>
  )
}
