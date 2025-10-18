"use client"

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'
import { useAuth } from '@/lib/backend-auth-context';
import {
  LayoutDashboard,
  Building2,
  Users,
  DollarSign,
  Shield,
  Settings,
  ChevronLeft,
  ChevronRight,
  LogOut,
  User,
  Bell,
  HelpCircle
} from 'lucide-react'

/**
 * Optimized Sidebar Navigation
 * Simplified navigation with only essential features
 */

interface NavItem {
  title: string
  href: string
  icon: React.ComponentType<{ className?: string }>
  badge?: string
  description: string
}

const navigationItems: NavItem[] = [
  {
    title: 'Dashboard',
    href: '/dashboard',
    icon: LayoutDashboard,
    description: 'Overview and key metrics'
  },
  {
    title: 'Schools',
    href: '/tenants',
    icon: Building2,
    description: 'Manage school tenants'
  },
  {
    title: 'Users',
    href: '/users',
    icon: Users,
    description: 'User management across schools'
  },
  {
    title: 'Billing',
    href: '/billing',
    icon: DollarSign,
    description: 'Revenue and subscriptions'
  },
  {
    title: 'Security',
    href: '/security',
    icon: Shield,
    description: 'Audit logs and access control'
  }
]

const bottomNavItems: NavItem[] = [
  {
    title: 'Settings',
    href: '/settings',
    icon: Settings,
    description: 'Platform configuration'
  },
  {
    title: 'Help',
    href: '/help',
    icon: HelpCircle,
    description: 'Documentation and support'
  }
]

interface OptimizedSidebarProps {
  className?: string
}

export function OptimizedSidebar({ className }: OptimizedSidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false)
  const pathname = usePathname()
  const { user, logout, impersonating, originalUser } = useAuth()

  const isActive = (href: string) => {
    if (href === '/dashboard') {
      return pathname === '/dashboard' || pathname === '/'
    }
    return pathname.startsWith(href)
  }

  const NavLink = ({ item }: { item: NavItem }) => {
    const active = isActive(item.href)
    
    return (
      <Link
        href={item.href}
        className={cn(
          "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-all hover:bg-muted",
          active ? "bg-primary/10 text-primary" : "text-muted-foreground hover:text-foreground",
          isCollapsed && "justify-center px-2"
        )}
        title={isCollapsed ? `${item.title} - ${item.description}` : undefined}
      >
        <item.icon className={cn("h-4 w-4 flex-shrink-0")} />
        {!isCollapsed && (
          <>
            <span className="flex-1">{item.title}</span>
            {item.badge && (
              <Badge variant="secondary" className="h-5 text-xs">
                {item.badge}
              </Badge>
            )}
          </>
        )}
      </Link>
    )
  }

  return (
    <div className={cn("flex h-full flex-col border-r bg-background", className)}>
      {/* Header */}
      <div className="flex h-14 items-center justify-between border-b px-4">
        {!isCollapsed && (
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Building2 className="h-4 w-4" />
            </div>
            <span className="font-semibold">TaksilaSys</span>
          </div>
        )}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="h-8 w-8 p-0"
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
        <div className={cn(
          "border-b bg-orange-50 p-3 text-sm",
          isCollapsed && "px-2"
        )}>
          {!isCollapsed ? (
            <div>
              <div className="font-medium text-orange-800">Impersonating User</div>
              <div className="text-orange-600">{user?.email}</div>
            </div>
          ) : (
            <div className="flex justify-center">
              <User className="h-4 w-4 text-orange-600" />
            </div>
          )}
        </div>
      )}

      {/* Navigation */}
      <ScrollArea className="flex-1 px-4 py-4">
        <div className="space-y-1">
          {navigationItems.map((item) => (
            <NavLink key={item.href} item={item} />
          ))}
        </div>

        <div className="mt-8 space-y-1">
          {bottomNavItems.map((item) => (
            <NavLink key={item.href} item={item} />
          ))}
        </div>
      </ScrollArea>

      {/* User Profile */}
      <div className="border-t p-4">
        {!isCollapsed ? (
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-muted">
                <User className="h-4 w-4" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="truncate text-sm font-medium">
                  {user?.firstName} {user?.lastName}
                </div>
                <div className="truncate text-xs text-muted-foreground">
                  {user?.role?.replace('_', ' ').toUpperCase()}
                </div>
              </div>
            </div>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={logout}
              className="w-full justify-start gap-2 text-muted-foreground"
            >
              <LogOut className="h-4 w-4" />
              Sign Out
            </Button>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-muted">
              <User className="h-4 w-4" />
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={logout}
              className="h-8 w-8 p-0"
              title="Sign Out"
            >
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}

/**
 * Optimized Header for the main content area
 * Simplified header with only essential elements
 */
interface OptimizedHeaderProps {
  className?: string
}

export function OptimizedHeader({ className }: OptimizedHeaderProps) {
  const { user, impersonating, stopImpersonation } = useAuth()

  return (
    <header className={cn("flex h-14 items-center justify-between border-b bg-background px-6", className)}>
      <div className="flex items-center gap-4">
        {/* Page title will be handled by individual pages */}
      </div>
      
      <div className="flex items-center gap-4">
        {/* Notifications */}
        <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
          <Bell className="h-4 w-4" />
        </Button>

        {/* Impersonation Controls */}
        {impersonating && (
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="bg-orange-50 text-orange-700">
              Impersonating
            </Badge>
            <Button
              variant="outline"
              size="sm"
              onClick={stopImpersonation}
              className="h-8 text-xs"
            >
              Stop
            </Button>
          </div>
        )}

        {/* User Menu */}
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-muted">
            <User className="h-4 w-4" />
          </div>
          <div className="text-sm">
            <div className="font-medium">
              {user?.firstName} {user?.lastName}
            </div>
            <div className="text-xs text-muted-foreground">
              {user?.role?.replace('_', ' ').toUpperCase()}
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}

/**
 * Optimized Layout Component
 * Clean layout with simplified navigation
 */
interface OptimizedLayoutProps {
  children: React.ReactNode
}

export function OptimizedLayout({ children }: OptimizedLayoutProps) {
  return (
    <div className="flex h-screen bg-background">
      <OptimizedSidebar className="w-64 flex-shrink-0" />
      <div className="flex flex-1 flex-col overflow-hidden">
        <OptimizedHeader />
        <main className="flex-1 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  )
}