"use client";

import { AdminLayout } from "@/components/layouts/AdminLayout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { 
  TrendingUp, 
  Award, 
  Target, 
  Star,
  Users,
  BookOpen,
  Clock,
  Download,
  Filter,
  Eye
} from "lucide-react"

export default function TeacherPerformancePage() {
  const performanceData = [
    {
      id: "1",
      name: "Sarah Johnson",
      department: "Mathematics",
      overallRating: 4.8,
      studentFeedback: 4.7,
      peerReview: 4.9,
      adminRating: 4.8,
      status: "excellent"
    },
    {
      id: "2", 
      name: "Michael Chen",
      department: "Science",
      overallRating: 4.5,
      studentFeedback: 4.4,
      peerReview: 4.6,
      adminRating: 4.5,
      status: "good"
    },
    {
      id: "3",
      name: "Emily Davis",
      department: "English", 
      overallRating: 4.2,
      studentFeedback: 4.1,
      peerReview: 4.3,
      adminRating: 4.2,
      status: "satisfactory"
    }
  ]

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "excellent":
        return <Badge className="bg-green-500">Excellent</Badge>
      case "good":
        return <Badge className="bg-blue-500">Good</Badge>
      case "satisfactory":
        return <Badge className="bg-yellow-500">Satisfactory</Badge>
      default:
        return <Badge variant="secondary">Pending</Badge>
    }
  }

  return (
    <AdminLayout>
      <div className="space-y-6 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Teacher Performance Tracking</h1>
            <p className="text-muted-foreground">
              Monitor and evaluate teacher performance across multiple metrics
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm">
              <Filter className="h-4 w-4 mr-2" />
              Filter
            </Button>
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export Report
            </Button>
          </div>
        </div>

        {/* Performance Overview */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Average Rating</CardTitle>
              <Star className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">4.5/5</div>
              <p className="text-xs text-muted-foreground">
                +0.2 from last quarter
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Evaluations Complete</CardTitle>
              <Target className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">42/45</div>
              <p className="text-xs text-muted-foreground">
                93% completion rate
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Top Performers</CardTitle>
              <Award className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">12</div>
              <p className="text-xs text-muted-foreground">
                Excellent rating (4.5+)
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Improvement Plans</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">3</div>
              <p className="text-xs text-muted-foreground">
                Active development plans
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Performance Tabs */}
        <Tabs defaultValue="overview" className="space-y-4">
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="individual">Individual Reviews</TabsTrigger>
            <TabsTrigger value="metrics">Performance Metrics</TabsTrigger>
            <TabsTrigger value="development">Development Plans</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Performance Distribution</CardTitle>
                <CardDescription>
                  Teacher performance ratings across the school
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Excellent (4.5-5.0)</span>
                    <div className="flex items-center space-x-2">
                      <Progress value={27} className="w-32" />
                      <span className="text-sm text-muted-foreground">12 teachers</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Good (4.0-4.4)</span>
                    <div className="flex items-center space-x-2">
                      <Progress value={47} className="w-32" />
                      <span className="text-sm text-muted-foreground">21 teachers</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Satisfactory (3.5-3.9)</span>
                    <div className="flex items-center space-x-2">
                      <Progress value={20} className="w-32" />
                      <span className="text-sm text-muted-foreground">9 teachers</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Needs Improvement (&lt;3.5)</span>
                    <div className="flex items-center space-x-2">
                      <Progress value={7} className="w-32" />
                      <span className="text-sm text-muted-foreground">3 teachers</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="individual" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Individual Performance Reviews</CardTitle>
                <CardDescription>
                  Detailed performance data for each teacher
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {performanceData.map((teacher) => (
                    <div key={teacher.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                          <span className="text-sm font-semibold">{teacher.name.charAt(0)}</span>
                        </div>
                        <div>
                          <h4 className="font-semibold">{teacher.name}</h4>
                          <p className="text-sm text-muted-foreground">{teacher.department}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4">
                        <div className="text-center">
                          <div className="text-lg font-bold">{teacher.overallRating}</div>
                          <div className="text-xs text-muted-foreground">Overall</div>
                        </div>
                        <div className="text-center">
                          <div className="text-sm">{teacher.studentFeedback}</div>
                          <div className="text-xs text-muted-foreground">Student</div>
                        </div>
                        <div className="text-center">
                          <div className="text-sm">{teacher.peerReview}</div>
                          <div className="text-xs text-muted-foreground">Peer</div>
                        </div>
                        <div className="text-center">
                          <div className="text-sm">{teacher.adminRating}</div>
                          <div className="text-xs text-muted-foreground">Admin</div>
                        </div>
                        {getStatusBadge(teacher.status)}
                        <Button variant="outline" size="sm">
                          <Eye className="h-4 w-4 mr-2" />
                          View Details
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="metrics" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Performance Metrics</CardTitle>
                <CardDescription>
                  Key performance indicators and trends
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <TrendingUp className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                  <p className="text-muted-foreground">Detailed metrics dashboard coming soon</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="development" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Professional Development Plans</CardTitle>
                <CardDescription>
                  Active improvement and development initiatives
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <BookOpen className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                  <p className="text-muted-foreground">Development plans dashboard coming soon</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </AdminLayout>
  )
}
