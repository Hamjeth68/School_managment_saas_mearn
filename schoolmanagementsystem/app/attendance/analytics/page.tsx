"use client";

import { useState } from "react";
import { AdminLayout } from "@/components/layouts/AdminLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  BarChart3, 
  TrendingUp, 
  TrendingDown, 
  Users, 
  Calendar,
  Clock,
  Target,
  AlertTriangle,
  CheckCircle,
  Download,
  Search,
  Filter,
  Award,
  BookOpen,
  User,
  GraduationCap,
  Star,
  Trophy,
  Activity,
  RefreshCw
} from "lucide-react";

export default function PerformanceAnalyticsPage() {
  const [selectedPeriod, setSelectedPeriod] = useState("month")
  const [selectedClass, setSelectedClass] = useState("all")
  const [selectedSubject, setSelectedSubject] = useState("all")

  // Mock data for analytics
  const attendanceStats = {
    overall: 87.5,
    trend: 2.3,
    present: 1245,
    absent: 178,
    late: 89,
    excused: 45
  }

  const classPerformance = [
    { class: "Grade 10-A", attendance: 92.5, students: 30, trend: 1.2 },
    { class: "Grade 10-B", attendance: 88.7, students: 28, trend: -0.8 },
    { class: "Grade 11-A", attendance: 85.3, students: 32, trend: 0.5 },
    { class: "Grade 11-B", attendance: 90.1, students: 29, trend: 2.1 },
    { class: "Grade 12-A", attendance: 94.2, students: 25, trend: 1.8 },
    { class: "Grade 12-B", attendance: 86.9, students: 27, trend: -1.2 }
  ]

  const weeklyData = [
    { week: "Week 1", attendance: 89.2, target: 90 },
    { week: "Week 2", attendance: 87.8, target: 90 },
    { week: "Week 3", attendance: 91.5, target: 90 },
    { week: "Week 4", attendance: 88.9, target: 90 },
    { week: "Week 5", attendance: 93.1, target: 90 },
    { week: "Week 6", attendance: 85.7, target: 90 }
  ]

  const subjectAttendance = [
    { subject: "Mathematics", attendance: 91.2, classes: 24 },
    { subject: "English", attendance: 88.5, classes: 20 },
    { subject: "Science", attendance: 89.7, classes: 22 },
    { subject: "History", attendance: 85.3, classes: 18 },
    { subject: "Geography", attendance: 87.9, classes: 16 },
    { subject: "Physical Ed", attendance: 94.1, classes: 12 }
  ]

  const timeSlotAnalysis = [
    { time: "8:00-9:00", attendance: 95.2, period: "1st Period" },
    { time: "9:00-10:00", attendance: 93.8, period: "2nd Period" },
    { time: "10:30-11:30", attendance: 91.5, period: "3rd Period" },
    { time: "11:30-12:30", attendance: 89.7, period: "4th Period" },
    { time: "1:30-2:30", attendance: 85.3, period: "5th Period" },
    { time: "2:30-3:30", attendance: 82.1, period: "6th Period" }
  ]

  return (
    <AdminLayout>
      <div className="space-y-4 p-4 md:p-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">Performance Analytics</h2>
            <p className="text-muted-foreground">
              Comprehensive attendance and performance insights
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <Filter className="mr-2 h-4 w-4" />
              Filters
            </Button>
            <Button variant="outline" size="sm">
              <Download className="mr-2 h-4 w-4" />
              Export
            </Button>
            <Button size="sm">
              <RefreshCw className="mr-2 h-4 w-4" />
              Refresh
            </Button>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-4">
          <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Period" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="week">This Week</SelectItem>
              <SelectItem value="month">This Month</SelectItem>
              <SelectItem value="quarter">This Quarter</SelectItem>
              <SelectItem value="year">This Year</SelectItem>
            </SelectContent>
          </Select>

          <Select value={selectedClass} onValueChange={setSelectedClass}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Class" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Classes</SelectItem>
              <SelectItem value="grade-10">Grade 10</SelectItem>
              <SelectItem value="grade-11">Grade 11</SelectItem>
              <SelectItem value="grade-12">Grade 12</SelectItem>
            </SelectContent>
          </Select>

          <Select value={selectedSubject} onValueChange={setSelectedSubject}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Subject" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Subjects</SelectItem>
              <SelectItem value="math">Mathematics</SelectItem>
              <SelectItem value="english">English</SelectItem>
              <SelectItem value="science">Science</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Tabs defaultValue="overview" className="space-y-4">
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="trends">Trends</TabsTrigger>
            <TabsTrigger value="classes">Class Analysis</TabsTrigger>
            <TabsTrigger value="subjects">Subject Analysis</TabsTrigger>
            <TabsTrigger value="timeslots">Time Analysis</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-4">
            {/* Key Metrics */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Overall Attendance</CardTitle>
                  <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{attendanceStats.overall}%</div>
                  <div className="flex items-center text-xs text-green-600">
                    <TrendingUp className="mr-1 h-3 w-3" />
                    +{attendanceStats.trend}% from last month
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Students Present</CardTitle>
                  <CheckCircle className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{attendanceStats.present}</div>
                  <div className="text-xs text-muted-foreground">
                    Out of {attendanceStats.present + attendanceStats.absent} total
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Absent Students</CardTitle>
                  <AlertTriangle className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{attendanceStats.absent}</div>
                  <div className="text-xs text-red-600">
                    {attendanceStats.late} late arrivals
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Target Achievement</CardTitle>
                  <Target className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">97.2%</div>
                  <div className="text-xs text-green-600">
                    Above 90% target
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Attendance Distribution Chart */}
            <div className="grid gap-4 lg:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Attendance Distribution</CardTitle>
                  <CardDescription>Current month breakdown</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Present</span>
                      <div className="flex items-center gap-2">
                        <Progress value={87.5} className="w-32" />
                        <span className="text-sm font-medium">87.5%</span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Absent</span>
                      <div className="flex items-center gap-2">
                        <Progress value={8.2} className="w-32" />
                        <span className="text-sm font-medium">8.2%</span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Late</span>
                      <div className="flex items-center gap-2">
                        <Progress value={3.1} className="w-32" />
                        <span className="text-sm font-medium">3.1%</span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Excused</span>
                      <div className="flex items-center gap-2">
                        <Progress value={1.2} className="w-32" />
                        <span className="text-sm font-medium">1.2%</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Weekly Trends</CardTitle>
                  <CardDescription>Attendance patterns over time</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {weeklyData.map((week, index) => (
                      <div key={index} className="flex justify-between items-center">
                        <span className="text-sm font-medium">{week.week}</span>
                        <div className="flex items-center gap-2">
                          <Progress 
                            value={week.attendance} 
                            className="w-24" 
                          />
                          <span className="text-sm w-12">{week.attendance}%</span>
                          {week.attendance >= week.target ? (
                            <CheckCircle className="h-4 w-4 text-green-500" />
                          ) : (
                            <AlertTriangle className="h-4 w-4 text-red-500" />
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="trends" className="space-y-4">
            {/* Monthly Trend Analysis */}
            <div className="grid gap-4 lg:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Monthly Attendance Trends</CardTitle>
                  <CardDescription>6-month performance overview</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { month: "January", attendance: 89.2, change: 1.5 },
                      { month: "February", attendance: 91.8, change: 2.6 },
                      { month: "March", attendance: 87.5, change: -4.3 },
                      { month: "April", attendance: 93.1, change: 5.6 },
                      { month: "May", attendance: 88.9, change: -4.2 },
                      { month: "June", attendance: 90.7, change: 1.8 }
                    ].map((month, index) => (
                      <div key={index} className="flex justify-between items-center">
                        <span className="text-sm font-medium">{month.month}</span>
                        <div className="flex items-center gap-3">
                          <Progress value={month.attendance} className="w-32" />
                          <span className="text-sm w-12">{month.attendance}%</span>
                          <div className={`flex items-center text-xs ${month.change > 0 ? 'text-green-600' : 'text-red-600'}`}>
                            {month.change > 0 ? (
                              <TrendingUp className="mr-1 h-3 w-3" />
                            ) : (
                              <TrendingDown className="mr-1 h-3 w-3" />
                            )}
                            {Math.abs(month.change)}%
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Performance Indicators</CardTitle>
                  <CardDescription>Key performance metrics</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                      <div>
                        <div className="font-medium text-green-900">Excellent Attendance</div>
                        <div className="text-sm text-green-700">Classes with &gt;95% attendance</div>
                      </div>
                      <Badge variant="secondary" className="bg-green-100 text-green-800">
                        8 Classes
                      </Badge>
                    </div>
                    
                    <div className="flex justify-between items-center p-3 bg-yellow-50 rounded-lg">
                      <div>
                        <div className="font-medium text-yellow-900">Needs Attention</div>
                        <div className="text-sm text-yellow-700">Classes with 80-90% attendance</div>
                      </div>
                      <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">
                        4 Classes
                      </Badge>
                    </div>
                    
                    <div className="flex justify-between items-center p-3 bg-red-50 rounded-lg">
                      <div>
                        <div className="font-medium text-red-900">Critical</div>
                        <div className="text-sm text-red-700">Classes with &lt;80% attendance</div>
                      </div>
                      <Badge variant="secondary" className="bg-red-100 text-red-800">
                        2 Classes
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="classes" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Class Performance Analysis</CardTitle>
                <CardDescription>Detailed breakdown by class</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {classPerformance.map((classData, index) => (
                    <div key={index} className="border rounded-lg p-4">
                      <div className="flex justify-between items-center mb-3">
                        <div>
                          <h4 className="font-medium">{classData.class}</h4>
                          <p className="text-sm text-muted-foreground">{classData.students} students</p>
                        </div>
                        <div className="text-right">
                          <div className="text-lg font-bold">{classData.attendance}%</div>
                          <div className={`flex items-center text-xs ${classData.trend > 0 ? 'text-green-600' : 'text-red-600'}`}>
                            {classData.trend > 0 ? (
                              <TrendingUp className="mr-1 h-3 w-3" />
                            ) : (
                              <TrendingDown className="mr-1 h-3 w-3" />
                            )}
                            {Math.abs(classData.trend)}%
                          </div>
                        </div>
                      </div>
                      <Progress value={classData.attendance} className="h-2" />
                      <div className="flex justify-between text-xs text-muted-foreground mt-2">
                        <span>Target: 90%</span>
                        <span>{classData.attendance >= 90 ? 'Target Met' : 'Below Target'}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="subjects" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Subject-wise Attendance</CardTitle>
                <CardDescription>Performance across different subjects</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {subjectAttendance.map((subject, index) => (
                    <div key={index} className="flex justify-between items-center p-3 border rounded-lg">
                      <div>
                        <div className="font-medium">{subject.subject}</div>
                        <div className="text-sm text-muted-foreground">{subject.classes} classes this month</div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Progress value={subject.attendance} className="w-24" />
                        <span className="text-sm font-medium w-12">{subject.attendance}%</span>
                        <Badge 
                          variant={subject.attendance >= 90 ? "default" : subject.attendance >= 80 ? "secondary" : "destructive"}
                          className="w-16 justify-center"
                        >
                          {subject.attendance >= 90 ? "Good" : subject.attendance >= 80 ? "Fair" : "Poor"}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="timeslots" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Time Slot Analysis</CardTitle>
                <CardDescription>Attendance patterns throughout the day</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {timeSlotAnalysis.map((slot, index) => (
                    <div key={index} className="flex justify-between items-center p-3 border rounded-lg">
                      <div>
                        <div className="font-medium">{slot.period}</div>
                        <div className="text-sm text-muted-foreground">{slot.time}</div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-32">
                          <Progress value={slot.attendance} className="h-2" />
                        </div>
                        <span className="text-sm font-medium w-12">{slot.attendance}%</span>
                        <div className="w-16">
                          {index === 0 && <Badge className="bg-green-100 text-green-800">Peak</Badge>}
                          {index === timeSlotAnalysis.length - 1 && <Badge variant="destructive">Low</Badge>}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                  <h4 className="font-medium text-blue-900 mb-2">Insights</h4>
                  <ul className="text-sm text-blue-800 space-y-1">
                    <li>• Morning periods (1st-2nd) show highest attendance rates</li>
                    <li>• Afternoon periods (5th-6th) need attention with declining rates</li>
                    <li>• Consider scheduling important subjects in morning slots</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </AdminLayout>
  )
}
