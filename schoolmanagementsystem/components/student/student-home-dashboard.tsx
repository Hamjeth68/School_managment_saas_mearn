"use client"

import { useMemo } from "react"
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
import { Award, Calendar, BookOpen, Clock, FileText, MessageSquare } from "lucide-react"
import { DashboardToolbar } from "@/components/dashboard/dashboard-toolbar"

const studentStats = [
  { title: "Current GPA", value: "3.7", change: "+0.2", icon: Award, trend: "up" as const },
  { title: "Attendance", value: "94%", change: "+1%", icon: Calendar, trend: "up" as const },
  { title: "Assignments Due", value: "3", change: "-1", icon: Clock, trend: "down" as const },
  { title: "Upcoming Exams", value: "2", change: "0", icon: BookOpen, trend: "neutral" as const },
]

const performanceData = [
  { month: "Jan", value: 84, target: 85 },
  { month: "Feb", value: 86, target: 86 },
  { month: "Mar", value: 88, target: 87 },
  { month: "Apr", value: 90, target: 88 },
  { month: "May", value: 89, target: 89 },
  { month: "Jun", value: 91, target: 90 },
]

const upcomingAssignments = [
  { id: "u1", title: "Algebra Homework", subject: "Mathematics", due: new Date(Date.now() + 1000 * 60 * 60 * 20) }, // ~20h
  { id: "u2", title: "Lab Report: Optics", subject: "Physics", due: new Date(Date.now() + 1000 * 60 * 60 * 48) }, // ~2d
  { id: "u3", title: "Essay: WWI Causes", subject: "History", due: new Date(Date.now() + 1000 * 60 * 60 * 80) }, // ~3.3d
]

const notifications = [
  {
    id: "n1",
    type: "assignment" as const,
    title: "New Assignment Posted",
    description: "Science: Lab Report",
    time: "10m ago",
    priority: "medium" as const,
  },
  {
    id: "n2",
    type: "grade" as const,
    title: "Grade Published",
    description: "Algebra Quiz • A-",
    time: "1h ago",
    priority: "low" as const,
  },
  {
    id: "n3",
    type: "announcement" as const,
    title: "Sports Day Signup",
    description: "Register by Friday",
    time: "Yesterday",
  },
]

const todayEvents = [
  { id: "se1", title: "Mathematics", time: "9:00 AM - 10:00 AM", type: "class" as const },
  { id: "se2", title: "English", time: "10:30 AM - 11:30 AM", type: "class" as const },
  { id: "se3", title: "Study Group", time: "3:00 PM - 4:00 PM", type: "event" as const },
]

function formatCountdown(due: Date) {
  const diff = due.getTime() - Date.now()
  if (diff <= 0) return "Due now"
  const hours = Math.floor(diff / (1000 * 60 * 60))
  if (hours < 24) return `${hours}h left`
  const days = Math.floor(hours / 24)
  const remH = hours % 24
  return `${days}d ${remH}h left`
}

