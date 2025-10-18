"use client"

import { AdminLayout } from "@/components/layouts/AdminLayout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { 
  Calendar, 
  Clock, 
  Users, 
  BookOpen,
  Plus,
  Edit,
  Download,
  Filter,
  AlertCircle
} from "lucide-react"

export default function TimetableManagementPage() {
  const timetableData = [
    {
      time: "08:00 - 08:45",
      monday: { subject: "Mathematics", teacher: "Sarah Johnson", class: "10A", room: "101" },
      tuesday: { subject: "Physics", teacher: "Michael Chen", class: "11B", room: "Lab1" },
      wednesday: { subject: "English", teacher: "Emily Davis", class: "9C", room: "203" },
      thursday: { subject: "Chemistry", teacher: "Robert Wilson", class: "12A", room: "Lab2" },
      friday: { subject: "Biology", teacher: "Lisa Anderson", class: "10B", room: "Lab3" }
    },
    {
      time: "09:00 - 09:45",
      monday: { subject: "English", teacher: "Emily Davis", class: "10A", room: "203" },
      tuesday: { subject: "Mathematics", teacher: "Sarah Johnson", class: "11B", room: "101" },
      wednesday: { subject: "Physics", teacher: "Michael Chen", class: "9C", room: "Lab1" },
      thursday: { subject: "English", teacher: "Emily Davis", class: "12A", room: "203" },
      friday: { subject: "Mathematics", teacher: "Sarah Johnson", class: "10B", room: "101" }
    },
    {
      time: "10:00 - 10:45",
      monday: { subject: "Physics", teacher: "Michael Chen", class: "10A", room: "Lab1" },
      tuesday: { subject: "Chemistry", teacher: "Robert Wilson", class: "11B", room: "Lab2" },
      wednesday: { subject: "Mathematics", teacher: "Sarah Johnson", class: "9C", room: "101" },
      thursday: { subject: "Biology", teacher: "Lisa Anderson", class: "12A", room: "Lab3" },
      friday: { subject: "English", teacher: "Emily Davis", class: "10B", room: "203" }
    }
  ]

  const conflicts = [
    {
      id: 1,
      type: "Room Conflict",
      description: "Room 101 double-booked at 2:00 PM",
      severity: "high"
    },
    {
      id: 2,
      type: "Teacher Overlap",
      description: "Sarah Johnson scheduled in two classes simultaneously",
      severity: "critical"
    }
  ]

  return (
    <AdminLayout>
      <div className="space-y-6 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Timetable Management</h1>
            <p className="text-muted-foreground">
              Manage class schedules, teacher assignments, and room allocations
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm">
              <Filter className="h-4 w-4 mr-2" />
              Filter
            </Button>
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
            <Button size="sm">
              <Plus className="h-4 w-4 mr-2" />
              Add Schedule
            </Button>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Classes</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">156</div>
              <p className="text-xs text-muted-foreground">
                This week
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Teachers</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">42</div>
              <p className="text-xs text-muted-foreground">
                Currently scheduled
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Room Utilization</CardTitle>
              <BookOpen className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">87%</div>
              <p className="text-xs text-muted-foreground">
                Average occupancy
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Conflicts</CardTitle>
              <AlertCircle className="h-4 w-4 text-destructive" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-destructive">2</div>
              <p className="text-xs text-muted-foreground">
                Need resolution
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Conflicts Alert */}
        {conflicts.length > 0 && (
          <Card className="border-destructive">
            <CardHeader>
              <CardTitle className="flex items-center text-destructive">
                <AlertCircle className="h-5 w-5 mr-2" />
                Schedule Conflicts Detected
              </CardTitle>
              <CardDescription>
                The following conflicts need immediate attention
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {conflicts.map((conflict) => (
                  <div key={conflict.id} className="flex items-center justify-between p-3 bg-destructive/5 rounded-lg">
                    <div>
                      <div className="font-medium">{conflict.type}</div>
                      <div className="text-sm text-muted-foreground">{conflict.description}</div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant={conflict.severity === "critical" ? "destructive" : "secondary"}>
                        {conflict.severity}
                      </Badge>
                      <Button variant="outline" size="sm">
                        <Edit className="h-4 w-4 mr-2" />
                        Resolve
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Timetable Tabs */}
        <Tabs defaultValue="weekly" className="space-y-4">
          <TabsList>
            <TabsTrigger value="weekly">Weekly View</TabsTrigger>
            <TabsTrigger value="teacher">By Teacher</TabsTrigger>
            <TabsTrigger value="room">By Room</TabsTrigger>
            <TabsTrigger value="class">By Class</TabsTrigger>
          </TabsList>

          <TabsContent value="weekly" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Weekly Timetable</CardTitle>
                <CardDescription>
                  Complete schedule overview for the current week
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left p-3 font-medium">Time</th>
                        <th className="text-left p-3 font-medium">Monday</th>
                        <th className="text-left p-3 font-medium">Tuesday</th>
                        <th className="text-left p-3 font-medium">Wednesday</th>
                        <th className="text-left p-3 font-medium">Thursday</th>
                        <th className="text-left p-3 font-medium">Friday</th>
                      </tr>
                    </thead>
                    <tbody>
                      {timetableData.map((row, index) => (
                        <tr key={index} className="border-b hover:bg-muted/50">
                          <td className="p-3 font-medium">{row.time}</td>
                          {['monday', 'tuesday', 'wednesday', 'thursday', 'friday'].map((day) => {
                            const dayData = row[day as keyof typeof row] as any
                            return (
                              <td key={day} className="p-3">
                                {dayData && (
                                  <div className="space-y-1">
                                    <div className="font-medium text-sm">{dayData.subject}</div>
                                    <div className="text-xs text-muted-foreground">{dayData.teacher}</div>
                                    <div className="text-xs text-muted-foreground">
                                      {dayData.class} • Room {dayData.room}
                                    </div>
                                  </div>
                                )}
                              </td>
                            )
                          })}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="teacher" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Teacher Schedules</CardTitle>
                <CardDescription>
                  Individual teacher timetables and workload distribution
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <Users className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                  <p className="text-muted-foreground">Teacher-specific timetables coming soon</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="room" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Room Schedules</CardTitle>
                <CardDescription>
                  Room utilization and availability tracking
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <BookOpen className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                  <p className="text-muted-foreground">Room-specific schedules coming soon</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="class" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Class Schedules</CardTitle>
                <CardDescription>
                  Student class timetables and subject distribution
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <Calendar className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                  <p className="text-muted-foreground">Class-specific timetables coming soon</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </AdminLayout>
  )
}
