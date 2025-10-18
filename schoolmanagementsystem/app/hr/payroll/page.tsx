"use client"

import { AdminLayout } from "@/components/layouts/AdminLayout"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select"

export default function HRPayrollPage() {
  return (
    <AdminLayout>
      <div className="space-y-6 p-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Payroll</h1>
          <p className="text-muted-foreground">Configure compensation, run payroll, and export summaries</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Run Payroll</CardTitle>
            <CardDescription>Select period and filters</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-3 md:grid-cols-4">
            <Select defaultValue="2025-01">
              <SelectTrigger>
                <SelectValue placeholder="Period" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="2025-01">Jan 2025</SelectItem>
                <SelectItem value="2024-12">Dec 2024</SelectItem>
              </SelectContent>
            </Select>
            <Input placeholder="Department (optional)" />
            <Input placeholder="Minimum Attendance % (optional)" />
            <Button className="md:col-span-1">Preview</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Exports</CardTitle>
            <CardDescription>Download payroll reports</CardDescription>
          </CardHeader>
          <CardContent className="flex gap-2">
            <Button variant="outline">Download CSV</Button>
            <Button variant="outline">Download PDF</Button>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  )
}
