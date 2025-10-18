"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import { StudentService } from "@/lib/services/student-service"
import Link from "next/link"
import {
  Users,
  GraduationCap,
  TrendingUp,
  Calendar,
  DollarSign,
  AlertTriangle,
  CheckCircle,
  Clock,
  BookOpen,
  Bell,
} from "lucide-react"
import type { Student, StudentAnalytics } from "@/types/student"

export default function StudentDashboardPage() {
  const [analytics, setAnalytics] = useState<StudentAnalytics | null>(null)
  const [recentStudents, setRecentStudents] = useState<Student[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadDashboardData()
  }, [])

  const loadDashboardData = async () => {
    setLoading(true)
    try {
      const [analyticsData, studentsData] = await Promise.all([
        StudentService.getAnalytics(),
        StudentService.getStudents({ limit: 10, sortBy: "createdAt", order: "desc" }),
      ])
      setAnalytics(analyticsData)
      setRecentStudents(studentsData.students)
    } catch (error) {
      console.error("Error loading dashboard data:", error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="space-y-6 p-6">
        <div className="flex items-center justify-center h-96">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground">Loading dashboard...</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-4 p-4 md:p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Student Dashboard</h1>
          <p className="text-muted-foreground">Real-time overview of student management</p>
        </div>
        <Button onClick={loadDashboardData}>
          <Clock className="mr-2 h-4 w-4" />
          Refresh Data
        </Button>
      </div>

      {analytics && (
        <>
          {/* Key Metrics */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Students</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{analytics.totalStudents}</div>
                <p className="text-xs text-muted-foreground">
                  <span className="text-green-600 flex items-center">
                    <TrendingUp className="h-3 w-3 mr-1" />+{analytics.newAdmissions} this month
                  </span>
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Active Students</CardTitle>
                <GraduationCap className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{analytics.activeStudents}</div>
                <p className="text-xs text-muted-foreground">
                  {((analytics.activeStudents / analytics.totalStudents) * 100).toFixed(1)}% of total
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Attendance Rate</CardTitle>
                <Calendar className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{analytics.averageAttendance}%</div>
                <p className="text-xs text-muted-foreground">
                  <span className="text-green-600 flex items-center">
                    <TrendingUp className="h-3 w-3 mr-1" />
                    +2.1% from last month
                  </span>
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Fee Collection</CardTitle>
                <DollarSign className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {((analytics.feeCollection.collected / analytics.feeCollection.total) * 100).toFixed(1)}%
                </div>
                <p className="text-xs text-muted-foreground">
                  ₹{(analytics.feeCollection.pending / 100000).toFixed(1)}L pending
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions & Alerts */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full justify-start" asChild>
                  <Link href="/students/new">
                    <Users className="mr-2 h-4 w-4" />
                    Add New Student
                  </Link>
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent" asChild>
                  <Link href="/students/bulk-operations">
                    <BookOpen className="mr-2 h-4 w-4" />
                    Bulk Operations
                  </Link>
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent" asChild>
                  <Link href="/attendance">
                    <Calendar className="mr-2 h-4 w-4" />
                    Mark Attendance
                  </Link>
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent" asChild>
                  <Link href="/fees">
                    <DollarSign className="mr-2 h-4 w-4" />
                    Fee Collection
                  </Link>
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center">
                  <AlertTriangle className="mr-2 h-4 w-4 text-orange-500" />
                  Alerts
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="space-y-2">
                  <div className="flex items-center justify-between p-2 bg-red-50 rounded border border-red-200">
                    <div>
                      <p className="text-sm font-medium text-red-800">Fee Overdue</p>
                      <p className="text-xs text-red-600">{analytics.feeCollection.overdue} students</p>
                    </div>
                    <Button size="sm" variant="outline">
                      View
                    </Button>
                  </div>
                  <div className="flex items-center justify-between p-2 bg-orange-50 rounded border border-orange-200">
                    <div>
                      <p className="text-sm font-medium text-orange-800">Low Attendance</p>
                      <p className="text-xs text-orange-600">15 students below 75%</p>
                    </div>
                    <Button size="sm" variant="outline">
                      View
                    </Button>
                  </div>
                  <div className="flex items-center justify-between p-2 bg-blue-50 rounded border border-blue-200">
                    <div>
                      <p className="text-sm font-medium text-blue-800">Documents Pending</p>
                      <p className="text-xs text-blue-600">8 students missing docs</p>
                    </div>
                    <Button size="sm" variant="outline">
                      View
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Grade Distribution</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {analytics.gradeDistribution.map((grade) => (
                  <div key={grade.grade} className="space-y-1">
                    <div className="flex justify-between text-sm">
                      <span>Grade {grade.grade}</span>
                      <span className="font-medium">{grade.count} students</span>
                    </div>
                    <Progress value={(grade.count / analytics.totalStudents) * 100} className="h-2" />
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Recent Activities */}
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Recent Admissions</CardTitle>
                <CardDescription>Latest students added to the system</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentStudents.slice(0, 5).map((student) => (
                    <div key={student.id} className="flex items-center space-x-3">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={student.avatar || "/placeholder-user.jpg"} />
                        <AvatarFallback className="text-xs">
                          {student.firstName.charAt(0)}
                          {student.lastName.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium truncate">
                          {student.firstName} {student.lastName}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          Grade {student.academicInfo.grade}-{student.academicInfo.section} • {student.studentId}
                        </p>
                      </div>
                      <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                        New
                      </Badge>
                    </div>
                  ))}
                  <Button variant="outline" className="w-full mt-4 bg-transparent">
                    View All Recent
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Performance Highlights</CardTitle>
                <CardDescription>Top performing students this month</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {analytics.performanceMetrics.topPerformers.slice(0, 5).map((student, index) => (
                    <div key={student.id} className="flex items-center space-x-3">
                      <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-medium">
                        {index + 1}
                      </div>
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={student.avatar || "/placeholder-user.jpg"} />
                        <AvatarFallback className="text-xs">
                          {student.firstName.charAt(0)}
                          {student.lastName.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium truncate">
                          {student.firstName} {student.lastName}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          Grade {student.academicInfo.grade}-{student.academicInfo.section}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-medium text-green-600">95.2%</p>
                        <p className="text-xs text-muted-foreground">Average</p>
                      </div>
                    </div>
                  ))}
                  <Button variant="outline" className="w-full mt-4 bg-transparent">
                    View Full Rankings
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Today's Summary */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Today's Summary</CardTitle>
              <CardDescription>Key activities and metrics for today</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <div className="text-center p-4 border rounded-lg">
                  <div className="text-2xl font-bold text-green-600">98.5%</div>
                  <p className="text-sm text-muted-foreground">Attendance Rate</p>
                  <div className="flex items-center justify-center mt-1">
                    <TrendingUp className="h-3 w-3 text-green-600 mr-1" />
                    <span className="text-xs text-green-600">+1.2%</span>
                  </div>
                </div>
                <div className="text-center p-4 border rounded-lg">
                  <div className="text-2xl font-bold text-blue-600">12</div>
                  <p className="text-sm text-muted-foreground">New Admissions</p>
                  <div className="flex items-center justify-center mt-1">
                    <CheckCircle className="h-3 w-3 text-blue-600 mr-1" />
                    <span className="text-xs text-blue-600">This week</span>
                  </div>
                </div>
                <div className="text-center p-4 border rounded-lg">
                  <div className="text-2xl font-bold text-orange-600">₹2.4L</div>
                  <p className="text-sm text-muted-foreground">Fees Collected</p>
                  <div className="flex items-center justify-center mt-1">
                    <DollarSign className="h-3 w-3 text-orange-600 mr-1" />
                    <span className="text-xs text-orange-600">Today</span>
                  </div>
                </div>
                <div className="text-center p-4 border rounded-lg">
                  <div className="text-2xl font-bold text-purple-600">5</div>
                  <p className="text-sm text-muted-foreground">Pending Actions</p>
                  <div className="flex items-center justify-center mt-1">
                    <Bell className="h-3 w-3 text-purple-600 mr-1" />
                    <span className="text-xs text-purple-600">Requires attention</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Quick Stats */}
          <div className="grid gap-4 md:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Grade-wise Performance</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {analytics.gradeDistribution.map((grade) => (
                  <div key={grade.grade} className="flex items-center justify-between">
                    <span className="text-sm font-medium">Grade {grade.grade}</span>
                    <div className="flex items-center space-x-2">
                      <span className="text-sm">{grade.count} students</span>
                      <div className="w-16 bg-muted rounded-full h-2">
                        <div
                          className="bg-primary h-2 rounded-full"
                          style={{ width: `${(grade.count / analytics.totalStudents) * 100}%` }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Fee Collection Status</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Collected</span>
                    <span className="font-medium text-green-600">
                      ₹{(analytics.feeCollection.collected / 100000).toFixed(1)}L
                    </span>
                  </div>
                  <Progress
                    value={(analytics.feeCollection.collected / analytics.feeCollection.total) * 100}
                    className="h-2"
                  />
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between text-sm">
                    <span>Pending</span>
                    <span className="font-medium text-orange-600">
                      ₹{(analytics.feeCollection.pending / 100000).toFixed(1)}L
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Overdue</span>
                    <span className="font-medium text-red-600">{analytics.feeCollection.overdue} students</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Recent Activities</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="space-y-2">
                  <div className="flex items-center space-x-2 text-sm">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span>New student registered</span>
                    <span className="text-muted-foreground ml-auto">2m ago</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span>Attendance marked for Grade 10</span>
                    <span className="text-muted-foreground ml-auto">15m ago</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm">
                    <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                    <span>Fee payment received</span>
                    <span className="text-muted-foreground ml-auto">1h ago</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm">
                    <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                    <span>Report cards generated</span>
                    <span className="text-muted-foreground ml-auto">3h ago</span>
                  </div>
                </div>
                <Button variant="outline" size="sm" className="w-full bg-transparent">
                  View All Activities
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* At-Risk Students */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center">
                <AlertTriangle className="mr-2 h-4 w-4 text-red-500" />
                Students Requiring Attention
              </CardTitle>
              <CardDescription>Students with attendance or performance issues</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {analytics.performanceMetrics.atRiskStudents.slice(0, 3).map((student) => (
                  <div key={student.id} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={student.avatar || "/placeholder-user.jpg"} />
                        <AvatarFallback className="text-xs">
                          {student.firstName.charAt(0)}
                          {student.lastName.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium">
                          {student.firstName} {student.lastName}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          Grade {student.academicInfo.grade}-{student.academicInfo.section} • {student.studentId}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant="destructive">At Risk</Badge>
                      <Button size="sm" variant="outline">
                        Contact Parent
                      </Button>
                    </div>
                  </div>
                ))}
                <Button variant="outline" className="w-full bg-transparent">
                  View All At-Risk Students
                </Button>
              </div>
            </CardContent>
          </Card>
        </>
      )}
    </div>
  )
}
