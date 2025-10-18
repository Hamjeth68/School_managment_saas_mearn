"use client"

import useSWR from "swr"
import { AdminLayout } from "@/components/layouts/AdminLayout"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { BarChart3, Users, ClipboardList, TrendingUp } from "lucide-react"

const fetcher = (url: string) => fetch(url, { headers: { "x-tenant-id": "demo" } }).then((r) => r.json())

export default function HRDashboardPage() {
  const { data, isLoading } = useSWR("/api/hr/overview", fetcher, { revalidateOnFocus: false })

  const headcount = data?.headcount ?? 0
  const activeHeadcount = data?.activeHeadcount ?? 0
  const pendingLeaves = data?.pendingLeaves ?? 0
  const newHires = data?.newHiresLast30 ?? 0
  const departments: Record<string, number> = data?.departments ?? {}

  return (
    <AdminLayout>
      <div className="space-y-6 p-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">HR Dashboard</h1>
          <p className="text-muted-foreground">Overview of staff, teachers, and HR operations</p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Headcount</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{isLoading ? "…" : headcount}</div>
              <p className="text-xs text-muted-foreground">Total teachers + employees</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{isLoading ? "…" : activeHeadcount}</div>
              <Progress value={headcount ? (activeHeadcount / headcount) * 100 : 0} className="h-2 mt-2" />
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pending Leaves</CardTitle>
              <ClipboardList className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{isLoading ? "…" : pendingLeaves}</div>
              <p className="text-xs text-muted-foreground">Awaiting approval</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">New Hires (30d)</CardTitle>
              <BarChart3 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{isLoading ? "…" : newHires}</div>
              <p className="text-xs text-muted-foreground">Recent onboarding</p>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Departments</CardTitle>
            <CardDescription>Staff distribution by department</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            {isLoading && <span className="text-sm text-muted-foreground">Loading…</span>}
            {!isLoading &&
              Object.entries(departments).map(([name, count]) => (
                <Badge key={name} variant="secondary" className="capitalize">
                  {name || "Unknown"}: {count}
                </Badge>
              ))}
            {!isLoading && Object.keys(departments).length === 0 && (
              <span className="text-sm text-muted-foreground">No department data</span>
            )}
          </CardContent>
        </Card>

        <Tabs defaultValue="insights" className="space-y-4">
          <TabsList>
            <TabsTrigger value="insights">Insights</TabsTrigger>
            <TabsTrigger value="workflows">Workflows</TabsTrigger>
          </TabsList>
          <TabsContent value="insights">
            <Card>
              <CardHeader>
                <CardTitle>HR Insights</CardTitle>
                <CardDescription>Trends and metrics</CardDescription>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                Plug in charts as needed. Data sources ready via /api/hr/overview.
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="workflows">
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
                <CardDescription>Common HR workflows</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-2 text-sm">
                <Badge asChild>
                  <a href="/hr/employees">Manage Employees</a>
                </Badge>
                <Badge asChild>
                  <a href="/hr/leaves">Approve Leaves</a>
                </Badge>
                <Badge asChild>
                  <a href="/hr/payroll">Run Payroll</a>
                </Badge>
                <Badge asChild>
                  <a href="/hr/policies">Review Policies</a>
                </Badge>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </AdminLayout>
  )
}
