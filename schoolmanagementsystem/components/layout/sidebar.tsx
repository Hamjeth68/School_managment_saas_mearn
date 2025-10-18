"use client"
import { useEffect } from "react"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { useAuth } from "@/contexts/auth-context"
import { useSidebar } from "@/contexts/sidebar-context"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { NavItem } from "@/components/layout/NavItem"
import {
  GraduationCap,
  LayoutDashboard,
  Users,
  UserCheck,
  BookOpen,
  Calendar,
  MessageSquare,
  FileText,
  CreditCard,
  Settings,
  LogOut,
  School,
  ClipboardList,
  Bus,
  Building,
  BarChart3,
  Menu,
  ChevronLeft,
  Bell,
  Brain,
  TrendingUp,
  Database,
} from "lucide-react"

interface SidebarProps {
  className?: string
}

interface SubItem {
  title: string
  href: string
  icon: any
  roles: string[]
}

interface NavigationItem {
  title: string
  href: string
  icon: any
  roles: string[]
  subItems?: SubItem[]
}

const getNavigationItems = (userRole: string): NavigationItem[] => {
  const baseItems: NavigationItem[] = [
    {
      title: "Dashboard",
      href: "/dashboard",
      icon: LayoutDashboard,
      roles: ["admin", "teacher", "student", "parent"],
    },
    {
      title: "Notifications",
      href: "/notifications",
      icon: Bell,
      roles: ["admin", "teacher", "student", "parent"],
    },
  ]

  const adminItems: NavigationItem[] = [
    {
      title: "Students",
      href: "/students",
      icon: Users,
      roles: ["admin", "teacher"],
      subItems: [
        {
          title: "Student List",
          href: "/students",
          icon: Users,
          roles: ["admin", "teacher"],
        },
        {
          title: "Add New Student",
          href: "/students/new",
          icon: UserCheck,
          roles: ["admin", "teacher"],
        },
        {
          title: "Profiles",
          href: "/students/profiles",
          icon: ClipboardList,
          roles: ["admin", "teacher"],
        },
        {
          title: "Bulk Operations",
          href: "/students/bulk-operations",
          icon: ClipboardList,
          roles: ["admin", "teacher"],
        },
        {
          title: "Documents",
          href: "/students/documents",
          icon: FileText,
          roles: ["admin", "teacher"],
        },
        {
          title: "Student Dashboard",
          href: "/students/dashboard",
          icon: LayoutDashboard,
          roles: ["admin", "teacher"],
        },
        {
          title: "Advanced Analytics",
          href: "/students/analytics",
          icon: BarChart3,
          roles: ["admin", "teacher"],
        },
        {
          title: "Power BI Integration",
          href: "/students/powerbi",
          icon: Database,
          roles: ["admin", "teacher"],
        },
        {
          title: "AI Insights Engine",
          href: "/students/ai-insights",
          icon: Brain,
          roles: ["admin", "teacher"],
        },
      ],
    },
    {
      title: "Teachers",
      href: "/teachers",
      icon: UserCheck,
      roles: ["admin", "teacher"],
      subItems: [
        {
          title: "Teacher Directory",
          href: "/teachers",
          icon: UserCheck,
          roles: ["admin", "teacher"],
        },
        {
          title: "Teacher Analytics",
          href: "/teachers/analytics",
          icon: BarChart3,
          roles: ["admin"],
        },
        {
          title: "Performance Tracking",
          href: "/teachers/performance",
          icon: TrendingUp,
          roles: ["admin"],
        },
        {
          title: "Timetable Management",
          href: "/teachers/timetable",
          icon: Calendar,
          roles: ["admin", "teacher"],
        },
        {
          title: "Class Assignments",
          href: "/teachers/assignments",
          icon: BookOpen,
          roles: ["admin", "teacher"],
        },
        {
          title: "Teacher Attendance",
          href: "/teachers/attendance",
          icon: ClipboardList,
          roles: ["admin", "teacher"],
        },
      ],
    },
    {
      title: "Classes",
      href: "/classes",
      icon: School,
      roles: ["admin", "teacher"],
    },
    {
      title: "Attendance",
      href: "/attendance",
      icon: ClipboardList,
      roles: ["admin", "teacher", "student", "parent"],
    },
    {
      title: "Assignments",
      href: "/assignments",
      icon: BookOpen,
      roles: ["admin", "teacher", "student", "parent"],
    },
    {
      title: "Exams",
      href: "/exams",
      icon: FileText,
      roles: ["admin", "teacher", "student", "parent"],
    },
    {
      title: "Timetable",
      href: "/timetable",
      icon: Calendar,
      roles: ["admin", "teacher", "student", "parent"],
    },
    {
      title: "Messages",
      href: "/messages",
      icon: MessageSquare,
      roles: ["admin", "teacher", "student", "parent"],
    },
    {
      title: "Fees",
      href: "/fees",
      icon: CreditCard,
      roles: ["admin", "parent"],
    },
    {
      title: "Library",
      href: "/library",
      icon: BookOpen,
      roles: ["admin", "teacher", "student"],
    },
    {
      title: "Transport",
      href: "/transport",
      icon: Bus,
      roles: ["admin", "student", "parent"],
    },
    {
      title: "Hostel",
      href: "/hostel",
      icon: Building,
      roles: ["admin", "student", "parent"],
    },
    {
      title: "Reports",
      href: "/reports",
      icon: BarChart3,
      roles: ["admin", "teacher"],
      subItems: [
        {
          title: "Standard Reports",
          href: "/reports",
          icon: BarChart3,
          roles: ["admin", "teacher"],
        },
        {
          title: "Analytics Studio",
          href: "/reports/studio",
          icon: TrendingUp,
          roles: ["admin", "teacher"],
        },
      ],
    },
    {
      title: "Settings",
      href: "/settings",
      icon: Settings,
      roles: ["admin"],
    },
  ]

  const allItems = [...baseItems, ...adminItems]
  return allItems.filter((item) => item.roles.includes(userRole))
}

