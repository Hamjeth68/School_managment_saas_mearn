"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { LucideIcon, ChevronDown, ChevronRight } from "lucide-react"

interface SubItem {
  title: string
  href: string
  icon: LucideIcon
  roles: string[]
}

interface NavItemProps {
  href: string
  icon: LucideIcon
  title: string
  isCollapsed?: boolean
  className?: string
  subItems?: SubItem[]
}

export function NavItem({ href, icon: Icon, title, isCollapsed = false, className, subItems }: NavItemProps) {
  const pathname = usePathname()
  const [isExpanded, setIsExpanded] = useState(false)
  const isActive = pathname.startsWith(href)
  const hasSubItems = subItems && subItems.length > 0
  
  // Check if any sub-item is active
  const isSubItemActive = hasSubItems && subItems.some(item => pathname.startsWith(item.href))
  const shouldShowAsActive = isActive || isSubItemActive

  if (hasSubItems && !isCollapsed) {
    return (
      <div className="space-y-1">
        <Button
          variant={shouldShowAsActive ? "secondary" : "ghost"}
          className={cn(
            "w-full transition-all duration-200 hover:scale-105 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
            "justify-start px-3",
            shouldShowAsActive &&
              "bg-gradient-to-r from-amber-100 to-orange-100 text-amber-900 shadow-sm border border-amber-200",
            !shouldShowAsActive && "hover:bg-accent/50",
            className
          )}
          onClick={() => setIsExpanded(!isExpanded)}
        >
          <Icon
            className={cn(
              "h-5 w-5 transition-colors duration-200 mr-3",
              shouldShowAsActive
                ? "text-amber-700"
                : "text-muted-foreground group-hover:text-foreground"
            )}
          />
          <span className="font-medium flex-1 text-left" aria-label={`Navigate to ${title}`}>
            {title}
          </span>
          {isExpanded ? (
            <ChevronDown className="h-4 w-4 ml-2" />
          ) : (
            <ChevronRight className="h-4 w-4 ml-2" />
          )}
        </Button>
        
        {isExpanded && (
          <div className="ml-6 space-y-1">
            {subItems.map((subItem) => {
              const isSubActive = pathname.startsWith(subItem.href)
              return (
                <Button
                  key={subItem.href}
                  variant={isSubActive ? "secondary" : "ghost"}
                  className={cn(
                    "w-full transition-all duration-200 justify-start px-3 text-sm",
                    isSubActive &&
                      "bg-gradient-to-r from-blue-100 to-indigo-100 text-blue-900 shadow-sm border border-blue-200",
                    !isSubActive && "hover:bg-accent/50"
                  )}
                  asChild
                >
                  <Link href={subItem.href} className="group" tabIndex={0}>
                    <subItem.icon
                      className={cn(
                        "h-4 w-4 transition-colors duration-200 mr-3",
                        isSubActive
                          ? "text-blue-700"
                          : "text-muted-foreground group-hover:text-foreground"
                      )}
                    />
                    <span className="font-medium" aria-label={`Navigate to ${subItem.title}`}>
                      {subItem.title}
                    </span>
                  </Link>
                </Button>
              )
            })}
          </div>
        )}
      </div>
    )
  }

  // Regular nav item without submenus or collapsed state
  return (
    <Button
      variant={shouldShowAsActive ? "secondary" : "ghost"}
      className={cn(
        "w-full transition-all duration-200 hover:scale-105 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        isCollapsed ? "justify-center px-2" : "justify-start px-3",
        shouldShowAsActive &&
          "bg-gradient-to-r from-amber-100 to-orange-100 text-amber-900 shadow-sm border border-amber-200",
        !shouldShowAsActive && "hover:bg-accent/50",
        className
      )}
      asChild
    >
      <Link href={href} className="group" tabIndex={0}>
        <Icon
          className={cn(
            "h-5 w-5 transition-colors duration-200",
            shouldShowAsActive
              ? "text-amber-700"
              : "text-muted-foreground group-hover:text-foreground",
            isCollapsed ? "mr-0" : "mr-3"
          )}
        />
        {!isCollapsed && (
          <span className="font-medium" aria-label={`Navigate to ${title}`}>
            {title}
          </span>
        )}
      </Link>
    </Button>
  )
}
