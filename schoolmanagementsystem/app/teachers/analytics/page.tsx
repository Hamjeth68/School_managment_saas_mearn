"use client";

import { AdminLayout } from "@/components/layouts/AdminLayout";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  BarChart3,
  Users,
  TrendingUp,
  Award,
  Clock,
  Target,
  Download,
  Filter,
} from "lucide-react";

export default function TeacherAnalyticsPage() {
  const kpiData = [
    {
      title: "Total Teachers",
      value: "45",
      change: "+3",
      changeType: "positive" as const,
      icon: Users,
    },
    {
      title: "Average Performance",
      value: "4.2/5",
      change: "+0.3",
      changeType: "positive" as const,
      icon: Award,
    },
    {
      title: "Attendance Rate",
      value: "96.8%",
      change: "+2.1%",
      changeType: "positive" as const,
      icon: Clock,
    },
    {
      title: "Student Satisfaction",
      value: "4.5/5",
      change: "+0.2",
      changeType: "positive" as const,
      icon: Target,
    },
  ];

  return (
    <AdminLayout>
      <div className="space-y-6 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">
              Teacher Analytics
            </h1>
            <p className="text-muted-foreground">
              Comprehensive insights into teacher performance and metrics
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
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {kpiData.map((kpi) => (
            <Card key={kpi.title}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  {kpi.title}
                </CardTitle>
                <kpi.icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{kpi.value}</div>
                <div className="flex items-center text-xs text-muted-foreground">
                  <Badge
                    variant={
                      kpi.changeType === "positive" ? "default" : "destructive"
                    }
                    className="mr-1"
                  >
                    {kpi.change}
                  </Badge>
                  from last month
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Analytics Tabs */}
        <Tabs defaultValue="overview" className="space-y-4">
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="performance">Performance</TabsTrigger>
            <TabsTrigger value="attendance">Attendance</TabsTrigger>
            <TabsTrigger value="subjects">Subject Analysis</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Teacher Distribution by Department</CardTitle>
                  <CardDescription>
                    Number of teachers across different departments
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[
                      { dept: "Mathematics", count: 8, percentage: 18 },
                      { dept: "Science", count: 12, percentage: 27 },
                      { dept: "English", count: 6, percentage: 13 },
                      { dept: "Social Studies", count: 7, percentage: 16 },
                      { dept: "Arts", count: 5, percentage: 11 },
                      { dept: "Physical Education", count: 7, percentage: 15 },
                    ].map((item) => (
                      <div
                        key={item.dept}
                        className="flex items-center justify-between"
                      >
                        <span className="text-sm font-medium">{item.dept}</span>
                        <div className="flex items-center space-x-2">
                          <div className="w-20 bg-secondary rounded-full h-2">
                            <div
                              className="bg-primary h-2 rounded-full"
                              style={{ width: `${item.percentage}%` }}
                            />
                          </div>
                          <span className="text-sm text-muted-foreground">
                            {item.count}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Experience Distribution</CardTitle>
                  <CardDescription>
                    Teachers grouped by years of experience
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[
                      { range: "0-2 years", count: 8, color: "bg-blue-500" },
                      { range: "3-5 years", count: 12, color: "bg-green-500" },
                      {
                        range: "6-10 years",
                        count: 15,
                        color: "bg-yellow-500",
                      },
                      { range: "11+ years", count: 10, color: "bg-purple-500" },
                    ].map((item) => (
                      <div
                        key={item.range}
                        className="flex items-center justify-between"
                      >
                        <div className="flex items-center space-x-2">
                          <div
                            className={`w-3 h-3 rounded-full ${item.color}`}
                          />
                          <span className="text-sm font-medium">
                            {item.range}
                          </span>
                        </div>
                        <span className="text-sm text-muted-foreground">
                          {item.count} teachers
                        </span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="performance" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Performance Metrics</CardTitle>
                <CardDescription>
                  Teacher performance evaluation results
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <BarChart3 className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                  <p className="text-muted-foreground">
                    Performance analytics dashboard coming soon
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="attendance" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Attendance Analytics</CardTitle>
                <CardDescription>
                  Teacher attendance patterns and trends
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <Clock className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                  <p className="text-muted-foreground">
                    Attendance analytics dashboard coming soon
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="subjects" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Subject Analysis</CardTitle>
                <CardDescription>
                  Performance analysis by subject areas
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <TrendingUp className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                  <p className="text-muted-foreground">
                    Subject analysis dashboard coming soon
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </AdminLayout>
  );
}
