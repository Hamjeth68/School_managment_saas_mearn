"use client"

import { cn } from "@/lib/utils"

interface LayoutContainerProps {
  children: React.ReactNode
  className?: string
}

export function LayoutContainer({ children, className }: LayoutContainerProps) {
  return (
    <div className={cn("p-6 max-w-full", className)}>
      {children}
    </div>
  )
}
