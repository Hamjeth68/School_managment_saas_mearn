"use client"
import { useAuth } from "@/contexts/auth-context"
import { StatsCard } from "@/components/dashboard/stats-card"
import { ActivityFeed } from "@/components/dashboard/activity-feed"
import { QuickActions } from "@/components/dashboard/quick-actions"
import { PerformanceChart } from "@/components/dashboard/performance-chart"
import { CalendarWidget } from "@/components/dashboard/calendar-widget"
import { Users, BookOpen, Calendar, Clock, Award, GraduationCap, DollarSign } from "lucide-react"
import { ChartsOverview } from "@/components/dashboard/charts-overview"
import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { Loader2 } from "lucide-react"

const getDashboardData = (role: string) => {
  const commonActivities = [
    {
      id: "1",
      type: "assignment" as const,
      title: "Math Assignment Due",
      description: "Algebra homework submission deadline approaching",
      time: "2 hours ago",
      priority: "high" as const,
    },
    {
      id: "2",
      type: "meeting" as const,
      title: "Parent-Teacher Conference",
      description: "Scheduled meeting with Mrs. Johnson",
      time: "1 day ago",
      priority: "medium" as const,
    },
    {
      id: "3",
      type: "exam" as const,
      title: "Science Test Results",
      description: "Biology test scores have been published",
      time: "3 days ago",
      priority: "low" as const,
    },
    {
      id: "4",
      type: "announcement" as const,
      title: "School Holiday Notice",
      description: "Upcoming holiday schedule announcement",
      time: "1 week ago",
    },
  ]

  const commonEvents = [
    {
      id: "1",
      title: "Mathematics Class",
      time: "9:00 AM - 10:00 AM",
      type: "class" as const,
    },
    {
      id: "2",
      title: "Science Lab",
      time: "10:30 AM - 12:00 PM",
      type: "class" as const,
    },
    {
      id: "3",
      title: "Parent Meeting",
      time: "2:00 PM - 3:00 PM",
      type: "meeting" as const,
    },
    {
      id: "4",
      title: "History Exam",
      time: "3:30 PM - 4:30 PM",
      type: "exam" as const,
    },
  ]

  const performanceData = [
    { month: "Jan", value: 85, target: 90 },
    { month: "Feb", value: 88, target: 90 },
    { month: "Mar", value: 92, target: 90 },
    { month: "Apr", value: 89, target: 90 },
    { month: "May", value: 94, target: 90 },
    { month: "Jun", value: 91, target: 90 },
  ]

  switch (role) {
    case "admin":
      return {
        stats: [
          { title: "Total Students", value: "1,234", change: "+12%", icon: Users, trend: "up" as const },
          { title: "Total Teachers", value: "89", change: "+3%", icon: GraduationCap, trend: "up" as const },
          { title: "Active Classes", value: "45", change: "0%", icon: BookOpen, trend: "neutral" as const },
          { title: "Monthly Revenue", value: "$45,678", change: "+8%", icon: DollarSign, trend: "up" as const },
        ],
        activities: commonActivities,
        events: commonEvents,
        performanceData,
        performanceTitle: "School Performance Overview",
        performanceDescription: "Overall academic and operational metrics",
      }
    case "teacher":
      return {
        stats: [
          { title: "My Classes", value: "6", change: "0%", icon: BookOpen, trend: "neutral" as const },
          { title: "Total Students", value: "180", change: "+5%", icon: Users, trend: "up" as const },
          { title: "Pending Assignments", value: "12", change: "-2", icon: Clock, trend: "down" as const },
          { title: "Average Grade", value: "B+", change: "+0.2", icon: Award, trend: "up" as const },
        ],
        activities: commonActivities,
        events: commonEvents,
        performanceData,
        performanceTitle: "Class Performance Trends",
        performanceDescription: "Student performance across your classes",
      }
    case "student":
      return {
        stats: [
          { title: "Current GPA", value: "3.7", change: "+0.2", icon: Award, trend: "up" as const },
          { title: "Attendance", value: "94%", change: "+1%", icon: Calendar, trend: "up" as const },
          { title: "Assignments Due", value: "3", change: "-1", icon: Clock, trend: "down" as const },
          { title: "Upcoming Exams", value: "2", change: "0", icon: BookOpen, trend: "neutral" as const },
        ],
        activities: commonActivities,
        events: commonEvents,
        performanceData,
        performanceTitle: "Academic Performance",
        performanceDescription: "Your grades and progress over time",
      }
    case "parent":
      return {
        stats: [
          { title: "Children", value: "2", change: "0", icon: Users, trend: "neutral" as const },
          { title: "Average Grade", value: "A-", change: "+0.1", icon: Award, trend: "up" as const },
          { title: "Attendance Rate", value: "96%", change: "+2%", icon: Calendar, trend: "up" as const },
          { title: "Pending Fees", value: "$450", change: "0%", icon: DollarSign, trend: "neutral" as const },
        ],
        activities: commonActivities,
        events: commonEvents,
        performanceData,
        performanceTitle: "Children's Performance",
        performanceDescription: "Academic progress of your children",
      }
    default:
      return {
        stats: [],
        activities: commonActivities,
        events: commonEvents,
        performanceData,
        performanceTitle: "Performance Overview",
        performanceDescription: "General performance metrics",
      }
  }
}

export default function DashboardPage() {
  const { user } = useAuth()
  const router = useRouter()

  const role = user?.role ?? "guest"
  const dashboardData = getDashboardData(role)

  useEffect(() => {
    if (!user?.role) return
    if (user.role === "teacher") router.replace("/teacher")
    else if (user.role === "student") router.replace("/student")
    else if (user.role === "admin") router.replace("/admin")
  }, [router, user])

  if (!user) return null

  if (user.role === "teacher" || user.role === "student" || user.role === "admin") {
    return (
      <div className="flex items-center justify-center h-[50vh]">
        <span className="flex items-center gap-2 text-muted-foreground">
          <Loader2 className="h-4 w-4 animate-spin" />
          Redirecting to your dashboard...
        </span>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-serif font-bold text-foreground">
          Welcome back, {user.name?.split(" ")[0] || user.email?.split("@")[0] || "User"}!
        </h1>
        <p className="text-muted-foreground">Here's what's happening in your {user.role || "user"} portal today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {dashboardData.stats.map((stat, index) => (
          <StatsCard
            key={index}
            title={stat.title}
            value={stat.value}
            change={stat.change}
            icon={stat.icon}
            trend={stat.trend}
          />
        ))}
      </div>

      {/* Main Dashboard Grid */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Performance Chart - Takes 2 columns */}
        <div className="lg:col-span-2">
          <PerformanceChart
            data={dashboardData.performanceData}
            title={dashboardData.performanceTitle}
            description={dashboardData.performanceDescription}
            valueLabel="Performance Score"
          />
        </div>

        {/* Quick Actions */}
        <div>
          <QuickActions userRole={user.role} />
        </div>
      </div>

      {/* Secondary Grid */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Activity Feed */}
        <ActivityFeed
          activities={dashboardData.activities}
          title="Recent Activities"
          description="Latest updates and notifications"
        />

        {/* Calendar Widget */}
        <CalendarWidget events={dashboardData.events} title="Today's Schedule" />
      </div>

      <ChartsOverview />
    </div>
  )
}
