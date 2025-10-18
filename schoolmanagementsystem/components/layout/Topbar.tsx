"use client";
import { useState, useEffect } from "react";
import { useAuthStore } from "@/lib/store/auth-store";
import { useSidebar } from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { Bell, Search, Menu } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { NotificationCenter } from "@/components/notifications/notification-center";
import { cn } from "@/lib/utils";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { ThemeToggle } from "@/components/theme-toggle";

interface TopbarProps {
  className?: string;
}

export function Topbar({ className }: TopbarProps) {
  const { user } = useAuthStore();
  const { setOpenMobile } = useSidebar();
  const [notificationOpen, setNotificationOpen] = useState(false);
  const [notificationCount, setNotificationCount] = useState(3);

  // Mock real-time notification updates
  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate receiving new notifications occasionally
      if (Math.random() < 0.05) {
        // 5% chance every 10 seconds
        setNotificationCount((prev) => prev + 1);
      }
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  return (
    <header
      className={cn(
        "border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60",
        className
      )}
    >
      <div className="flex h-16 items-center px-4 md:px-6">
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden mr-2"
          onClick={() => setOpenMobile(true)}
          aria-label="Toggle mobile menu"
        >
          <Menu className="h-5 w-5" />
        </Button>

        <div className="hidden md:flex items-center mr-2">
          <SidebarTrigger aria-label="Toggle sidebar" />
        </div>

        <div className="flex-1">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search students, classes, assignments..."
              className="pl-10 bg-background"
              aria-label="Global search"
            />
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <ThemeToggle />
          <Popover open={notificationOpen} onOpenChange={setNotificationOpen}>
            <PopoverTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="relative"
                aria-label={`Notifications ${
                  notificationCount > 0 ? `(${notificationCount} unread)` : ""
                }`}
              >
                <Bell className="h-5 w-5" />
                {notificationCount > 0 && (
                  <span className="absolute -top-1 -right-1 h-3 w-3 bg-destructive rounded-full text-xs flex items-center justify-center text-destructive-foreground">
                    {notificationCount > 9 ? "9+" : notificationCount}
                  </span>
                )}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-96 p-0" align="end">
              <NotificationCenter />
            </PopoverContent>
          </Popover>
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <span className="text-sm font-medium text-primary-foreground">
                {user?.name?.charAt(0)?.toUpperCase() ||
                  user?.email?.charAt(0)?.toUpperCase() ||
                  "U"}
              </span>
            </div>
            <div className="hidden md:block">
              <p className="text-sm font-medium text-foreground">
                {user?.name || "Unknown User"}
              </p>
              <p className="text-xs text-muted-foreground capitalize">
                {user?.role || "user"}
              </p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
