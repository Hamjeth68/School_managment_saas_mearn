"use client";
import { useState } from "react";
import { AdminLayout } from "@/components/layouts/AdminLayout";
import { GradebookManagement } from "@/components/academic/gradebook-management";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Award, BarChart3, FileSpreadsheet, Filter, Search, TrendingUp } from "lucide-react";

// Mock data for gradebook
const mockGradebookData = {
  classes: [
    { id: "1", name: "Grade 10-A", subject: "Mathematics", students: 28 },
    { id: "2", name: "Grade 10-B", subject: "Physics", students: 25 },
    { id: "3", name: "Grade 11-A", subject: "Chemistry", students: 30 },
  ],
  recentGrades: [
    { id: "1", studentName: "John Doe", subject: "Mathematics", assignment: "Quiz 1", grade: "A", points: "95/100" },
    { id: "2", studentName: "Jane Smith", subject: "Physics", assignment: "Lab Report", grade: "B+", points: "87/100" },
    { id: "3", studentName: "Mike Johnson", subject: "Chemistry", assignment: "Test 1", grade: "A-", points: "92/100" },
  ],
  gradingStats: {
    totalAssignments: 156,
    pendingGrades: 23,
    averageGrade: 85.4,
    completionRate: 94.2,
  }
};

export default function GradesPage() {
  const [selectedClass, setSelectedClass] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <AdminLayout>
      <div className="space-y-4 p-4 md:p-6">
        <div className="flex flex-col space-y-2">
          <h1 className="text-2xl font-bold tracking-tight">Grade Management</h1>
          <p className="text-muted-foreground">
            Manage student grades, assignments, and academic performance
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Assignments</CardTitle>
              <FileSpreadsheet className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{mockGradebookData.gradingStats.totalAssignments}</div>
              <p className="text-xs text-muted-foreground">
                Across all subjects
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pending Grades</CardTitle>
              <Award className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-600">{mockGradebookData.gradingStats.pendingGrades}</div>
              <p className="text-xs text-muted-foreground">
                Need grading
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Average Grade</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{mockGradebookData.gradingStats.averageGrade}%</div>
              <p className="text-xs text-muted-foreground">
                Class performance
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Completion Rate</CardTitle>
              <BarChart3 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">{mockGradebookData.gradingStats.completionRate}%</div>
              <p className="text-xs text-muted-foreground">
                Assignment completion
              </p>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="gradebook" className="space-y-4">
          <TabsList>
            <TabsTrigger value="gradebook">Gradebook</TabsTrigger>
            <TabsTrigger value="analytics">Grade Analytics</TabsTrigger>
            <TabsTrigger value="reports">Grade Reports</TabsTrigger>
          </TabsList>

          <TabsContent value="gradebook" className="space-y-4">
            {/* Filters */}
            <Card>
              <CardHeader>
                <CardTitle>Gradebook Filters</CardTitle>
                <CardDescription>Filter and search grade records</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="flex-1">
                    <div className="relative">
                      <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                      <Input
                        placeholder="Search students, assignments..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-8"
                      />
                    </div>
                  </div>
                  <Select value={selectedClass} onValueChange={setSelectedClass}>
                    <SelectTrigger className="w-full sm:w-[200px]">
                      <SelectValue placeholder="Select class" />
                    </SelectTrigger>
                    <SelectContent>
                      {mockGradebookData.classes.map((cls) => (
                        <SelectItem key={cls.id} value={cls.id}>
                          {cls.name} - {cls.subject}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Button variant="outline" size="icon">
                    <Filter className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>

            <GradebookManagement />
          </TabsContent>

          <TabsContent value="analytics" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Grade Distribution</CardTitle>
                  <CardDescription>Distribution of grades across all subjects</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[
                      { grade: "A", count: 45, percentage: 28.8, color: "bg-green-500" },
                      { grade: "B", count: 52, percentage: 33.3, color: "bg-blue-500" },
                      { grade: "C", count: 38, percentage: 24.4, color: "bg-yellow-500" },
                      { grade: "D", count: 15, percentage: 9.6, color: "bg-orange-500" },
                      { grade: "F", count: 6, percentage: 3.9, color: "bg-red-500" },
                    ].map((item) => (
                      <div key={item.grade} className="flex items-center space-x-3">
                        <div className={`w-3 h-3 rounded-full ${item.color}`} />
                        <span className="font-medium w-8">{item.grade}:</span>
                        <div className="flex-1 bg-gray-200 rounded-full h-2">
                          <div
                            className={`h-2 rounded-full ${item.color}`}
                            style={{ width: `${item.percentage}%` }}
                          />
                        </div>
                        <span className="text-sm text-muted-foreground w-12">{item.count}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Subject Performance</CardTitle>
                  <CardDescription>Average performance by subject</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[
                      { subject: "Mathematics", average: 87.5, trend: "up" },
                      { subject: "Physics", average: 84.2, trend: "up" },
                      { subject: "Chemistry", average: 82.8, trend: "down" },
                      { subject: "English", average: 89.1, trend: "up" },
                      { subject: "Biology", average: 85.7, trend: "stable" },
                    ].map((item) => (
                      <div key={item.subject} className="flex items-center justify-between">
                        <span className="font-medium">{item.subject}</span>
                        <div className="flex items-center space-x-2">
                          <span className="text-lg font-bold">{item.average}%</span>
                          <Badge variant={item.trend === "up" ? "default" : item.trend === "down" ? "destructive" : "secondary"}>
                            {item.trend}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="reports" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Grade Reports</CardTitle>
                <CardDescription>Generate and download grade reports</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  <Button variant="outline" className="h-20 flex-col space-y-2">
                    <FileSpreadsheet className="h-6 w-6" />
                    <span>Class Report</span>
                  </Button>
                  <Button variant="outline" className="h-20 flex-col space-y-2">
                    <BarChart3 className="h-6 w-6" />
                    <span>Performance Report</span>
                  </Button>
                  <Button variant="outline" className="h-20 flex-col space-y-2">
                    <TrendingUp className="h-6 w-6" />
                    <span>Progress Report</span>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </AdminLayout>
  );
}
