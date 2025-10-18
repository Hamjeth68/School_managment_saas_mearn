import type React from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Plus, FileText, Users, Calendar, MessageSquare, BarChart3 } from "lucide-react"
import Link from "next/link"
import type { UserRole } from "@/types/auth"

interface QuickAction {
  title: string
  description: string
  href: string
  icon: React.ComponentType<{ className?: string }>
  variant?: "default" | "secondary" | "outline"
}

interface QuickActionsProps {
  userRole: UserRole
}

const getQuickActions = (role: UserRole): QuickAction[] => {
  switch (role) {
    case "admin":
      return [
        {
          title: "Add Student",
          description: "Enroll new student",
          href: "/students/new",
          icon: Users,
          variant: "default",
        },
        {
          title: "Create Class",
          description: "Set up new class",
          href: "/classes/new",
          icon: Plus,
        },
        {
          title: "Generate Report",
          description: "Create analytics report",
          href: "/reports/new",
          icon: BarChart3,
        },
        {
          title: "Schedule Meeting",
          description: "Plan parent meeting",
          href: "/meetings/new",
          icon: Calendar,
        },
      ]
    case "teacher":
      return [
        {
          title: "Create Assignment",
          description: "Add new assignment",
          href: "/assignments/new",
          icon: FileText,
          variant: "default",
        },
        {
          title: "Take Attendance",
          description: "Mark today's attendance",
          href: "/attendance/new",
          icon: Users,
        },
        {
          title: "Grade Papers",
          description: "Review submissions",
          href: "/assignments/grade",
          icon: BarChart3,
        },
        {
          title: "Send Message",
          description: "Contact parents",
          href: "/messages/new",
          icon: MessageSquare,
        },
      ]
    case "student":
      return [
        {
          title: "Submit Assignment",
          description: "Upload your work",
          href: "/assignments/submit",
          icon: FileText,
          variant: "default",
        },
        {
          title: "View Grades",
          description: "Check your progress",
          href: "/grades",
          icon: BarChart3,
        },
        {
          title: "Join Study Group",
          description: "Collaborate with peers",
          href: "/study-groups",
          icon: Users,
        },
        {
          title: "Message Teacher",
          description: "Ask questions",
          href: "/messages/new",
          icon: MessageSquare,
        },
      ]
    case "parent":
      return [
        {
          title: "View Progress",
          description: "Check child's grades",
          href: "/children/progress",
          icon: BarChart3,
          variant: "default",
        },
        {
          title: "Pay Fees",
          description: "Make payment",
          href: "/fees/pay",
          icon: Plus,
        },
        {
          title: "Schedule Meeting",
          description: "Meet with teacher",
          href: "/meetings/new",
          icon: Calendar,
        },
        {
          title: "Contact School",
          description: "Send message",
          href: "/messages/new",
          icon: MessageSquare,
        },
      ]
    default:
      return []
  }
}

export function QuickActions({ userRole }: QuickActionsProps) {
  const actions = getQuickActions(userRole)

  return (
    <Card>
      <CardHeader>
        <CardTitle>Quick Actions</CardTitle>
        <CardDescription>Common tasks and shortcuts</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-3">
          {actions.map((action, index) => (
            <Button
              key={index}
              variant={action.variant || "outline"}
              className="h-auto p-4 flex flex-col items-center space-y-2"
              asChild
            >
              <Link href={action.href}>
                <action.icon className="h-5 w-5" />
                <div className="text-center">
                  <div className="text-sm font-medium">{action.title}</div>
                  <div className="text-xs text-muted-foreground">{action.description}</div>
                </div>
              </Link>
            </Button>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
