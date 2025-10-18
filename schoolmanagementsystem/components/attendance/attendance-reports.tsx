"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts"
import { Calendar, Download, TrendingUp, Users, AlertTriangle } from "lucide-react"

const mockAttendanceData = [
  { date: "Mon", present: 28, absent: 4, late: 2 },
  { date: "Tue", present: 30, absent: 2, late: 2 },
  { date: "Wed", present: 26, absent: 6, late: 2 },
  { date: "Thu", present: 29, absent: 3, late: 2 },
  { date: "Fri", present: 31, absent: 1, late: 2 },
]

const mockTrendData = [
  { week: "Week 1", attendance: 92 },
  { week: "Week 2", attendance: 88 },
  { week: "Week 3", attendance: 94 },
  { week: "Week 4", attendance: 90 },
]

const mockHeatmapData = [
  { student: "John Doe", mon: "present", tue: "present", wed: "absent", thu: "present", fri: "present" },
  { student: "Jane Smith", mon: "present", tue: "late", wed: "present", thu: "present", fri: "present" },
  { student: "Mike Johnson", mon: "absent", tue: "present", wed: "present", thu: "late", fri: "present" },
  { student: "Sarah Wilson", mon: "present", tue: "present", wed: "present", thu: "present", fri: "absent" },
]

export function AttendanceReports() {
  const [selectedClass, setSelectedClass] = useState("grade-10-a")
  const [selectedPeriod, setSelectedPeriod] = useState("this-week")

  const getStatusColor = (status: string) => {
    switch (status) {
      case "present":
        return "bg-green-500"
      case "absent":
        return "bg-red-500"
      case "late":
        return "bg-yellow-500"
      case "excused":
        return "bg-blue-500"
      default:
        return "bg-gray-300"
    }
  }

  return (
    <div className="space-y-6">
      {/* Controls */}
      <div className="flex justify-between items-center">
        <div className="flex items-center space-x-4">
          <Select value={selectedClass} onValueChange={setSelectedClass}>
            <SelectTrigger className="w-48">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="grade-10-a">Grade 10-A</SelectItem>
              <SelectItem value="grade-10-b">Grade 10-B</SelectItem>
              <SelectItem value="grade-9-a">Grade 9-A</SelectItem>
            </SelectContent>
          </Select>
          <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="this-week">This Week</SelectItem>
              <SelectItem value="this-month">This Month</SelectItem>
              <SelectItem value="this-term">This Term</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <Button>
          <Download className="h-4 w-4 mr-2" />
          Export Report
        </Button>
      </div>

      <Tabs defaultValue="charts" className="space-y-4">
        <TabsList>
          <TabsTrigger value="charts">Charts</TabsTrigger>
          <TabsTrigger value="heatmap">Heatmap</TabsTrigger>
          <TabsTrigger value="trends">Trends</TabsTrigger>
        </TabsList>

        <TabsContent value="charts" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Daily Attendance Chart */}
            <Card>
              <CardHeader>
                <CardTitle>Daily Attendance</CardTitle>
                <CardDescription>Attendance breakdown by day</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={mockAttendanceData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="present" fill="#22c55e" name="Present" />
                    <Bar dataKey="absent" fill="#ef4444" name="Absent" />
                    <Bar dataKey="late" fill="#f59e0b" name="Late" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Attendance Trend */}
            <Card>
              <CardHeader>
                <CardTitle>Attendance Trend</CardTitle>
                <CardDescription>Weekly attendance percentage</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={mockTrendData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="week" />
                    <YAxis domain={[80, 100]} />
                    <Tooltip />
                    <Line type="monotone" dataKey="attendance" stroke="#3b82f6" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Summary Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Average Attendance</p>
                    <p className="text-2xl font-bold text-green-600">91%</p>
                  </div>
                  <TrendingUp className="h-8 w-8 text-green-600" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Students</p>
                    <p className="text-2xl font-bold">34</p>
                  </div>
                  <Users className="h-8 w-8 text-blue-600" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Chronic Absentees</p>
                    <p className="text-2xl font-bold text-red-600">3</p>
                  </div>
                  <AlertTriangle className="h-8 w-8 text-red-600" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Perfect Attendance</p>
                    <p className="text-2xl font-bold text-green-600">12</p>
                  </div>
                  <Calendar className="h-8 w-8 text-green-600" />
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="heatmap">
          <Card>
            <CardHeader>
              <CardTitle>Attendance Heatmap</CardTitle>
              <CardDescription>Visual representation of student attendance patterns</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-6 gap-2 text-sm font-medium">
                  <div>Student</div>
                  <div className="text-center">Mon</div>
                  <div className="text-center">Tue</div>
                  <div className="text-center">Wed</div>
                  <div className="text-center">Thu</div>
                  <div className="text-center">Fri</div>
                </div>
                {mockHeatmapData.map((row, index) => (
                  <div key={index} className="grid grid-cols-6 gap-2 items-center">
                    <div className="text-sm font-medium">{row.student}</div>
                    <div className="flex justify-center">
                      <div className={`w-6 h-6 rounded ${getStatusColor(row.mon)}`} title={row.mon} />
                    </div>
                    <div className="flex justify-center">
                      <div className={`w-6 h-6 rounded ${getStatusColor(row.tue)}`} title={row.tue} />
                    </div>
                    <div className="flex justify-center">
                      <div className={`w-6 h-6 rounded ${getStatusColor(row.wed)}`} title={row.wed} />
                    </div>
                    <div className="flex justify-center">
                      <div className={`w-6 h-6 rounded ${getStatusColor(row.thu)}`} title={row.thu} />
                    </div>
                    <div className="flex justify-center">
                      <div className={`w-6 h-6 rounded ${getStatusColor(row.fri)}`} title={row.fri} />
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex items-center space-x-4 mt-6 text-sm">
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 bg-green-500 rounded"></div>
                  <span>Present</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 bg-red-500 rounded"></div>
                  <span>Absent</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 bg-yellow-500 rounded"></div>
                  <span>Late</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 bg-blue-500 rounded"></div>
                  <span>Excused</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="trends">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Monthly Comparison</CardTitle>
                <CardDescription>Attendance comparison across months</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {["January", "February", "March", "April"].map((month, index) => (
                    <div key={month} className="flex items-center justify-between">
                      <span className="text-sm font-medium">{month}</span>
                      <div className="flex items-center space-x-2">
                        <div className="w-32 bg-gray-200 rounded-full h-2">
                          <div className="bg-green-600 h-2 rounded-full" style={{ width: `${88 + index * 2}%` }}></div>
                        </div>
                        <span className="text-sm font-medium">{88 + index * 2}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Class Comparison</CardTitle>
                <CardDescription>Attendance rates across different classes</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { class: "Grade 10-A", rate: 91 },
                    { class: "Grade 10-B", rate: 88 },
                    { class: "Grade 9-A", rate: 94 },
                    { class: "Grade 9-B", rate: 86 },
                  ].map((item) => (
                    <div key={item.class} className="flex items-center justify-between">
                      <span className="text-sm font-medium">{item.class}</span>
                      <div className="flex items-center space-x-2">
                        <div className="w-32 bg-gray-200 rounded-full h-2">
                          <div className="bg-blue-600 h-2 rounded-full" style={{ width: `${item.rate}%` }}></div>
                        </div>
                        <span className="text-sm font-medium">{item.rate}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
