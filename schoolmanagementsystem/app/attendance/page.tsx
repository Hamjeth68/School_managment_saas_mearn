"use client"
import { useState } from "react"
import { AdminLayout } from "@/components/layouts/AdminLayout"
import { AttendanceTracker } from "@/components/attendance/attendance-tracker"
import { QRAttendanceModal } from "@/components/attendance/qr-attendance-modal"
import { AttendanceReports } from "@/components/attendance/attendance-reports"
import { DeviceHub } from "@/components/attendance/device-hub"
import { CorrectionsSLA } from "@/components/attendance/corrections-sla"
import { RealTimeSync } from "@/components/attendance/real-time-sync"
import { BiometricIntegration } from "@/components/attendance/biometric-integration"
import { ParentNotifications } from "@/components/attendance/parent-notifications"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Bell, Calendar, Users, BarChart3, QrCode } from "lucide-react"
import { mockStudents } from "@/lib/mock-data"
import { useAuth } from "@/contexts/auth-context"
import type { AttendanceRecord, AttendanceSummary } from "@/types/attendance"

export default function AttendancePage() {
  const { user } = useAuth()
  const [selectedClass, setSelectedClass] = useState("class-1")
  const [selectedDate, setSelectedDate] = useState(new Date())
  const [showTracker, setShowTracker] = useState(false)
  const [showQRModal, setShowQRModal] = useState(false)
  const [notifications, setNotifications] = useState([
    { id: "1", message: "3 students absent in Grade 10-A", type: "warning", time: "10 min ago" },
    { id: "2", message: "Parent notification sent for John Doe", type: "info", time: "1 hour ago" },
  ])

  const classes = [
    { id: "class-1", name: "Grade 10A - Mathematics" },
    { id: "class-2", name: "Grade 11B - Physics" },
    { id: "class-3", name: "Grade 9C - English" },
  ]

  const handleSaveAttendance = async (records: Omit<AttendanceRecord, "id" | "markedBy" | "markedAt">[]) => {
    console.log("Saving attendance:", records)
    setShowTracker(false)
  }

  const handleQRAttendance = (method: "qr" | "biometric" | "manual") => {
    setShowQRModal(false)
    if (method === "manual") {
      setShowTracker(true)
    } else {
      console.log(`Starting ${method} attendance`)
    }
  }

  const handleQuickAttendance = () => {
    // Click 1: Select class (if not already selected)
    // Click 2: Choose method (QR/Manual)
    // Click 3: Start attendance
    setShowQRModal(true)
  }

  if (!user) return null

  return (
    <AdminLayout>
      <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-serif font-bold text-foreground">Attendance Management</h1>
          <p className="text-muted-foreground">Track and manage student attendance with advanced tools</p>
        </div>

        <div className="flex items-center space-x-2">
          <Button onClick={handleQuickAttendance} className="bg-primary hover:bg-primary/90">
            <QrCode className="mr-2 h-4 w-4" />
            Quick Attendance
          </Button>
          <div className="relative">
            <Button variant="outline" size="sm">
              <Bell className="h-4 w-4" />
              {notifications.length > 0 && (
                <Badge className="absolute -top-2 -right-2 h-5 w-5 p-0 flex items-center justify-center bg-red-500">
                  {notifications.length}
                </Badge>
              )}
            </Button>
          </div>
        </div>
      </div>

      <Tabs defaultValue="record" className="space-y-4">
        <TabsList>
          <TabsTrigger value="record">Record Attendance</TabsTrigger>
          <TabsTrigger value="realtime">Real-Time Sync</TabsTrigger>
          <TabsTrigger value="biometric">Biometric</TabsTrigger>
          <TabsTrigger value="notifications">Parent Notifications</TabsTrigger>
          <TabsTrigger value="corrections">Corrections</TabsTrigger>
          <TabsTrigger value="devices">Device Hub</TabsTrigger>
          <TabsTrigger value="reports">Reports</TabsTrigger>
        </TabsList>

        <TabsContent value="record">
          {!showTracker ? (
            <div className="grid gap-6 lg:grid-cols-3">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Users className="mr-2 h-5 w-5" />
                    Take Attendance
                  </CardTitle>
                  <CardDescription>Mark attendance for your classes</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Select Class</label>
                    <Select value={selectedClass} onValueChange={setSelectedClass}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {classes.map((cls) => (
                          <SelectItem key={cls.id} value={cls.id}>
                            {cls.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Date</label>
                    <input
                      type="date"
                      value={selectedDate.toISOString().split("T")[0]}
                      onChange={(e) => setSelectedDate(new Date(e.target.value))}
                      className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground"
                    />
                  </div>
                  <div className="space-y-2">
                    <Button onClick={() => setShowQRModal(true)} className="w-full bg-primary hover:bg-primary/90">
                      <QrCode className="mr-2 h-4 w-4" />
                      Quick Attendance
                    </Button>
                    <Button variant="outline" onClick={() => setShowTracker(true)} className="w-full">
                      Manual Roll Call
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Attendance Stats */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <BarChart3 className="mr-2 h-5 w-5" />
                    Today's Summary
                  </CardTitle>
                  <CardDescription>Attendance overview for today</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Total Classes</span>
                      <span className="font-medium">3</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Attendance Taken</span>
                      <span className="font-medium">1</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Average Attendance</span>
                      <span className="font-medium text-green-600">92%</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Recent Attendance */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Calendar className="mr-2 h-5 w-5" />
                    Recent Records
                  </CardTitle>
                  <CardDescription>Latest attendance records</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[
                      { id: "1", className: "Grade 10-A", date: new Date(), presentCount: 28, totalStudents: 30 },
                      { id: "2", className: "Grade 11-B", date: new Date(Date.now() - 86400000), presentCount: 25, totalStudents: 27 },
                      { id: "3", className: "Grade 9-C", date: new Date(Date.now() - 172800000), presentCount: 22, totalStudents: 24 },
                    ].map((record) => (
                      <div key={record.id} className="flex justify-between items-center">
                        <div>
                          <div className="font-medium text-sm">{record.className}</div>
                          <div className="text-xs text-muted-foreground">{record.date.toLocaleDateString()}</div>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-medium">
                            {record.presentCount}/{record.totalStudents}
                          </div>
                          <div className="text-xs text-green-600">
                            {Math.round((record.presentCount / record.totalStudents) * 100)}%
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          ) : (
            <AttendanceTracker
              students={mockStudents}
              classId={selectedClass}
              className={classes.find((c) => c.id === selectedClass)?.name || ""}
              date={selectedDate}
              onSave={handleSaveAttendance}
            />
          )}
        </TabsContent>

        <TabsContent value="realtime">
          <RealTimeSync />
        </TabsContent>

        <TabsContent value="biometric">
          <BiometricIntegration />
        </TabsContent>

        <TabsContent value="notifications">
          <ParentNotifications />
        </TabsContent>

        <TabsContent value="corrections">
          <CorrectionsSLA />
        </TabsContent>

        <TabsContent value="devices">
          <DeviceHub />
        </TabsContent>

        <TabsContent value="reports">
          <AttendanceReports />
        </TabsContent>
      </Tabs>

      <QRAttendanceModal
        isOpen={showQRModal}
        onClose={() => setShowQRModal(false)}
        className={classes.find((c) => c.id === selectedClass)?.name || ""}
        onMarkAttendance={handleQRAttendance}
      />
      </div>
    </AdminLayout>
  )
}
