"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useAuth } from '@/lib/backend-auth-context';
import { Bell, Search, User } from "lucide-react"

export function DashboardHeader() {
  const { user, impersonating, stopImpersonation } = useAuth()

  return (
    <header className="flex h-14 items-center justify-between border-b bg-background px-6">
      {/* Left side - can be used for breadcrumbs or page title */}
      <div className="flex items-center space-x-4">
        {/* This can be expanded with breadcrumbs later */}
      </div>

      {/* Right side - user info and actions */}
      <div className="flex items-center space-x-4">
        {/* Search - can be implemented later */}
        <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
          <Search className="h-4 w-4" />
        </Button>

        {/* Notifications - can be implemented later */}
        <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
          <Bell className="h-4 w-4" />
        </Button>

        {/* Impersonation indicator */}
        {impersonating && (
          <div className="flex items-center space-x-2">
            <Badge variant="outline" className="bg-orange-50 text-orange-700 border-orange-200">
              Impersonating
            </Badge>
            <Button
              variant="outline" 
              size="sm"
              onClick={stopImpersonation}
              className="h-7 text-xs"
            >
              Stop
            </Button>
          </div>
        )}

        {/* User info */}
        <div className="flex items-center space-x-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-muted">
            <User className="h-4 w-4" />
          </div>
          <div className="hidden sm:block">
            <p className="text-sm font-medium">
              {user?.firstName && user?.lastName 
                ? `${user.firstName} ${user.lastName}`
                : user?.email
              }
            </p>
            <p className="text-xs text-muted-foreground">
              {user?.role?.replace('_', ' ').toUpperCase()}
            </p>
          </div>
        </div>
      </div>
    </header>
  )
}