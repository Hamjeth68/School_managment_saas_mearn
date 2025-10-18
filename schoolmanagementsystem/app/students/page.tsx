"use client"

import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Plus, BarChart3, Users, FileText } from "lucide-react"
import { StudentListWithFilters } from "@/components/students/student-list-with-filters"
import { StudentAnalyticsDashboard } from "@/components/students/student-analytics-dashboard"
import { StudentRegistrationForm } from "@/components/students/student-registration-form"
import { useAuthStore } from "@/lib/store/auth-store"
import { usePermissions } from "@/lib/auth/permissions"

export default function StudentsPage() {
  const { user } = useAuthStore()
  const { hasPermission } = usePermissions(user?.role || "student")
  const [activeTab, setActiveTab] = useState("list")
  const [showRegistrationForm, setShowRegistrationForm] = useState(false)

  const handleRegistrationSuccess = (student: any) => {
    setShowRegistrationForm(false)
    // Refresh the student list or show success message
    console.log("Student registered successfully:", student)
  }

  const handleRegistrationCancel = () => {
    setShowRegistrationForm(false)
  }

  return (
    <div className="space-y-4 p-4 md:p-6">
      {/* Header */}
      <div className="flex flex-col space-y-4 md:flex-row md:items-center md:justify-between md:space-y-0">
        <div className="space-y-1">
          <h2 className="text-2xl font-bold tracking-tight">Student Management</h2>
          <p className="text-sm text-muted-foreground">
            Comprehensive student information system with advanced analytics and monitoring
          </p>
        </div>

        {hasPermission("students", "create") && (
          <Dialog open={showRegistrationForm} onOpenChange={setShowRegistrationForm}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Add New Student
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Register New Student</DialogTitle>
                <DialogDescription>
                  Complete the registration form to add a new student and automatically create login accounts.
                </DialogDescription>
              </DialogHeader>
              <StudentRegistrationForm onSuccess={handleRegistrationSuccess} onCancel={handleRegistrationCancel} />
            </DialogContent>
          </Dialog>
        )}
      </div>

      {/* Main Content Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="list" className="flex items-center gap-2">
            <Users className="h-4 w-4" />
            Student Directory
          </TabsTrigger>
          <TabsTrigger value="analytics" className="flex items-center gap-2">
            <BarChart3 className="h-4 w-4" />
            Analytics Dashboard
          </TabsTrigger>
          <TabsTrigger value="reports" className="flex items-center gap-2">
            <FileText className="h-4 w-4" />
            Reports & Insights
          </TabsTrigger>
        </TabsList>

        <TabsContent value="list" className="space-y-4">
          <StudentListWithFilters />
        </TabsContent>

        <TabsContent value="analytics" className="space-y-4">
          <StudentAnalyticsDashboard />
        </TabsContent>

        <TabsContent value="reports" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Quick Reports */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Quick Reports</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Button variant="outline" className="h-auto p-4 flex flex-col items-start bg-transparent">
                  <div className="font-medium">Attendance Report</div>
                  <div className="text-sm text-muted-foreground">Daily/Weekly/Monthly attendance summary</div>
                </Button>
                <Button variant="outline" className="h-auto p-4 flex flex-col items-start bg-transparent">
                  <div className="font-medium">Performance Report</div>
                  <div className="text-sm text-muted-foreground">Academic performance analysis</div>
                </Button>
                <Button variant="outline" className="h-auto p-4 flex flex-col items-start bg-transparent">
                  <div className="font-medium">Fee Collection</div>
                  <div className="text-sm text-muted-foreground">Payment status and overdue analysis</div>
                </Button>
                <Button variant="outline" className="h-auto p-4 flex flex-col items-start bg-transparent">
                  <div className="font-medium">Custom Report</div>
                  <div className="text-sm text-muted-foreground">Build your own report</div>
                </Button>
              </div>
            </div>

            {/* Scheduled Reports */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Scheduled Reports</h3>
              <div className="space-y-3">
                <div className="p-4 border rounded-lg">
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="font-medium">Weekly Attendance Summary</div>
                      <div className="text-sm text-muted-foreground">Every Monday at 9:00 AM</div>
                    </div>
                    <div className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">Active</div>
                  </div>
                </div>
                <div className="p-4 border rounded-lg">
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="font-medium">Monthly Performance Report</div>
                      <div className="text-sm text-muted-foreground">1st of every month</div>
                    </div>
                    <div className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">Active</div>
                  </div>
                </div>
                <div className="p-4 border rounded-lg">
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="font-medium">Fee Collection Status</div>
                      <div className="text-sm text-muted-foreground">Every Friday at 5:00 PM</div>
                    </div>
                    <div className="text-xs bg-gray-100 text-gray-800 px-2 py-1 rounded">Paused</div>
                  </div>
                </div>
              </div>
              <Button variant="outline" className="w-full bg-transparent">
                <Plus className="mr-2 h-4 w-4" />
                Create Scheduled Report
              </Button>
            </div>
          </div>

          {/* Recent Reports */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Recent Reports</h3>
            <div className="border rounded-lg">
              <div className="p-4 border-b">
                <div className="flex justify-between items-center">
                  <div>
                    <div className="font-medium">Attendance Summary - March 2024</div>
                    <div className="text-sm text-muted-foreground">Generated on Mar 31, 2024 at 9:15 AM</div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">PDF</div>
                    <Button variant="outline" size="sm">
                      Download
                    </Button>
                  </div>
                </div>
              </div>
              <div className="p-4 border-b">
                <div className="flex justify-between items-center">
                  <div>
                    <div className="font-medium">Performance Analysis - Q1 2024</div>
                    <div className="text-sm text-muted-foreground">Generated on Mar 28, 2024 at 2:30 PM</div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">Excel</div>
                    <Button variant="outline" size="sm">
                      Download
                    </Button>
                  </div>
                </div>
              </div>
              <div className="p-4">
                <div className="flex justify-between items-center">
                  <div>
                    <div className="font-medium">Fee Collection Report - March 2024</div>
                    <div className="text-sm text-muted-foreground">Generated on Mar 25, 2024 at 11:45 AM</div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded">CSV</div>
                    <Button variant="outline" size="sm">
                      Download
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
