"use client"

import { AdminLayout } from "@/components/layouts/AdminLayout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { 
  BookOpen, 
  Users, 
  Calendar, 
  Clock,
  Plus,
  Edit,
  Download,
  Filter,
  Eye,
  UserCheck
} from "lucide-react"

export default function ClassAssignmentsPage() {
  const assignmentData = [
    {
      id: "1",
      teacher: "Sarah Johnson",
      subject: "Mathematics",
      classes: ["10A", "10B", "11A"],
      totalStudents: 87,
      workload: "High",
      status: "active"
    },
    {
      id: "2",
      teacher: "Michael Chen", 
      subject: "Physics",
      classes: ["11B", "12A"],
      totalStudents: 58,
      workload: "Medium",
      status: "active"
    },
    {
      id: "3",
      teacher: "Emily Davis",
      subject: "English",
      classes: ["9C", "10A", "12A"],
      totalStudents: 92,
      workload: "High",
      status: "active"
    }
  ]

  const subjectDistribution = [
    { subject: "Mathematics", teachers: 8, classes: 15, avgStudents: 28 },
    { subject: "Science", teachers: 12, classes: 18, avgStudents: 25 },
    { subject: "English", teachers: 6, classes: 12, avgStudents: 30 },
    { subject: "Social Studies", teachers: 7, classes: 14, avgStudents: 27 },
    { subject: "Arts", teachers: 5, classes: 8, avgStudents: 22 },
    { subject: "Physical Education", teachers: 4, classes: 10, avgStudents: 35 }
  ]

  const getWorkloadBadge = (workload: string) => {
    switch (workload) {
      case "High":
        return <Badge variant="destructive">High</Badge>
      case "Medium":
        return <Badge className="bg-yellow-500">Medium</Badge>
      case "Low":
        return <Badge className="bg-green-500">Low</Badge>
      default:
        return <Badge variant="secondary">Unknown</Badge>
    }
  }

  return (
    <AdminLayout>
      <div className="space-y-6 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Class Assignments</h1>
            <p className="text-muted-foreground">
              Manage teacher-class assignments and workload distribution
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
              New Assignment
            </Button>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Assignments</CardTitle>
              <BookOpen className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">156</div>
              <p className="text-xs text-muted-foreground">
                Active teacher-class pairs
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Average Workload</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">3.5</div>
              <p className="text-xs text-muted-foreground">
                Classes per teacher
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">High Workload</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">8</div>
              <p className="text-xs text-muted-foreground">
                Teachers with 4+ classes
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Unassigned Classes</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">2</div>
              <p className="text-xs text-muted-foreground">
                Need teacher assignment
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Assignment Tabs */}
        <Tabs defaultValue="current" className="space-y-4">
          <TabsList>
            <TabsTrigger value="current">Current Assignments</TabsTrigger>
            <TabsTrigger value="workload">Workload Analysis</TabsTrigger>
            <TabsTrigger value="subjects">Subject Distribution</TabsTrigger>
            <TabsTrigger value="planning">Assignment Planning</TabsTrigger>
          </TabsList>

          <TabsContent value="current" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Teacher-Class Assignments</CardTitle>
                <CardDescription>
                  Current active assignments and teacher workloads
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {assignmentData.map((assignment) => (
                    <div key={assignment.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                          <UserCheck className="h-5 w-5" />
                        </div>
                        <div>
                          <h4 className="font-semibold">{assignment.teacher}</h4>
                          <p className="text-sm text-muted-foreground">{assignment.subject}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-6">
                        <div className="text-center">
                          <div className="text-sm font-medium">{assignment.classes.join(", ")}</div>
                          <div className="text-xs text-muted-foreground">Classes</div>
                        </div>
                        <div className="text-center">
                          <div className="text-sm font-medium">{assignment.totalStudents}</div>
                          <div className="text-xs text-muted-foreground">Students</div>
                        </div>
                        <div className="text-center">
                          {getWorkloadBadge(assignment.workload)}
                        </div>
                        <div className="flex items-center space-x-2">
                          <Button variant="outline" size="sm">
                            <Eye className="h-4 w-4 mr-2" />
                            View
                          </Button>
                          <Button variant="outline" size="sm">
                            <Edit className="h-4 w-4 mr-2" />
                            Edit
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="workload" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Workload Distribution</CardTitle>
                <CardDescription>
                  Analysis of teacher workloads and class distribution
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid gap-4 md:grid-cols-3">
                    <div className="text-center p-4 border rounded-lg">
                      <div className="text-2xl font-bold text-green-600">15</div>
                      <div className="text-sm text-muted-foreground">Low Workload</div>
                      <div className="text-xs text-muted-foreground">1-2 classes</div>
                    </div>
                    <div className="text-center p-4 border rounded-lg">
                      <div className="text-2xl font-bold text-yellow-600">22</div>
                      <div className="text-sm text-muted-foreground">Medium Workload</div>
                      <div className="text-xs text-muted-foreground">3-4 classes</div>
                    </div>
                    <div className="text-center p-4 border rounded-lg">
                      <div className="text-2xl font-bold text-red-600">8</div>
                      <div className="text-sm text-muted-foreground">High Workload</div>
                      <div className="text-xs text-muted-foreground">5+ classes</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="subjects" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Subject Distribution</CardTitle>
                <CardDescription>
                  Teacher and class distribution across subjects
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {subjectDistribution.map((subject) => (
                    <div key={subject.subject} className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <h4 className="font-semibold">{subject.subject}</h4>
                        <p className="text-sm text-muted-foreground">
                          {subject.teachers} teachers • {subject.classes} classes
                        </p>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold">{subject.avgStudents}</div>
                        <div className="text-xs text-muted-foreground">Avg students/class</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="planning" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Assignment Planning</CardTitle>
                <CardDescription>
                  Plan and optimize future teacher-class assignments
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <Calendar className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                  <p className="text-muted-foreground">Assignment planning tools coming soon</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </AdminLayout>
  )
}
