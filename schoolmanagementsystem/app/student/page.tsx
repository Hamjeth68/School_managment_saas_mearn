"use client"

import { RoleGuard } from "@/components/auth/role-guard"
import { StudentHomeDashboard } from "@/components/student/student-home-dashboard"

export default function StudentDashboard() {
  return (
    <RoleGuard allow={["student"]}>
      <main className="px-6 py-8 space-y-8">
        <h1 className="text-3xl font-semibold text-pretty">Student Dashboard</h1>
        <StudentHomeDashboard />
      </main>
    </RoleGuard>
  )
}
