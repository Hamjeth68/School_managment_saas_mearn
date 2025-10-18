"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useSession } from "next-auth/react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Plus,
  Search,
  Filter,
  Calendar,
  Clock,
  User,
  Bell,
  BellOff,
  Trash2,
  Edit2,
  Megaphone,
  AlertTriangle,
  Info,
  CheckCircle2,
} from "lucide-react"
import { format, formatDistanceToNow, isToday, isYesterday } from "date-fns"

interface Announcement {
  id: string
  title: string
  content: string
  author: {
    name: string
    avatar: string
    role: string
  }
  date: Date
  type: "announcement" | "reminder" | "alert" | "info"
  audience: ("students" | "teachers" | "parents" | "all")[]
  pinned: boolean
}

export default function AnnouncementsPage() {
  const sessionResult = useSession()
  const session = sessionResult?.data
  const [announcements, setAnnouncements] = useState<Announcement[]>([])
  const [filter, setFilter] = useState<"all" | "pinned" | "mine">("all")
  const [searchQuery, setSearchQuery] = useState("")
  const [isCreating, setIsCreating] = useState(false)
  const [newAnnouncement, setNewAnnouncement] = useState({
    title: "",
    content: "",
    type: "announcement" as const,
    audience: ["all"] as ("students" | "teachers" | "parents" | "all")[],
    pinned: false,
  })

  // Mock data - replace with real data from your API
  useEffect(() => {
    const mockAnnouncements: Announcement[] = [
      {
        id: "1",
        title: "School Reopening Update",
        content:
          "We are pleased to announce that the school will reopen on January 15th, 2024. Please ensure all health and safety protocols are followed.",
        author: {
          name: "Principal Smith",
          avatar: "/avatars/01.png",
          role: "Principal",
        },
        date: new Date(Date.now() - 1000 * 60 * 30), // 30 minutes ago
        type: "announcement",
        audience: ["all"],
        pinned: true,
      },
      {
        id: "2",
        title: "Parent-Teacher Meeting",
        content:
          "The next parent-teacher meeting is scheduled for January 20th, 2024. Please confirm your attendance by January 15th.",
        author: {
          name: "Mr. Johnson",
          avatar: "/avatars/02.png",
          role: "Vice Principal",
        },
        date: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
        type: "reminder",
        audience: ["parents"],
        pinned: true,
      },
      {
        id: "3",
        title: "Science Fair Registration",
        content: "Registration for the annual science fair is now open. Last date to register is January 25th, 2024.",
        author: {
          name: "Ms. Davis",
          avatar: "/avatars/03.png",
          role: "Science Department Head",
        },
        date: new Date(Date.now() - 1000 * 60 * 60 * 24), // 1 day ago
        type: "info",
        audience: ["students"],
        pinned: false,
      },
      {
        id: "4",
        title: "System Maintenance",
        content:
          "The school portal will be down for maintenance on January 10th, 2024 from 10:00 PM to 2:00 AM. We apologize for any inconvenience.",
        author: {
          name: "IT Department",
          avatar: "/avatars/05.png",
          role: "IT Support",
        },
        date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2), // 2 days ago
        type: "alert",
        audience: ["all"],
        pinned: false,
      },
    ]
    setAnnouncements(mockAnnouncements)
  }, [])

  const filteredAnnouncements = announcements.filter((announcement) => {
    // Apply filter
    if (filter === "pinned" && !announcement.pinned) return false
    if (filter === "mine" && announcement.author.name !== session?.user?.name) return false

    // Apply search
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      return (
        announcement.title.toLowerCase().includes(query) ||
        announcement.content.toLowerCase().includes(query) ||
        announcement.author.name.toLowerCase().includes(query)
      )
    }

    return true
  })

  const groupAnnouncementsByDate = () => {
    const today: Announcement[] = []
    const yesterday: Announcement[] = []
    const older: Announcement[] = []

    filteredAnnouncements.forEach((announcement) => {
      if (isToday(announcement.date)) {
        today.push(announcement)
      } else if (isYesterday(announcement.date)) {
        yesterday.push(announcement)
      } else {
        older.push(announcement)
      }
    })

    return { today, yesterday, older }
  }

  const { today, yesterday, older } = groupAnnouncementsByDate()

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "announcement":
        return <Megaphone className="h-4 w-4 text-blue-500" />
      case "reminder":
        return <Bell className="h-4 w-4 text-amber-500" />
      case "alert":
        return <AlertTriangle className="h-4 w-4 text-red-500" />
      case "info":
        return <Info className="h-4 w-4 text-green-500" />
      default:
        return <Megaphone className="h-4 w-4 text-gray-500" />
    }
  }

  const handleCreateAnnouncement = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newAnnouncement.title || !newAnnouncement.content) return

    const newAnn: Announcement = {
      id: Date.now().toString(),
      title: newAnnouncement.title,
      content: newAnnouncement.content,
      author: {
        name: session?.user?.name || "Current User",
        avatar: session?.user?.image || "/avatars/default.png",
        role: "Teacher", // This should come from user role
      },
      date: new Date(),
      type: newAnnouncement.type,
      audience: newAnnouncement.audience,
      pinned: newAnnouncement.pinned,
    }

    setAnnouncements([newAnn, ...announcements])
    setNewAnnouncement({
      title: "",
      content: "",
      type: "announcement",
      audience: ["all"],
      pinned: false,
    })
    setIsCreating(false)
  }

  const togglePin = (id: string) => {
    setAnnouncements(
      announcements.map((announcement) =>
        announcement.id === id ? { ...announcement, pinned: !announcement.pinned } : announcement,
      ),
    )
  }

  const deleteAnnouncement = (id: string) => {
    setAnnouncements(announcements.filter((a) => a.id !== id))
  }

  const renderAnnouncementsList = (announcements: Announcement[], title: string) => {
    if (announcements.length === 0) return null

    return (
      <div className="mb-8">
        <h3 className="text-lg font-medium mb-4 flex items-center">
          {title}
          <span className="ml-2 text-sm text-muted-foreground">({announcements.length})</span>
        </h3>
        <div className="space-y-4">
          {announcements.map((announcement) => (
            <Card key={announcement.id} className={announcement.pinned ? "border-l-4 border-blue-500" : ""}>
              <CardHeader className="pb-2">
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <Avatar className="h-10 w-10">
                      <AvatarImage
                        src={announcement.author.avatar || "/placeholder.svg"}
                        alt={announcement.author.name}
                      />
                      <AvatarFallback>{announcement.author.name?.charAt(0) || "U"}</AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="flex items-center space-x-2">
                        <h4 className="font-medium">{announcement.author.name}</h4>
                        <span className="text-xs text-muted-foreground">•</span>
                        <span className="text-xs text-muted-foreground">
                          {formatDistanceToNow(announcement.date, {
                            addSuffix: true,
                          })}
                        </span>
                        {announcement.pinned && (
                          <Badge variant="secondary" className="ml-2 text-xs">
                            Pinned
                          </Badge>
                        )}
                      </div>
                      <div className="flex items-center mt-1 space-x-2">
                        <div className="flex items-center text-xs text-muted-foreground">
                          {getTypeIcon(announcement.type)}
                          <span className="ml-1 capitalize">{announcement.type}</span>
                        </div>
                        <span className="text-xs text-muted-foreground">•</span>
                        <div className="flex items-center text-xs text-muted-foreground">
                          <User className="h-3 w-3 mr-1" />
                          {announcement.audience.includes("all")
                            ? "Everyone"
                            : announcement.audience.map((a) => a.charAt(0).toUpperCase() + a.slice(1)).join(", ")}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => togglePin(announcement.id)}>
                      {announcement.pinned ? (
                        <BellOff className="h-4 w-4 text-amber-500" />
                      ) : (
                        <Bell className="h-4 w-4" />
                      )}
                    </Button>
                    {announcement.author.name === session?.user?.name && (
                      <>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <Edit2 className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-red-500 hover:text-red-600"
                          onClick={() => deleteAnnouncement(announcement.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </>
                    )}
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <h3 className="text-lg font-medium mb-2">{announcement.title}</h3>
                <p className="text-muted-foreground whitespace-pre-line">{announcement.content}</p>
              </CardContent>
              <CardFooter className="pt-0">
                <div className="flex items-center text-xs text-muted-foreground">
                  <Calendar className="h-3 w-3 mr-1" />
                  {format(announcement.date, "MMMM d, yyyy")}
                  <span className="mx-2">•</span>
                  <Clock className="h-3 w-3 mr-1" />
                  {format(announcement.date, "h:mm a")}
                </div>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Announcements</h2>
          <p className="text-muted-foreground">Stay informed with the latest news and updates from the school</p>
        </div>
        <Button onClick={() => setIsCreating(true)}>
          <Plus className="mr-2 h-4 w-4" />
          New Announcement
        </Button>
      </div>

      {isCreating && (
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Create New Announcement</CardTitle>
          </CardHeader>
          <form onSubmit={handleCreateAnnouncement}>
            <CardContent className="space-y-4">
              <div>
                <label htmlFor="title" className="block text-sm font-medium mb-1">
                  Title <span className="text-red-500">*</span>
                </label>
                <Input
                  id="title"
                  placeholder="Enter announcement title"
                  value={newAnnouncement.title}
                  onChange={(e) =>
                    setNewAnnouncement({
                      ...newAnnouncement,
                      title: e.target.value,
                    })
                  }
                  required
                />
              </div>

              <div>
                <label htmlFor="content" className="block text-sm font-medium mb-1">
                  Content <span className="text-red-500">*</span>
                </label>
                <Textarea
                  id="content"
                  placeholder="Write your announcement here..."
                  rows={5}
                  value={newAnnouncement.content}
                  onChange={(e) =>
                    setNewAnnouncement({
                      ...newAnnouncement,
                      content: e.target.value,
                    })
                  }
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Type</label>
                  <select
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                    value={newAnnouncement.type}
                    onChange={(e) =>
                      setNewAnnouncement({
                        ...newAnnouncement,
                        type: e.target.value as any,
                      })
                    }
                  >
                    <option value="announcement">Announcement</option>
                    <option value="reminder">Reminder</option>
                    <option value="alert">Alert</option>
                    <option value="info">Information</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">Audience</label>
                  <select
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                    value={newAnnouncement.audience[0]}
                    onChange={(e) =>
                      setNewAnnouncement({
                        ...newAnnouncement,
                        audience: [e.target.value as any],
                      })
                    }
                  >
                    <option value="all">Everyone</option>
                    <option value="students">Students Only</option>
                    <option value="teachers">Teachers Only</option>
                    <option value="parents">Parents Only</option>
                  </select>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="pinned"
                  checked={newAnnouncement.pinned}
                  onChange={(e) =>
                    setNewAnnouncement({
                      ...newAnnouncement,
                      pinned: e.target.checked,
                    })
                  }
                  className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <label htmlFor="pinned" className="text-sm font-medium">
                  Pin to top
                </label>
              </div>
            </CardContent>
            <CardFooter className="flex justify-end space-x-2">
              <Button type="button" variant="outline" onClick={() => setIsCreating(false)}>
                Cancel
              </Button>
              <Button type="submit">
                <CheckCircle2 className="mr-2 h-4 w-4" />
                Publish Announcement
              </Button>
            </CardFooter>
          </form>
        </Card>
      )}

      <Card>
        <CardHeader className="pb-2">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
            <div className="relative max-w-md w-full">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search announcements..."
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="flex items-center space-x-2">
              <Tabs value={filter} onValueChange={(value) => setFilter(value as any)} className="w-full md:w-auto">
                <TabsList className="grid w-full grid-cols-3 md:w-auto">
                  <TabsTrigger value="all">All</TabsTrigger>
                  <TabsTrigger value="pinned">Pinned</TabsTrigger>
                  <TabsTrigger value="mine">Mine</TabsTrigger>
                </TabsList>
              </Tabs>
              <Button variant="outline" size="icon">
                <Filter className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="pt-6">
          <ScrollArea className="h-[calc(100vh-300px)] pr-4">
            {today.length > 0 || yesterday.length > 0 || older.length > 0 ? (
              <>
                {renderAnnouncementsList(today, "Today")}
                {renderAnnouncementsList(yesterday, "Yesterday")}
                {renderAnnouncementsList(older, "Older")}
              </>
            ) : (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <Megaphone className="h-12 w-12 text-gray-400 mb-4" />
                <h3 className="text-lg font-medium">No announcements found</h3>
                <p className="text-sm text-muted-foreground">
                  {searchQuery
                    ? "Try adjusting your search or filter criteria."
                    : "There are no announcements to display at this time."}
                </p>
                <Button
                  variant="outline"
                  className="mt-4 bg-transparent"
                  onClick={() => {
                    setSearchQuery("")
                    setFilter("all")
                  }}
                >
                  Clear filters
                </Button>
              </div>
            )}
          </ScrollArea>
        </CardContent>
      </Card>
    </div>
  )
}