export function Sidebar({ className }: SidebarProps) {
  const pathname = usePathname()
  const { user, logout } = useAuth()
  const { isMobileOpen, setIsMobileOpen, isCollapsed, toggleCollapsed } = useSidebar()

  useEffect(() => {
    setIsMobileOpen(false)
  }, [pathname, setIsMobileOpen])

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (isMobileOpen && !(event.target as Element).closest("[data-sidebar]")) {
        setIsMobileOpen(false)
      }
    }

    if (isMobileOpen) {
      document.addEventListener("mousedown", handleClickOutside)
      return () => document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [isMobileOpen, setIsMobileOpen])

  if (!user) return null

  const navigationItems = getNavigationItems(user.role)

  return (
    <>
      {isMobileOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 md:hidden" onClick={() => setIsMobileOpen(false)} />
      )}

      <div
        data-sidebar
        className={cn(
          "pb-12 transition-all duration-300 ease-in-out border-r border-border bg-card/95 backdrop-blur-sm",
          "fixed md:relative inset-y-0 left-0 z-50",
          "md:translate-x-0",
          isMobileOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0",
          isCollapsed ? "w-16" : "w-64",
          className,
        )}
      >
        <div className="flex h-full flex-col">
          <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6">
            <div className={cn("flex items-center transition-opacity duration-200", isCollapsed && "opacity-0")}>
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-amber-500 to-orange-600 shadow-sm">
                <GraduationCap className="h-4 w-4 text-white" />
              </div>
              {!isCollapsed && (
                <div className="ml-3">
                  <h2 className="text-sm font-semibold">EduManage</h2>
                  <p className="text-xs text-muted-foreground capitalize">{user.role} Portal</p>
                </div>
              )}
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleCollapsed}
              className={cn("ml-auto h-8 w-8 p-0 hover:bg-accent", "hidden md:flex")}
            >
              {isCollapsed ? <Menu className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
            </Button>
          </div>

          <div className="flex-1 overflow-auto">
            <ScrollArea className="h-full px-3">
              <nav className="grid gap-1 py-2" role="navigation" aria-label="Main navigation">
                {navigationItems.map((item) => (
                  <NavItem
                    key={item.href}
                    href={item.href}
                    icon={item.icon}
                    title={item.title}
                    isCollapsed={isCollapsed}
                    subItems={item.subItems}
                  />
                ))}
              </nav>
            </ScrollArea>
          </div>

          <div className="mt-auto border-t bg-background p-4">
            <div className={cn("flex items-center gap-3 rounded-lg bg-muted p-3", isCollapsed && "justify-center")}>
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-amber-500 to-orange-600 text-xs font-medium text-white">
                {user.name?.charAt(0)?.toUpperCase() || user.email?.charAt(0)?.toUpperCase() || "U"}
              </div>
              {!isCollapsed && (
                <div className="flex-1 overflow-hidden">
                  <p className="truncate text-sm font-medium">{user.name || "Unknown User"}</p>
                  <p className="truncate text-xs text-muted-foreground">{user.email || "No email"}</p>
                </div>
              )}
            </div>
            <Button
              variant="ghost"
              size="sm"
              className={cn(
                "mt-2 w-full text-destructive hover:bg-destructive/10 hover:text-destructive",
                isCollapsed ? "justify-center px-2" : "justify-start",
              )}
              onClick={logout}
            >
              <LogOut className={cn("h-4 w-4", !isCollapsed && "mr-2")} />
              {!isCollapsed && "Sign Out"}
            </Button>
          </div>
        </div>
      </div>
    </>
  )
}
