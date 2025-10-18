"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Badge } from "@/components/ui/badge"
import { useAuth } from '@/lib/backend-auth-context';
import {
  LayoutDashboard,
  Building2,
  Users,
  DollarSign,
  Shield,
  Settings,
  BarChart3,
  Bell,
  Webhook,
  FileText,
  ChevronLeft,
  ChevronRight,
  LogOut,
  User
} from "lucide-react"

const navigation = [
  {
    name: "Dashboard",
    href: "/saas-dashboard",
    icon: LayoutDashboard,
    description: "Overview and analytics"
  },
  {
    name: "Schools",
    href: "/tenants",
    icon: Building2,
    description: "Manage school tenants"
  },
  {
    name: "Users",
    href: "/users",
    icon: Users,
    description: "User management"
  },
  {
    name: "Billing",
    href: "/billing",
    icon: DollarSign,
    description: "Revenue and subscriptions"
  },
  {
    name: "Analytics",
    href: "/analytics", 
    icon: BarChart3,
    description: "Advanced analytics"
  },
  {
    name: "Security",
    href: "/security",
    icon: Shield,
    description: "Security and compliance"
  },
  {
    name: "Alerts",
    href: "/alerts",
    icon: Bell,
    description: "System alerts"
  },
  {
    name: "Webhooks", 
    href: "/webhooks",
    icon: Webhook,
    description: "Webhook management"
  },
  {
    name: "Reports",
    href: "/reports",
    icon: FileText,
    description: "Generated reports"
  },
  {
    name: "Settings",
    href: "/settings",
    icon: Settings,
    description: "Platform settings"
  }
]

export function DashboardSidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false)
  const pathname = usePathname()
  const { user, logout, impersonating, stopImpersonation } = useAuth()

  const isActive = (href: string) => {
    if (href === "/saas-dashboard") {
      return pathname === "/saas-dashboard" || pathname === "/dashboard" || pathname === "/"
    }
    return pathname.startsWith(href)
  }

  return (
    <div className={cn(
      "flex flex-col border-r bg-muted/10 transition-all duration-300",
      isCollapsed ? "w-16" : "w-64"
    )}>
      {/* Header */}
      <div className="flex h-14 items-center border-b px-4">
        {!isCollapsed && (
          <div className="flex items-center space-x-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Building2 className="h-4 w-4" />
            </div>
            <span className="font-semibold">TaksilaSys Admin</span>
          </div>
        )}
        <Button
          variant="ghost"
          size="sm"
          className={cn("ml-auto h-8 w-8", isCollapsed && "ml-0")}
          onClick={() => setIsCollapsed(!isCollapsed)}
        >
          {isCollapsed ? (
            <ChevronRight className="h-4 w-4" />
          ) : (
            <ChevronLeft className="h-4 w-4" />
          )}
        </Button>
      </div>

      {/* Impersonation Banner */}
      {impersonating && (
        <div className="border-b bg-orange-50 p-3">
          {!isCollapsed ? (
            <div>
              <div className="text-sm font-medium text-orange-800">Impersonating</div>
              <div className="text-xs text-orange-600">{user?.email}</div>
              <Button
                size="sm"
                variant="outline"
                className="mt-2 h-6 text-xs"
                onClick={stopImpersonation}
              >
                Stop Impersonation
              </Button>
            </div>
          ) : (
            <div className="flex justify-center">
              <Badge variant="secondary" className="bg-orange-100 text-orange-800">
                <User className="h-3 w-3" />
              </Badge>
            </div>
          )}
        </div>
      )}

      {/* Navigation */}
      <ScrollArea className="flex-1 px-3 py-4">
        <nav className="space-y-1">
          {navigation.map((item) => {
            const active = isActive(item.href)
            
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "flex items-center space-x-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  active
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground",
                  isCollapsed && "justify-center px-2"
                )}
                title={isCollapsed ? `${item.name} - ${item.description}` : undefined}
              >
                <item.icon className={cn("h-4 w-4 flex-shrink-0")} />
                {!isCollapsed && <span>{item.name}</span>}
              </Link>
            )
          })}
        </nav>
      </ScrollArea>

      {/* User Profile */}
      <div className="border-t p-4">
        {!isCollapsed ? (
          <div className="space-y-3">
            <div className="flex items-center space-x-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-muted">
                <User className="h-4 w-4" />
              </div>
              <div className="flex-1 truncate">
                <p className="truncate text-sm font-medium">
                  {user?.firstName && user?.lastName 
                    ? `${user.firstName} ${user.lastName}`
                    : user?.email
                  }
                </p>
                <p className="truncate text-xs text-muted-foreground">
                  {user?.role?.replace('_', ' ').toUpperCase()}
                </p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              className="w-full justify-start"
              onClick={logout}
            >
              <LogOut className="mr-2 h-4 w-4" />
              Sign out
            </Button>
          </div>
        ) : (
          <div className="flex flex-col items-center space-y-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-muted">
              <User className="h-4 w-4" />
            </div>
            <Button
              variant="ghost"
              size="sm"
              className="h-8 w-8 p-0"
              onClick={logout}
              title="Sign out"
            >
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}