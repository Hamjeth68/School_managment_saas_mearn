"use client";

import { useState } from "react";
import { AdminLayout } from "@/components/layouts/AdminLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { 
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
  BarChart3,
  User,
  GraduationCap,
  Star,
  Trophy,
  Activity
} from "lucide-react";

export default function ProgressReportsPage() {
  const [selectedClass, setSelectedClass] = useState("all")
  const [selectedPeriod, setSelectedPeriod] = useState("quarter")
  const [searchTerm, setSearchTerm] = useState("")

  // Mock student progress data
  const studentProgress = [
    {
      id: "1",
      name: "John Smith",
      class: "Grade 10-A",
      rollNo: "10A001",
      attendance: 94.5,
      academicScore: 88.7,
      behavior: "Excellent",
      subjects: {
        math: { score: 92, attendance: 96 },
        english: { score: 85, attendance: 93 },
        science: { score: 90, attendance: 95 },
        history: { score: 87, attendance: 92 }
      },
      trends: {
        attendance: 2.3,
        academic: 1.8,
        behavior: 0.5
      },
      achievements: ["Perfect Attendance", "Honor Roll"],
      concerns: []
    },
    {
      id: "2",
      name: "Sarah Johnson",
      class: "Grade 10-A",
      rollNo: "10A002",
      attendance: 87.2,
      academicScore: 91.3,
      behavior: "Good",
      subjects: {
        math: { score: 94, attendance: 89 },
        english: { score: 89, attendance: 85 },
        science: { score: 93, attendance: 88 },
        history: { score: 88, attendance: 86 }
      },
      trends: {
        attendance: -1.2,
        academic: 2.1,
        behavior: 0.0
      },
      achievements: ["Science Fair Winner"],
      concerns: ["Attendance declining"]
    },
    {
      id: "3",
      name: "Michael Brown",
      class: "Grade 10-B",
      rollNo: "10B015",
      attendance: 78.9,
      academicScore: 76.4,
      behavior: "Needs Improvement",
      subjects: {
        math: { score: 72, attendance: 75 },
        english: { score: 80, attendance: 82 },
        science: { score: 78, attendance: 79 },
        history: { score: 75, attendance: 80 }
      },
      trends: {
        attendance: -3.5,
        academic: -2.1,
        behavior: -1.0
      },
      achievements: [],
      concerns: ["Low attendance", "Academic performance", "Behavioral issues"]
    }
  ]

  const classOverview = [
    { class: "Grade 10-A", students: 30, avgAttendance: 91.2, avgScore: 87.5, topPerformers: 8, needsAttention: 3 },
    { class: "Grade 10-B", students: 28, avgAttendance: 85.7, avgScore: 82.1, topPerformers: 5, needsAttention: 7 },
    { class: "Grade 11-A", students: 32, avgAttendance: 89.3, avgScore: 85.9, topPerformers: 9, needsAttention: 4 },
    { class: "Grade 11-B", students: 29, avgAttendance: 87.8, avgScore: 84.2, topPerformers: 6, needsAttention: 5 },
    { class: "Grade 12-A", students: 25, avgAttendance: 93.1, avgScore: 90.3, topPerformers: 12, needsAttention: 2 },
    { class: "Grade 12-B", students: 27, avgAttendance: 88.9, avgScore: 86.7, topPerformers: 8, needsAttention: 3 }
  ]

  const getPerformanceColor = (score: number) => {
    if (score >= 90) return "text-green-600"
    if (score >= 80) return "text-yellow-600"
    return "text-red-600"
  }

  const getPerformanceBadge = (score: number) => {
    if (score >= 90) return { variant: "default" as const, text: "Excellent" }
    if (score >= 80) return { variant: "secondary" as const, text: "Good" }
    if (score >= 70) return { variant: "outline" as const, text: "Fair" }
    return { variant: "destructive" as const, text: "Poor" }
  }

  const filteredStudents = studentProgress.filter(student => 
    (selectedClass === "all" || student.class.includes(selectedClass)) &&
    (searchTerm === "" || student.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
     student.rollNo.toLowerCase().includes(searchTerm.toLowerCase()))
  )

  return (
    <AdminLayout>
      <div className="space-y-4 p-4 md:p-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">Progress Reports</h2>
            <p className="text-muted-foreground">
              Comprehensive student progress tracking and analytics
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <Filter className="mr-2 h-4 w-4" />
              Advanced Filters
            </Button>
            <Button variant="outline" size="sm">
              <Download className="mr-2 h-4 w-4" />
              Export Reports
            </Button>
          </div>
        </div>

        {/* Filters and Search */}
        <div className="flex flex-wrap gap-4">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search students..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>

          <Select value={selectedClass} onValueChange={setSelectedClass}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Class" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Classes</SelectItem>
              <SelectItem value="10">Grade 10</SelectItem>
              <SelectItem value="11">Grade 11</SelectItem>
              <SelectItem value="12">Grade 12</SelectItem>
            </SelectContent>
          </Select>

          <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Period" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="quarter">This Quarter</SelectItem>
              <SelectItem value="semester">This Semester</SelectItem>
              <SelectItem value="year">This Year</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Tabs defaultValue="overview" className="space-y-4">
          <TabsList>
            <TabsTrigger value="overview">Class Overview</TabsTrigger>
            <TabsTrigger value="individual">Individual Reports</TabsTrigger>
            <TabsTrigger value="comparisons">Performance Comparison</TabsTrigger>
            <TabsTrigger value="insights">AI Insights</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-4">
            {/* Class Performance Overview */}
            <div className="grid gap-4">
              {classOverview.map((classData, index) => (
                <Card key={index}>
                  <CardHeader>
                    <div className="flex justify-between items-center">
                      <div>
                        <CardTitle className="text-lg">{classData.class}</CardTitle>
                        <CardDescription>{classData.students} students</CardDescription>
                      </div>
                      <div className="flex gap-2">
                        <Badge variant="outline">
                          <Trophy className="mr-1 h-3 w-3" />
                          {classData.topPerformers} Top
                        </Badge>
                        <Badge variant="destructive">
                          <AlertTriangle className="mr-1 h-3 w-3" />
                          {classData.needsAttention} Need Attention
                        </Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-4 md:grid-cols-2">
                      <div>
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-sm font-medium">Average Attendance</span>
                          <span className="text-sm font-bold">{classData.avgAttendance}%</span>
                        </div>
                        <Progress value={classData.avgAttendance} className="h-2" />
                      </div>
                      <div>
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-sm font-medium">Average Academic Score</span>
                          <span className="text-sm font-bold">{classData.avgScore}%</span>
                        </div>
                        <Progress value={classData.avgScore} className="h-2" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="individual" className="space-y-4">
            {/* Individual Student Reports */}
            <div className="space-y-4">
              {filteredStudents.map((student) => (
                <Card key={student.id}>
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-lg">{student.name}</CardTitle>
                        <CardDescription>{student.class} • Roll No: {student.rollNo}</CardDescription>
                      </div>
                      <div className="flex gap-2">
                        <Badge {...getPerformanceBadge(student.academicScore)}>
                          {getPerformanceBadge(student.academicScore).text}
                        </Badge>
                        <Badge variant="outline">
                          {student.behavior}
                        </Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {/* Overall Metrics */}
                      <div className="grid gap-4 md:grid-cols-3">
                        <div className="text-center p-3 bg-blue-50 rounded-lg">
                          <div className="text-2xl font-bold text-blue-900">{student.attendance}%</div>
                          <div className="text-sm text-blue-700">Attendance</div>
                          <div className={`text-xs flex items-center justify-center mt-1 ${student.trends.attendance > 0 ? 'text-green-600' : 'text-red-600'}`}>
                            {student.trends.attendance > 0 ? (
                              <TrendingUp className="mr-1 h-3 w-3" />
                            ) : (
                              <TrendingDown className="mr-1 h-3 w-3" />
                            )}
                            {Math.abs(student.trends.attendance)}%
                          </div>
                        </div>
                        
                        <div className="text-center p-3 bg-green-50 rounded-lg">
                          <div className="text-2xl font-bold text-green-900">{student.academicScore}%</div>
                          <div className="text-sm text-green-700">Academic Score</div>
                          <div className={`text-xs flex items-center justify-center mt-1 ${student.trends.academic > 0 ? 'text-green-600' : 'text-red-600'}`}>
                            {student.trends.academic > 0 ? (
                              <TrendingUp className="mr-1 h-3 w-3" />
                            ) : (
                              <TrendingDown className="mr-1 h-3 w-3" />
                            )}
                            {Math.abs(student.trends.academic)}%
                          </div>
                        </div>
                        
                        <div className="text-center p-3 bg-purple-50 rounded-lg">
                          <div className="text-lg font-bold text-purple-900">{student.behavior}</div>
                          <div className="text-sm text-purple-700">Behavior</div>
                          <div className={`text-xs flex items-center justify-center mt-1 ${student.trends.behavior >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                            {student.trends.behavior >= 0 ? (
                              <TrendingUp className="mr-1 h-3 w-3" />
                            ) : (
                              <TrendingDown className="mr-1 h-3 w-3" />
                            )}
                            Stable
                          </div>
                        </div>
                      </div>

                      {/* Subject Performance */}
                      <div>
                        <h4 className="font-medium mb-3">Subject Performance</h4>
                        <div className="grid gap-3 md:grid-cols-2">
                          {Object.entries(student.subjects).map(([subject, data]) => (
                            <div key={subject} className="border rounded-lg p-3">
                              <div className="flex justify-between items-center mb-2">
                                <span className="font-medium capitalize">{subject}</span>
                                <div className="flex gap-2">
                                  <Badge variant="outline" className="text-xs">
                                    Score: {data.score}%
                                  </Badge>
                                  <Badge variant="outline" className="text-xs">
                                    Att: {data.attendance}%
                                  </Badge>
                                </div>
                              </div>
                              <div className="space-y-1">
                                <Progress value={data.score} className="h-1.5" />
                                <Progress value={data.attendance} className="h-1.5" />
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Achievements and Concerns */}
                      <div className="grid gap-4 md:grid-cols-2">
                        {student.achievements.length > 0 && (
                          <div>
                            <h4 className="font-medium mb-2 flex items-center">
                              <Trophy className="mr-2 h-4 w-4 text-yellow-500" />
                              Achievements
                            </h4>
                            <div className="space-y-1">
                              {student.achievements.map((achievement, i) => (
                                <Badge key={i} className="mr-2 mb-1 bg-yellow-100 text-yellow-800">
                                  {achievement}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        )}
                        
                        {student.concerns.length > 0 && (
                          <div>
                            <h4 className="font-medium mb-2 flex items-center">
                              <AlertTriangle className="mr-2 h-4 w-4 text-red-500" />
                              Areas of Concern
                            </h4>
                            <div className="space-y-1">
                              {student.concerns.map((concern, i) => (
                                <Badge key={i} variant="destructive" className="mr-2 mb-1">
                                  {concern}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="comparisons" className="space-y-4">
            {/* Performance Comparison Charts */}
            <div className="grid gap-4 lg:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Top Performers</CardTitle>
                  <CardDescription>Students with highest overall performance</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {studentProgress
                      .sort((a, b) => (b.academicScore + b.attendance) / 2 - (a.academicScore + a.attendance) / 2)
                      .slice(0, 5)
                      .map((student, index) => (
                        <div key={student.id} className="flex justify-between items-center p-2 border rounded">
                          <div className="flex items-center gap-3">
                            <div className="w-6 h-6 rounded-full bg-yellow-100 flex items-center justify-center text-xs font-bold text-yellow-800">
                              {index + 1}
                            </div>
                            <div>
                              <div className="font-medium">{student.name}</div>
                              <div className="text-xs text-muted-foreground">{student.class}</div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="font-bold">{((student.academicScore + student.attendance) / 2).toFixed(1)}%</div>
                            <div className="text-xs text-muted-foreground">Overall Score</div>
                          </div>
                        </div>
                      ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Needs Attention</CardTitle>
                  <CardDescription>Students requiring additional support</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {studentProgress
                      .filter(student => student.concerns.length > 0 || student.attendance < 85 || student.academicScore < 80)
                      .map((student) => (
                        <div key={student.id} className="flex justify-between items-center p-2 border rounded border-red-200">
                          <div>
                            <div className="font-medium">{student.name}</div>
                            <div className="text-xs text-muted-foreground">{student.class}</div>
                            <div className="text-xs text-red-600 mt-1">
                              {student.concerns.length > 0 ? student.concerns[0] : 
                               student.attendance < 85 ? "Low attendance" : "Academic support needed"}
                            </div>
                          </div>
                          <div className="text-right">
                            <Badge variant="destructive" className="mb-1">
                              Priority
                            </Badge>
                            <div className="text-xs text-muted-foreground">
                              Att: {student.attendance}% | Score: {student.academicScore}%
                            </div>
                          </div>
                        </div>
                      ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Class Comparison */}
            <Card>
              <CardHeader>
                <CardTitle>Class Performance Comparison</CardTitle>
                <CardDescription>Comparative analysis across all classes</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {classOverview.map((classData, index) => (
                    <div key={index} className="border rounded-lg p-4">
                      <div className="flex justify-between items-center mb-3">
                        <div>
                          <h4 className="font-medium">{classData.class}</h4>
                          <p className="text-sm text-muted-foreground">{classData.students} students</p>
                        </div>
                        <div className="flex gap-2">
                          <Badge className="bg-green-100 text-green-800">
                            <Star className="mr-1 h-3 w-3" />
                            {classData.topPerformers}
                          </Badge>
                          <Badge variant="destructive">
                            <AlertTriangle className="mr-1 h-3 w-3" />
                            {classData.needsAttention}
                          </Badge>
                        </div>
                      </div>
                      
                      <div className="grid gap-3 md:grid-cols-2">
                        <div>
                          <div className="flex justify-between text-sm mb-1">
                            <span>Attendance</span>
                            <span className="font-medium">{classData.avgAttendance}%</span>
                          </div>
                          <Progress value={classData.avgAttendance} className="h-2" />
                        </div>
                        <div>
                          <div className="flex justify-between text-sm mb-1">
                            <span>Academic Score</span>
                            <span className="font-medium">{classData.avgScore}%</span>
                          </div>
                          <Progress value={classData.avgScore} className="h-2" />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="insights" className="space-y-4">
            {/* AI-Powered Insights */}
            <div className="grid gap-4 lg:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Activity className="mr-2 h-5 w-5" />
                    Performance Insights
                  </CardTitle>
                  <CardDescription>AI-generated recommendations</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-3 bg-green-50 rounded-lg border-l-4 border-green-400">
                      <div className="font-medium text-green-900">Positive Trend</div>
                      <div className="text-sm text-green-700 mt-1">
                        Grade 12-A shows consistent improvement in both attendance (93.1%) and academic performance (90.3%). 
                        Consider this class as a model for best practices.
                      </div>
                    </div>
                    
                    <div className="p-3 bg-yellow-50 rounded-lg border-l-4 border-yellow-400">
                      <div className="font-medium text-yellow-900">Attention Required</div>
                      <div className="text-sm text-yellow-700 mt-1">
                        Grade 10-B attendance has declined by 3.2% this quarter. Recommend implementing 
                        targeted intervention strategies and parent engagement programs.
                      </div>
                    </div>
                    
                    <div className="p-3 bg-blue-50 rounded-lg border-l-4 border-blue-400">
                      <div className="font-medium text-blue-900">Optimization Opportunity</div>
                      <div className="text-sm text-blue-700 mt-1">
                        Afternoon periods (5th-6th) show 15% lower attendance. Consider rescheduling 
                        important subjects to morning slots for better engagement.
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Target className="mr-2 h-5 w-5" />
                    Action Items
                  </CardTitle>
                  <CardDescription>Recommended next steps</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3 p-3 border rounded-lg">
                      <div className="w-2 h-2 rounded-full bg-red-500 mt-2"></div>
                      <div>
                        <div className="font-medium text-sm">High Priority</div>
                        <div className="text-sm text-muted-foreground">
                          Schedule parent meetings for 5 students with critical attendance issues
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-3 p-3 border rounded-lg">
                      <div className="w-2 h-2 rounded-full bg-yellow-500 mt-2"></div>
                      <div>
                        <div className="font-medium text-sm">Medium Priority</div>
                        <div className="text-sm text-muted-foreground">
                          Implement peer mentoring program for Grade 10-B students
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-3 p-3 border rounded-lg">
                      <div className="w-2 h-2 rounded-full bg-green-500 mt-2"></div>
                      <div>
                        <div className="font-medium text-sm">Low Priority</div>
                        <div className="text-sm text-muted-foreground">
                          Recognize and reward top-performing classes in assembly
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Predictive Analytics */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <BarChart3 className="mr-2 h-5 w-5" />
                  Predictive Analytics
                </CardTitle>
                <CardDescription>Forecasted performance trends</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-3">
                  <div className="text-center p-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg">
                    <div className="text-2xl font-bold text-blue-900">92.1%</div>
                    <div className="text-sm text-blue-700">Predicted End-of-Term</div>
                    <div className="text-xs text-blue-600 mt-1">+4.6% improvement expected</div>
                  </div>
                  
                  <div className="text-center p-4 bg-gradient-to-br from-green-50 to-green-100 rounded-lg">
                    <div className="text-2xl font-bold text-green-900">15</div>
                    <div className="text-sm text-green-700">Students at Risk</div>
                    <div className="text-xs text-green-600 mt-1">Early intervention recommended</div>
                  </div>
                  
                  <div className="text-center p-4 bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg">
                    <div className="text-2xl font-bold text-purple-900">8.5</div>
                    <div className="text-sm text-purple-700">Days to Target</div>
                    <div className="text-xs text-purple-600 mt-1">90% attendance goal</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </AdminLayout>
  )
}
