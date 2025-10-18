"use client"

import type React from "react"
import { AdvancedSidebar } from "@/components/layout/advanced-sidebar"
import { Topbar } from "@/components/layout/Topbar"
import { Sidebar, SidebarInset, SidebarRail, SidebarProvider } from "@/components/ui/sidebar"

interface AdminLayoutProps {
  children: React.ReactNode
  className?: string
}

export function AdminLayout({ children, className }: AdminLayoutProps) {
  return (
    <SidebarProvider>
      <div className="flex h-screen w-full bg-app-surface">
        <Sidebar collapsible="offcanvas" variant="inset" className="border-r border-border">
          <AdvancedSidebar />
          <SidebarRail />
        </Sidebar>

        <SidebarInset className="flex flex-1 flex-col">
          <Topbar className="sticky top-0 z-30" />
          <main className="flex-1 overflow-y-auto p-4 md:p-6">
            <div className={className}>{children}</div>
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}
