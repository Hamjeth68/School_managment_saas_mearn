"use client"

import type { LucideIcon } from "lucide-react"
import { Users, ClipboardList, Calendar, Award, BookOpen, Brain, ArrowRight } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { StatsCard } from "@/components/dashboard/stats-card"
import { PerformanceChart } from "@/components/dashboard/performance-chart"
import { ActivityFeed } from "@/components/dashboard/activity-feed"
import { CalendarWidget } from "@/components/dashboard/calendar-widget"
import { QuickActions } from "@/components/dashboard/quick-actions"
import type { UserRole } from "@/types/auth"
import Image from "next/image"
import { DashboardToolbar } from "@/components/dashboard/dashboard-toolbar"

const teacherStats = [
  { title: "My Classes", value: "6", change: "0%", icon: BookOpen, trend: "neutral" as const },
  { title: "Students", value: "180", change: "+5%", icon: Users, trend: "up" as const },
  { title: "Pending Grading", value: "12", change: "-2", icon: ClipboardList, trend: "down" as const },
  { title: "Attendance Today", value: "94%", change: "+1%", icon: Calendar, trend: "up" as const },
]

const performanceData = [
  { month: "Jan", value: 78, target: 80 },
  { month: "Feb", value: 82, target: 82 },
  { month: "Mar", value: 85, target: 83 },
  { month: "Apr", value: 84, target: 84 },
  { month: "May", value: 88, target: 85 },
  { month: "Jun", value: 90, target: 86 },
]

const activities = [
  {
    id: "a1",
    type: "assignment" as const,
    title: "Algebra Homework Due",
    description: "Grade 10-A • 11:59 PM",
    time: "2h ago",
    priority: "high" as const,
  },
  {
    id: "a2",
    type: "meeting" as const,
    title: "Parent-Teacher Meeting",
    description: "John Doe • Room B2",
    time: "Today 2:00 PM",
    priority: "medium" as const,
  },
  {
    id: "a3",
    type: "exam" as const,
    title: "History Quiz Published",
    description: "Grade 11-B",
    time: "Yesterday",
    priority: "low" as const,
  },
  {
    id: "a4",
    type: "announcement" as const,
    title: "School Holiday Notice",
    description: "Next Friday",
    time: "3d ago",
  },
]

const todayEvents = [
  { id: "e1", title: "Mathematics - 10A", time: "9:00 AM - 10:00 AM", type: "class" as const },
  { id: "e2", title: "Science Lab - 11B", time: "10:30 AM - 12:00 PM", type: "class" as const },
  { id: "e3", title: "PTM - John Doe", time: "2:00 PM - 2:30 PM", type: "meeting" as const },
  { id: "e4", title: "History Quiz", time: "3:30 PM - 4:00 PM", type: "exam" as const },
]

const topStudents = [
  { id: "s1", name: "Aarav Sharma", grade: "10-A", score: 96 },
  { id: "s2", name: "Priya Patel", grade: "10-A", score: 94 },
  { id: "s3", name: "Rahul Nair", grade: "11-B", score: 93 },
  { id: "s4", name: "Ananya Gupta", grade: "11-B", score: 92 },
  { id: "s5", name: "Vikram Singh", grade: "10-A", score: 91 },
]

const pendingAssignments = [
  { id: "p1", title: "Algebra Homework", cls: "10-A", submissions: "24/28", due: "Today" },
  { id: "p2", title: "Lab Report - Optics", cls: "11-B", submissions: "21/29", due: "Tomorrow" },
  { id: "p3", title: "Essay: Industrial Rev.", cls: "10-A", submissions: "26/28", due: "Fri" },
]