export function StudentHomeDashboard() {
  const sortedAssignments = useMemo(
    () => [...upcomingAssignments].sort((a, b) => a.due.getTime() - b.due.getTime()),
    [],
  )

  return (
    <div className="space-y-6">
      <DashboardToolbar
        title="Student Dashboard"
        subtitle="Your classes, assignments, and progress at a glance"
        onSearch={(q) => {
          if (!q) return
          console.log("[v0] Student search query:", q)
        }}
      />

      <div className="flex flex-wrap gap-2">
        <Button
          variant="outline"
          size="sm"
          aria-label="Jump to Snapshot"
          onClick={() => document.querySelector("#snapshot")?.scrollIntoView({ behavior: "smooth", block: "start" })}
        >
          Snapshot
        </Button>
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
          aria-label="Jump to Assignments"
          onClick={() => document.querySelector("#assignments")?.scrollIntoView({ behavior: "smooth", block: "start" })}
        >
          Assignments
        </Button>
        <Button
          variant="outline"
          size="sm"
          aria-label="Jump to Notifications"
          onClick={() =>
            document.querySelector("#notifications")?.scrollIntoView({ behavior: "smooth", block: "start" })
          }
        >
          Notifications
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
          aria-label="Jump to Recommendations"
          onClick={() =>
            document.querySelector("#recommendations")?.scrollIntoView({ behavior: "smooth", block: "start" })
          }
        >
          Recommendations
        </Button>
      </div>

      <div id="snapshot" className="scroll-mt-24">
        {/* Profile Snapshot + Quick Progress */}
        <div className="grid gap-6 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Welcome back</CardTitle>
              <CardDescription>Your academic snapshot</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <div className="p-4 rounded-lg border">
                <div className="text-xs text-muted-foreground">Overall GPA</div>
                <div className="text-2xl font-bold mt-1">3.7</div>
                <Progress value={74} className="h-2 mt-2" />
              </div>
              <div className="p-4 rounded-lg border">
                <div className="text-xs text-muted-foreground">Attendance</div>
                <div className="text-2xl font-bold mt-1">94%</div>
                <Progress value={94} className="h-2 mt-2" />
              </div>
              <div className="p-4 rounded-lg border">
                <div className="text-xs text-muted-foreground">Credits Completed</div>
                <div className="text-2xl font-bold mt-1">18/24</div>
                <Progress value={75} className="h-2 mt-2" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
              <CardDescription>Common tasks</CardDescription>
            </CardHeader>
            <CardContent>
              <QuickActions userRole={"student" as UserRole} />
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {studentStats.map((s, i) => (
          <StatsCard key={i} title={s.title} value={s.value} change={s.change} icon={s.icon} trend={s.trend} />
        ))}
      </div>

      {/* Main Grid */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          {/* Wrap performance chart with anchor */}
          <div id="performance" className="scroll-mt-24">
            <PerformanceChart
              data={performanceData}
              title="My Performance"
              description="Weekly average vs target"
              valueLabel="Score"
            />
          </div>

          {/* Add id to Upcoming Assignments card */}
          <Card id="assignments">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-primary" />
                Upcoming Assignments
              </CardTitle>
              <CardDescription>Submit on time to stay ahead</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {sortedAssignments.map((a) => (
                <div key={a.id} className="flex items-center justify-between p-3 rounded-lg border">
                  <div>
                    <div className="font-medium">{a.title}</div>
                    <div className="text-xs text-muted-foreground">{a.subject}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-muted-foreground">Due</div>
                    <div className="font-semibold">
                      {a.due.toLocaleString([], { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" })}
                    </div>
                    <Badge variant="outline" className="mt-1">
                      {formatCountdown(a.due)}
                    </Badge>
                  </div>
                </div>
              ))}
              <Button variant="outline" className="w-full bg-transparent">
                Go to Assignments
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          {/* Add ids for notifications and schedule blocks */}
          <div id="notifications" className="scroll-mt-24">
            <ActivityFeed activities={notifications} title="Notifications" description="Recent updates for you" />
          </div>
          <div id="schedule" className="scroll-mt-24">
            <CalendarWidget events={todayEvents} title="Today's Schedule" />
          </div>
        </div>
      </div>

      {/* Personalized Recommendations */}
      {/* Add id to recommendations section */}
      <Card id="recommendations">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MessageSquare className="h-5 w-5 text-primary" />
            Personalized Recommendations
          </CardTitle>
          <CardDescription>Based on your recent activity</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-3 md:grid-cols-3">
          <div className="p-3 rounded-lg border">
            <div className="text-sm font-medium">Revise: Algebra - Quadratics</div>
            <div className="text-xs text-muted-foreground">You missed 2 questions in last quiz</div>
          </div>
          <div className="p-3 rounded-lg border">
            <div className="text-sm font-medium">Practice: Physics Numerical</div>
            <div className="text-xs text-muted-foreground">Focus on kinematics problems</div>
          </div>
          <div className="p-3 rounded-lg border">
            <div className="text-sm font-medium">Join: Study Group</div>
            <div className="text-xs text-muted-foreground">Peers meet today at 3:00 PM</div>
          </div>
        </CardContent>
      </Card>

      {/* Reports */}
      <Card>
        <CardHeader>
          <CardTitle>Reports</CardTitle>
          <CardDescription>Download your performance report</CardDescription>
        </CardHeader>
        <CardContent>
          <Button asChild>
            <a href="/progress-reports">Open Progress Reports</a>
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
