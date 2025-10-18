"use client"

import { useState, useEffect } from "react"
import { AdminLayout } from "@/components/layouts/AdminLayout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Checkbox } from "@/components/ui/checkbox"
import { Bell, Check, X, Settings, DollarSign, BookOpen, Users, RefreshCw } from "lucide-react"
import Link from "next/link"
import { useAuth } from "@/contexts/auth-context"

interface Notification {
  id: string
  title: string
  message: string
  type: "system" | "finance" | "attendance" | "assignments" | "general"
  priority: "low" | "normal" | "high" | "urgent"
  timestamp: Date
  read: boolean
  actionRequired?: boolean
  actionUrl?: string
  category: string
  roleScope: string[]
}

const mockNotifications: Notification[] = [
  {
    id: "1",
    title: "Assignment Submission Reminder",
    message: "Mathematics homework is due tomorrow for Grade 10-A",
    type: "assignments",
    priority: "high",
    timestamp: new Date(Date.now() - 5 * 60 * 1000),
    read: false,
    actionRequired: true,
    actionUrl: "/assignments",
    category: "Academic",
    roleScope: ["student", "teacher"],
  },
  {
    id: "2",
    title: "Fee Payment Overdue",
    message: "Transport fee payment is overdue by 5 days. Please pay ₹2,500 by March 15th",
    type: "finance",
    priority: "urgent",
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
    read: false,
    actionRequired: true,
    actionUrl: "/fees",
    category: "Financial",
    roleScope: ["parent", "admin"],
  },
  {
    id: "3",
    title: "Attendance Alert",
    message: "Your child was marked absent today in Period 3 - Physics",
    type: "attendance",
    priority: "normal",
    timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000),
    read: true,
    category: "Academic",
    roleScope: ["parent", "student"],
  },
  {
    id: "4",
    title: "System Maintenance Scheduled",
    message: "System will be under maintenance tonight from 11 PM to 2 AM",
    type: "system",
    priority: "normal",
    timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000),
    read: true,
    category: "Technical",
    roleScope: ["admin", "teacher", "student", "parent"],
  },
  {
    id: "5",
    title: "New Exam Schedule Published",
    message: "Mid-term examination schedule for Grade 9 has been published",
    type: "assignments",
    priority: "high",
    timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    read: false,
    actionUrl: "/exams",
    category: "Academic",
    roleScope: ["student", "parent", "teacher"],
  },
]