export function TeacherDashboard() {
  return (
    <div className="space-y-6">
      <DashboardToolbar
        title="Teacher Dashboard"
        subtitle="Plan your classes, grading, and schedule"
        onSearch={(q) => {
          if (!q) return
          // minimal client-side filter hook point
          console.log("[v0] Teacher search query:", q)
        }}
      />

      <div className="flex flex-wrap gap-2">
        <Button
          variant="outline"
          size="sm"
          aria-label="Jump to Performance"
          onClick={() => document.querySelector("#performance")?.scrollIntoView({ behavior: "smooth", block: "start" })}
        >
          Performance
        </Button>
        <Button
          variant="outline"
          size="sm"
          aria-label="Jump to Top Students"
          onClick={() =>
            document.querySelector("#top-students")?.scrollIntoView({ behavior: "smooth", block: "start" })
          }
        >
          Top Students
        </Button>
        <Button
          variant="outline"
          size="sm"
          aria-label="Jump to Schedule"
          onClick={() => document.querySelector("#schedule")?.scrollIntoView({ behavior: "smooth", block: "start" })}
        >
          Schedule
        </Button>
        <Button
          variant="outline"
          size="sm"
          aria-label="Jump to Assignments"
          onClick={() => document.querySelector("#assignments")?.scrollIntoView({ behavior: "smooth", block: "start" })}
        >
          Assignments
        </Button>
        <Button
          variant="outline"
          size="sm"
          aria-label="Jump to Attendance"
          onClick={() => document.querySelector("#attendance")?.scrollIntoView({ behavior: "smooth", block: "start" })}
        >
          Attendance
        </Button>
        <Button
          variant="outline"
          size="sm"
          aria-label="Jump to AI Insights"
          onClick={() => document.querySelector("#insights")?.scrollIntoView({ behavior: "smooth", block: "start" })}
        >
          AI Insights
        </Button>
      </div>

      {/* Quick Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {teacherStats.map((s, i) => (
          <StatsCard
            key={i}
            title={s.title}
            value={s.value}
            change={s.change}
            icon={s.icon as LucideIcon}
            trend={s.trend}
          />
        ))}
      </div>

      {/* Main Grid */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <div id="performance" className="scroll-mt-24">
            <PerformanceChart
              data={performanceData}
              title="Class Performance Trends"
              description="Average class score vs target"
              valueLabel="Average Score"
            />
          </div>

          <Card id="top-students">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Award className="h-5 w-5 text-primary" />
                Top 5 Students of the Week
              </CardTitle>
              <CardDescription>Based on recent assessments</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {topStudents.map((st, idx) => (
                <div key={st.id} className="flex items-center justify-between p-2 rounded-md border">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full overflow-hidden bg-muted">
                      <Image
                        src={`/placeholder.svg?height=32&width=32&query=student avatar`}
                        alt={`${st.name} avatar`}
                        width={32}
                        height={32}
                      />
                    </div>
                    <div>
                      <div className="font-medium">{st.name}</div>
                      <div className="text-xs text-muted-foreground">Grade {st.grade}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-semibold">{st.score}%</div>
                    <Badge variant="outline" className="mt-1">
                      Rank {idx + 1}
                    </Badge>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          <QuickActions userRole={"teacher" as UserRole} />

          <ActivityFeed
            activities={activities}
            title="Recent Activities"
            description="Latest updates from your classes"
          />

          {/* Add id wrapper for today's schedule (CalendarWidget) */}
          <div id="schedule" className="scroll-mt-24">
            <CalendarWidget events={todayEvents} title="Today's Schedule" />
          </div>
        </div>
      </div>

      {/* Secondary Widgets */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {/* Add ids for the secondary widgets */}
        <Card id="assignments">
          <CardHeader>
            <CardTitle className="text-balance">Assignments Pending</CardTitle>
            <CardDescription>Submissions and due dates</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {pendingAssignments.map((a) => (
              <div key={a.id} className="flex items-center justify-between p-3 rounded-lg border">
                <div>
                  <div className="font-medium">{a.title}</div>
                  <div className="text-xs text-muted-foreground">Class {a.cls}</div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-muted-foreground">Submissions</div>
                  <div className="font-semibold">{a.submissions}</div>
                  <Badge variant="outline" className="mt-1">
                    {a.due}
                  </Badge>
                </div>
              </div>
            ))}
            <Button variant="outline" className="w-full bg-transparent">
              Review Submissions
            </Button>
          </CardContent>
        </Card>

        <Card id="attendance">
          <CardHeader>
            <CardTitle className="text-balance">Attendance Summary</CardTitle>
            <CardDescription>Today across your classes</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <div className="flex items-center justify-between text-sm">
                <span>Present</span>
                <span className="font-medium">171/180</span>
              </div>
              <Progress value={95} className="h-2" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 rounded-lg border text-center">
                <div className="text-2xl font-bold">9</div>
                <div className="text-xs text-muted-foreground">Absent</div>
              </div>
              <div className="p-3 rounded-lg border text-center">
                <div className="text-2xl font-bold">3</div>
                <div className="text-xs text-muted-foreground">Late</div>
              </div>
            </div>
            <Button variant="outline" className="w-full bg-transparent">
              Take Attendance Now
            </Button>
          </CardContent>
        </Card>

        <Card id="insights">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Brain className="h-5 w-5 text-primary" />
              AI Insights
            </CardTitle>
            <CardDescription>Suggested next steps</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="p-3 rounded-md border">
              <div className="text-sm font-medium">Follow-up: Low Attendance</div>
              <div className="text-xs text-muted-foreground">3 students below 80% this month</div>
            </div>
            <div className="p-3 rounded-md border">
              <div className="text-sm font-medium">Assignment Gap</div>
              <div className="text-xs text-muted-foreground">Grade 11-B has 8 late submissions</div>
            </div>
            <Button variant="default" className="w-full">
              Generate Class Report <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
