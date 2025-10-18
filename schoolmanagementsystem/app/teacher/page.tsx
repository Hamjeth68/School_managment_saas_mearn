"use client"

import { RoleGuard } from "@/components/auth/role-guard"
import { TeacherDashboard as TeacherDashboardComponent } from "@/components/teacher/teacher-dashboard"

export default function TeacherDashboard() {
  return (
    <RoleGuard allow={["teacher"]}>
      <main className="px-6 py-8 space-y-8">
        <h1 className="text-3xl font-semibold text-pretty">Teacher Dashboard</h1>
        <TeacherDashboardComponent />
      </main>
    </RoleGuard>
  )
}
