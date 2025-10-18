"use client"

import { 
  Bell, 
  BellOff, 
  Check, 
  Filter, 
  MoreVertical, 
  Trash2, 
  Megaphone, 
  MessageSquare, 
  AlertTriangle, 
  RefreshCw,
  BellRing
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Separator } from "@/components/ui/separator"

interface Notification {
  id: string
  title: string
  message: string
  timestamp: Date
  read: boolean
  type: 'announcement' | 'message' | 'reminder' | 'alert' | 'update'
  sender?: {
    name: string
    avatar: string
    role: string
  }
  action?: {
    label: string
    url: string
  }
}

export default function NotificationsPage() {
  const [activeTab, setActiveTab] = useState<'all' | 'unread' | 'announcements' | 'messages' | 'alerts'>('all')
  const [notifications, setNotifications] = useState<Notification[]>([])

  // Mock data - replace with real data from your API
  useEffect(() => {
    const mockNotifications: Notification[] = [
      {
        id: '1',
        title: 'New Assignment Posted',
        message: 'Math homework for Chapter 5 has been assigned. Due date: 2023-11-15',
        timestamp: new Date(Date.now() - 1000 * 60 * 5), // 5 minutes ago
        read: false,
        type: 'announcement',
        sender: {
          name: 'Mr. Johnson',
          avatar: '/avatars/04.png',
          role: 'Math Teacher'
        },
        action: {
          label: 'View Assignment',
          url: '/assignments/123'
        }
      },
      {
        id: '2',
        title: 'Parent-Teacher Meeting',
        message: 'Your parent-teacher meeting has been scheduled for November 20th at 2:30 PM.',
        timestamp: new Date(Date.now() - 1000 * 60 * 60), // 1 hour ago
        read: false,
        type: 'reminder',
        action: {
          label: 'View Details',
          url: '/schedule/meeting/456'
        }
      },
      {
        id: '3',
        title: 'New Message',
        message: 'You have a new message from Sarah Wilson regarding the science project.',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 3), // 3 hours ago
        read: true,
        type: 'message',
        sender: {
          name: 'Sarah Wilson',
          avatar: '/avatars/03.png',
          role: 'Student'
        },
        action: {
          label: 'View Message',
          url: '/messages/789'
        }
      },
      {
        id: '4',
        title: 'System Maintenance',
        message: 'Scheduled maintenance this weekend. The system will be unavailable on Saturday from 10 PM to 2 AM.',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24), // 1 day ago
        read: true,
        type: 'alert'
      },
      {
        id: '5',
        title: 'New Grade Posted',
        message: 'Your grade for Science Midterm has been updated to A-.',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2), // 2 days ago
        read: true,
        type: 'update',
        action: {
          label: 'View Grades',
          url: '/grades'
        }
      },
    ]
    setNotifications(mockNotifications)
  }, [])

  const filteredNotifications = notifications.filter(notification => {
    if (activeTab === 'all') return true
    if (activeTab === 'unread') return !notification.read
    if (activeTab === 'announcements') return notification.type === 'announcement'
    if (activeTab === 'messages') return notification.type === 'message'
    if (activeTab === 'alerts') return notification.type === 'alert' || notification.type === 'update'
    return true
  })

  const markAsRead = (id: string) => {
    setNotifications(notifications.map(notification => 
      notification.id === id ? { ...notification, read: true } : notification
    ))
  }

  const markAllAsRead = () => {
    setNotifications(notifications.map(notification => ({
      ...notification,
      read: true
    })))
  }

  const deleteNotification = (id: string) => {
    setNotifications(notifications.filter(notification => notification.id !== id))
  }

  const clearAll = () => {
    setNotifications([])
  }

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'announcement':
        return <Megaphone className="h-5 w-5 text-blue-500" />
      case 'message':
        return <MessageSquare className="h-5 w-5 text-green-500" />
      case 'reminder':
        return <BellRing className="h-5 w-5 text-amber-500" />
      case 'alert':
        return <AlertTriangle className="h-5 w-5 text-red-500" />
      case 'update':
        return <RefreshCw className="h-5 w-5 text-purple-500" />
      default:
        return <Bell className="h-5 w-5 text-gray-500" />
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Notifications</h2>
          <p className="text-muted-foreground">
            Stay updated with the latest activities and announcements
          </p>
        </div>
        <div className="flex items-center space-x-2
        ">
          <Button variant="outline" size="sm" onClick={markAllAsRead}>
            <Check className="mr-2 h-4 w-4" />
            Mark all as read
          </Button>
          <Button variant="outline" size="sm" onClick={clearAll}>
            <Trash2 className="mr-2 h-4 w-4" />
            Clear all
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle>Your Notifications</CardTitle>
            <div className="flex items-center space-x-2">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm">
                    <Filter className="mr-2 h-4 w-4" />
                    Filter
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={() => setActiveTab('all')}>
                    All Notifications
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setActiveTab('unread')}>
                    Unread Only
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setActiveTab('announcements')}>
                    Announcements
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setActiveTab('messages')}>
                    Messages
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setActiveTab('alerts')}>
                    Alerts & Updates
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as any)}>
            <div className="border-b">
              <TabsList className="bg-transparent rounded-none px-4">
                <TabsTrigger value="all" className="relative">
                  All
                  {notifications.some(n => !n.read) && (
                    <span className="absolute -top-1 -right-4 h-2 w-2 rounded-full bg-blue-500" />
                  )}
                </TabsTrigger>
                <TabsTrigger value="unread">
                  Unread
                  {notifications.filter(n => !n.read).length > 0 && (
                    <Badge variant="secondary" className="ml-2">
                      {notifications.filter(n => !n.read).length}
                    </Badge>
                  )}
                </TabsTrigger>
                <TabsTrigger value="announcements">Announcements</TabsTrigger>
                <TabsTrigger value="messages">Messages</TabsTrigger>
                <TabsTrigger value="alerts">Alerts</TabsTrigger>
              </TabsList>
            </div>

            <ScrollArea className="h-[calc(100vh-300px)]">
              {filteredNotifications.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <BellOff className="h-12 w-12 text-gray-400 mb-4" />
                  <h3 className="text-lg font-medium">No notifications</h3>
                  <p className="text-sm text-muted-foreground">
                    {activeTab === 'unread' 
                      ? 'You have no unread notifications.' 
                      : 'You have no notifications in this category.'}
                  </p>
                </div>
              ) : (
                <div className="divide-y">
                  {filteredNotifications.map((notification) => (
                    <div 
                      key={notification.id}
                      className={`p-4 hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors ${
                        !notification.read ? 'bg-blue-50/50 dark:bg-blue-900/10' : ''
                      }`}
                    >
                      <div className="flex items-start">
                        <div className="flex-shrink-0 pt-1">
                          {notification.sender ? (
                            <Avatar className="h-10 w-10">
                              <AvatarImage src={notification.sender.avatar} alt={notification.sender.name} />
                              <AvatarFallback>{notification.sender.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                          ) : (
                            <div className="h-10 w-10 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
                              {getNotificationIcon(notification.type)}
                            </div>
                          )}
                        </div>
                        <div className="ml-4 flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <h4 className="font-medium">
                              {notification.title}
                            </h4>
                            <div className="flex items-center space-x-2">
                              <span className="text-xs text-muted-foreground">
                                {formatDistanceToNow(notification.timestamp, { addSuffix: true })}
                              </span>
                              <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                  <Button variant="ghost" size="icon" className="h-6 w-6">
                                    <MoreVertical className="h-4 w-4" />
                                  </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                  <DropdownMenuItem 
                                    onClick={() => markAsRead(notification.id)}
                                    disabled={notification.read}
                                  >
                                    <Check className="mr-2 h-4 w-4" />
                                    Mark as read
                                  </DropdownMenuItem>
                                  <DropdownMenuItem 
                                    className="text-red-600"
                                    onClick={() => deleteNotification(notification.id)}
                                  >
                                    <Trash2 className="mr-2 h-4 w-4" />
                                    Delete
                                  </DropdownMenuItem>
                                </DropdownContent>
                              </DropdownMenu>
                            </div>
                          </div>
                          <p className="mt-1 text-sm text-muted-foreground">
                            {notification.message}
                          </p>
                          {notification.action && (
                            <div className="mt-2">
                              <Button 
                                variant="outline" 
                                size="sm" 
                                asChild
                                onClick={() => markAsRead(notification.id)}
                              >
                                <Link href={notification.action.url}>
                                  {notification.action.label}
                                </Link>
                              </Button>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </ScrollArea>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}

// Helper function to format dates
function formatDistanceToNow(date: Date): string {
  const now = new Date()
  const seconds = Math.floor((now.getTime() - date.getTime()) / 1000)
  
  const intervals = {
    year: 31536000,
    month: 2592000,
    week: 604800,
    day: 86400,
    hour: 3600,
    minute: 60
  }
  
  if (seconds < 60) return 'just now'
  if (seconds < 3600) {
    const minutes = Math.floor(seconds / 60)
    return `${minutes} ${minutes === 1 ? 'minute' : 'minutes'} ago`
  }
  if (seconds < 86400) {
    const hours = Math.floor(seconds / 3600)
    return `${hours} ${hours === 1 ? 'hour' : 'hours'} ago`
  }
  if (seconds < 604800) {
    const days = Math.floor(seconds / 86400)
    return `${days} ${days === 1 ? 'day' : 'days'} ago`
  }
  if (seconds < 2592000) {
    const weeks = Math.floor(seconds / 604800)
    return `${weeks} ${weeks === 1 ? 'week' : 'weeks'} ago`
  }
  if (seconds < 31536000) {
    const months = Math.floor(seconds / 2592000)
    return `${months} ${months === 1 ? 'month' : 'months'} ago`
  }
  
  const years = Math.floor(seconds / 31536000)
  return `${years} ${years === 1 ? 'year' : 'years'} ago`
}
