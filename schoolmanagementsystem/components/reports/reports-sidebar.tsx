"use client"

import type React from "react"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { useAuth } from "@/contexts/auth-context"
import { BarChart3, Users, GraduationCap, ClipboardList, CreditCard, FileSpreadsheet, Clock } from "lucide-react"
import { ScrollArea } from "@/components/ui/scroll-area"

type Role = "admin" | "teacher"

type ReportItem = {
  title: string
  href: string
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>
  roles: Role[]
}

const REPORT_ITEMS: ReportItem[] = [
  { title: "Student Reports", href: "/reports/students", icon: Users, roles: ["admin", "teacher"] },
  { title: "Academic Reports", href: "/reports/academic", icon: GraduationCap, roles: ["admin", "teacher"] },
  { title: "Attendance Reports", href: "/reports/attendance", icon: ClipboardList, roles: ["admin", "teacher"] },
  { title: "Financial Reports", href: "/reports/financial", icon: CreditCard, roles: ["admin"] },
  { title: "Custom Reports", href: "/reports/custom", icon: FileSpreadsheet, roles: ["admin"] },
  { title: "Scheduled Reports", href: "/reports/scheduled", icon: Clock, roles: ["admin"] },
]

export function ReportsSidebar() {
  const pathname = usePathname()
  const { user } = useAuth()
  const role = (user?.role || "teacher") as Role

  const items = REPORT_ITEMS.filter((i) => i.roles.includes(role))

  return (
    <aside
      className={cn("hidden md:flex md:flex-col md:w-64 md:flex-shrink-0", "border-r border-border bg-background")}
      aria-label="Reports & Analytics navigation"
    >
      <div className="p-4 border-b border-border">
        <div className="flex items-center gap-2">
          <BarChart3 className="h-5 w-5 text-foreground" />
          <h2 className="text-sm font-semibold text-foreground">Reports & Analytics</h2>
        </div>
      </div>

      <ScrollArea className="flex-1">
        <nav className="p-2">
          <ul className="space-y-1">
            {items.map((item) => {
              const Icon = item.icon
              const isActive = pathname === item.href
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={cn(
                      "flex items-center gap-2 rounded-md px-3 py-2 text-sm transition-colors",
                      "hover:bg-accent hover:text-accent-foreground",
                      isActive ? "bg-primary text-primary-foreground" : "text-foreground",
                    )}
                    aria-current={isActive ? "page" : undefined}
                  >
                    <Icon className="h-4 w-4" />
                    <span className="truncate">{item.title}</span>
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>
      </ScrollArea>
    </aside>
  )
}
