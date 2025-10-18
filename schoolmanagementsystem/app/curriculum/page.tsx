"use client";
import { useState } from "react";
import { AdminLayout } from "@/components/layouts/AdminLayout";
import { CurriculumManagement } from "@/components/academic/curriculum-management";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BookOpen, Calendar, Target, TrendingUp, Users, FileText, Plus } from "lucide-react";

const mockCurriculumStats = {
  totalSubjects: 12,
  activeCourses: 48,
  completionRate: 78.5,
  upcomingDeadlines: 8,
};

export default function CurriculumPage() {
  return (
    <AdminLayout>
      <div className="space-y-4 p-4 md:p-6">
        <div className="flex flex-col space-y-2">
          <h1 className="text-2xl font-bold tracking-tight">Curriculum Management</h1>
          <p className="text-muted-foreground">
            Design, manage, and track curriculum across all subjects and grades
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Subjects</CardTitle>
              <BookOpen className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{mockCurriculumStats.totalSubjects}</div>
              <p className="text-xs text-muted-foreground">
                Active subjects
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Courses</CardTitle>
              <Target className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{mockCurriculumStats.activeCourses}</div>
              <p className="text-xs text-muted-foreground">
                Running this semester
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Completion Rate</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{mockCurriculumStats.completionRate}%</div>
              <p className="text-xs text-muted-foreground">
                Curriculum progress
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Upcoming Deadlines</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-600">{mockCurriculumStats.upcomingDeadlines}</div>
              <p className="text-xs text-muted-foreground">
                This month
              </p>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="overview" className="space-y-4">
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="subjects">Subjects</TabsTrigger>
            <TabsTrigger value="standards">Standards</TabsTrigger>
            <TabsTrigger value="mapping">Curriculum Mapping</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-4">
            <CurriculumManagement />
          </TabsContent>

          <TabsContent value="subjects" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Subject Curriculum</CardTitle>
                <CardDescription>Manage curriculum for each subject</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {[
                    { name: "Mathematics", grade: "Grade 10", units: 8, completion: 75 },
                    { name: "Physics", grade: "Grade 11", units: 6, completion: 82 },
                    { name: "Chemistry", grade: "Grade 11", units: 7, completion: 68 },
                    { name: "English", grade: "Grade 10", units: 5, completion: 90 },
                    { name: "Biology", grade: "Grade 12", units: 9, completion: 55 },
                    { name: "History", grade: "Grade 9", units: 6, completion: 88 },
                  ].map((subject) => (
                    <Card key={subject.name}>
                      <CardHeader className="pb-3">
                        <CardTitle className="text-lg">{subject.name}</CardTitle>
                        <CardDescription>{subject.grade}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span>Units: {subject.units}</span>
                            <span>{subject.completion}% Complete</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div
                              className="bg-blue-600 h-2 rounded-full"
                              style={{ width: `${subject.completion}%` }}
                            />
                          </div>
                          <Button variant="outline" size="sm" className="w-full mt-2">
                            <FileText className="h-4 w-4 mr-2" />
                            View Curriculum
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="standards" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Learning Standards</CardTitle>
                <CardDescription>Educational standards and benchmarks</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { 
                      standard: "Common Core Mathematics", 
                      subjects: ["Mathematics", "Statistics"], 
                      compliance: 95,
                      status: "Active"
                    },
                    { 
                      standard: "Next Generation Science Standards", 
                      subjects: ["Physics", "Chemistry", "Biology"], 
                      compliance: 88,
                      status: "Active"
                    },
                    { 
                      standard: "English Language Arts Standards", 
                      subjects: ["English", "Literature"], 
                      compliance: 92,
                      status: "Active"
                    },
                  ].map((standard) => (
                    <Card key={standard.standard}>
                      <CardContent className="pt-6">
                        <div className="flex items-center justify-between">
                          <div>
                            <h3 className="font-semibold">{standard.standard}</h3>
                            <p className="text-sm text-muted-foreground">
                              {standard.subjects.join(", ")}
                            </p>
                          </div>
                          <div className="text-right">
                            <Badge variant="default">{standard.status}</Badge>
                            <p className="text-sm text-muted-foreground mt-1">
                              {standard.compliance}% Compliance
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="mapping" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Curriculum Mapping</CardTitle>
                <CardDescription>Map curriculum to learning objectives and assessments</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <Target className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">Curriculum Mapping Tool</h3>
                  <p className="text-muted-foreground mb-4">
                    Visual curriculum mapping and alignment tools coming soon
                  </p>
                  <Button>
                    <Plus className="h-4 w-4 mr-2" />
                    Create Curriculum Map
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