export default function NotificationsPage() {
  const { user } = useAuth()
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications)
  const [selectedNotifications, setSelectedNotifications] = useState<string[]>([])
  const [activeTab, setActiveTab] = useState("all")
  const [isRefreshing, setIsRefreshing] = useState(false)

  // Filter notifications based on user role
  const roleFilteredNotifications = notifications.filter((notification) =>
    notification.roleScope.includes(user?.role || "student"),
  )

  const getFilteredNotifications = () => {
    if (activeTab === "all") return roleFilteredNotifications
    return roleFilteredNotifications.filter((n) => n.type === activeTab)
  }

  const getTabCount = (type: string) => {
    if (type === "all") return roleFilteredNotifications.filter((n) => !n.read).length
    return roleFilteredNotifications.filter((n) => n.type === type && !n.read).length
  }

  const markAsRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)))
  }

  const markAllAsRead = () => {
    const filtered = getFilteredNotifications()
    const idsToMark = filtered.map((n) => n.id)
    setNotifications((prev) => prev.map((n) => (idsToMark.includes(n.id) ? { ...n, read: true } : n)))
  }

  const markSelectedAsRead = () => {
    setNotifications((prev) => prev.map((n) => (selectedNotifications.includes(n.id) ? { ...n, read: true } : n)))
    setSelectedNotifications([])
  }

  const deleteSelected = () => {
    setNotifications((prev) => prev.filter((n) => !selectedNotifications.includes(n.id)))
    setSelectedNotifications([])
  }

  const toggleSelectNotification = (id: string) => {
    setSelectedNotifications((prev) => (prev.includes(id) ? prev.filter((nId) => nId !== id) : [...prev, id]))
  }

  const selectAllVisible = () => {
    const visibleIds = getFilteredNotifications().map((n) => n.id)
    setSelectedNotifications(visibleIds)
  }

  const mockRefresh = () => {
    setIsRefreshing(true)
    setTimeout(() => {
      setIsRefreshing(false)
      // Mock adding a new notification
      const newNotification: Notification = {
        id: Date.now().toString(),
        title: "New Message Received",
        message: "You have a new message from your class teacher",
        type: "general",
        priority: "normal",
        timestamp: new Date(),
        read: false,
        category: "Communication",
        roleScope: ["student", "parent"],
      }
      setNotifications((prev) => [newNotification, ...prev])
    }, 1000)
  }

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "system":
        return <Settings className="h-4 w-4 text-blue-600" />
      case "finance":
        return <DollarSign className="h-4 w-4 text-green-600" />
      case "attendance":
        return <Users className="h-4 w-4 text-orange-600" />
      case "assignments":
        return <BookOpen className="h-4 w-4 text-purple-600" />
      default:
        return <Bell className="h-4 w-4 text-gray-600" />
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "urgent":
        return "border-l-red-500 bg-red-50"
      case "high":
        return "border-l-orange-500 bg-orange-50"
      case "normal":
        return "border-l-blue-500 bg-blue-50"
      case "low":
        return "border-l-gray-500 bg-gray-50"
      default:
        return "border-l-gray-500 bg-gray-50"
    }
  }

  const formatTimestamp = (timestamp: Date) => {
    const now = new Date()
    const diff = now.getTime() - timestamp.getTime()
    const minutes = Math.floor(diff / (1000 * 60))
    const hours = Math.floor(diff / (1000 * 60 * 60))
    const days = Math.floor(diff / (1000 * 60 * 60 * 24))

    if (minutes < 60) return `${minutes}m ago`
    if (hours < 24) return `${hours}h ago`
    return `${days}d ago`
  }

  // Mock real-time polling
  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate receiving new notifications occasionally
      if (Math.random() < 0.1) {
        // 10% chance every 30 seconds
        mockRefresh()
      }
    }, 30000)

    return () => clearInterval(interval)
  }, [])

  const filteredNotifications = getFilteredNotifications()
  const unreadCount = filteredNotifications.filter((n) => !n.read).length

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-serif font-bold text-foreground">Notifications</h1>
            <p className="text-muted-foreground">Stay updated with important alerts and messages</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={mockRefresh} disabled={isRefreshing}>
              <RefreshCw className={`h-4 w-4 mr-2 ${isRefreshing ? "animate-spin" : ""}`} />
              Refresh
            </Button>
            <Button asChild variant="outline" size="sm">
              <Link href="/notifications/settings">
                <Settings className="h-4 w-4 mr-2" />
                Settings
              </Link>
            </Button>
          </div>
        </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="all" className="flex items-center gap-2">
            <Bell className="h-4 w-4" />
            All
            {getTabCount("all") > 0 && (
              <Badge variant="destructive" className="text-xs">
                {getTabCount("all")}
              </Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="system" className="flex items-center gap-2">
            <Settings className="h-4 w-4" />
            System
            {getTabCount("system") > 0 && (
              <Badge variant="destructive" className="text-xs">
                {getTabCount("system")}
              </Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="finance" className="flex items-center gap-2">
            <DollarSign className="h-4 w-4" />
            Finance
            {getTabCount("finance") > 0 && (
              <Badge variant="destructive" className="text-xs">
                {getTabCount("finance")}
              </Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="attendance" className="flex items-center gap-2">
            <Users className="h-4 w-4" />
            Attendance
            {getTabCount("attendance") > 0 && (
              <Badge variant="destructive" className="text-xs">
                {getTabCount("attendance")}
              </Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="assignments" className="flex items-center gap-2">
            <BookOpen className="h-4 w-4" />
            Assignments
            {getTabCount("assignments") > 0 && (
              <Badge variant="destructive" className="text-xs">
                {getTabCount("assignments")}
              </Badge>
            )}
          </TabsTrigger>
        </TabsList>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                Notifications
                {unreadCount > 0 && (
                  <Badge variant="destructive" className="text-xs">
                    {unreadCount} unread
                  </Badge>
                )}
              </CardTitle>
              <div className="flex items-center gap-2">
                {selectedNotifications.length > 0 && (
                  <>
                    <Button variant="outline" size="sm" onClick={markSelectedAsRead}>
                      <Check className="h-4 w-4 mr-2" />
                      Mark Read ({selectedNotifications.length})
                    </Button>
                    <Button variant="outline" size="sm" onClick={deleteSelected}>
                      <X className="h-4 w-4 mr-2" />
                      Delete ({selectedNotifications.length})
                    </Button>
                  </>
                )}
                <Button variant="outline" size="sm" onClick={selectAllVisible}>
                  Select All
                </Button>
                {unreadCount > 0 && (
                  <Button variant="outline" size="sm" onClick={markAllAsRead}>
                    Mark All Read
                  </Button>
                )}
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <ScrollArea className="h-[600px]">
              {filteredNotifications.length === 0 ? (
                <div className="p-8 text-center text-muted-foreground">
                  <Bell className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p className="text-lg font-medium">No notifications</p>
                  <p className="text-sm">You're all caught up!</p>
                </div>
              ) : (
                <div className="space-y-1">
                  {filteredNotifications.map((notification) => (
                    <div
                      key={notification.id}
                      className={`p-4 border-l-4 ${getPriorityColor(notification.priority)} ${
                        !notification.read ? "bg-muted/30" : ""
                      } hover:bg-muted/50 transition-colors`}
                    >
                      <div className="flex items-start gap-3">
                        <Checkbox
                          checked={selectedNotifications.includes(notification.id)}
                          onCheckedChange={() => toggleSelectNotification(notification.id)}
                          className="mt-1"
                        />
                        {getNotificationIcon(notification.type)}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="text-sm font-medium truncate">{notification.title}</h4>
                            {!notification.read && <div className="w-2 h-2 bg-blue-600 rounded-full" />}
                            {notification.actionRequired && (
                              <Badge variant="outline" className="text-xs">
                                Action Required
                              </Badge>
                            )}
                            <Badge variant="secondary" className="text-xs">
                              {notification.category}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground mb-2">{notification.message}</p>
                          <div className="flex items-center justify-between">
                            <p className="text-xs text-muted-foreground">{formatTimestamp(notification.timestamp)}</p>
                            <div className="flex gap-1">
                              {notification.actionUrl && (
                                <Button asChild variant="ghost" size="sm" className="h-6 text-xs">
                                  <Link href={notification.actionUrl}>View</Link>
                                </Button>
                              )}
                              {!notification.read && (
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => markAsRead(notification.id)}
                                  className="h-6 w-6 p-0"
                                >
                                  <Check className="h-3 w-3" />
                                </Button>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </ScrollArea>
          </CardContent>
        </Card>
      </Tabs>
      </div>
    </AdminLayout>
  )
}
