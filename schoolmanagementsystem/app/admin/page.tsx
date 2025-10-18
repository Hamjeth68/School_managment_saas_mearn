"use client"

import { RoleGuard } from "@/components/auth/role-guard"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export default function AdminDashboard() {
  return (
    <RoleGuard allow={["admin"]}>
      <main className="px-6 py-8 space-y-8">
        <h1 className="text-3xl font-semibold text-pretty">Admin Dashboard</h1>
        <div className="grid gap-6 md:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle>Manage Users</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">Create and manage Teachers and Students.</p>
              <Button asChild>
                <a href="/auth/register">Create User</a>
              </Button>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Schools</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">Manage school profiles and configurations.</p>
              <Button variant="secondary">Open</Button>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Settings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">System, roles, permissions, and security.</p>
              <Button variant="outline">Settings</Button>
            </CardContent>
          </Card>
        </div>
      </main>
    </RoleGuard>
  )
}
