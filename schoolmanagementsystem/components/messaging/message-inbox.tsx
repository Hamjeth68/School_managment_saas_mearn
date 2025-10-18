"use client"
import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Search, Plus, MessageSquare, Bell, Megaphone, Archive } from "lucide-react"
import Link from "next/link"
import type { Conversation, Announcement, Notification } from "@/types/messaging"

interface MessageInboxProps {
  conversations: Conversation[]
  announcements: Announcement[]
  notifications: Notification[]
  onConversationClick: (conversationId: string) => void
  onAnnouncementClick: (announcementId: string) => void
  userRole: string
}

export function MessageInbox({
  conversations,
  announcements,
  notifications,
  onConversationClick,
  onAnnouncementClick,
  userRole,
}: MessageInboxProps) {
  const [searchTerm, setSearchTerm] = useState("")

  const filteredConversations = conversations.filter(
    (conv) =>
      conv.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
      conv.participants.some((p) => p.name.toLowerCase().includes(searchTerm.toLowerCase())),
  )

  const filteredAnnouncements = announcements.filter(
    (ann) =>
      ann.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ann.content.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "urgent":
        return "bg-red-100 text-red-800 border-red-200"
      case "high":
        return "bg-orange-100 text-orange-800 border-orange-200"
      case "normal":
        return "bg-blue-100 text-blue-800 border-blue-200"
      case "low":
        return "bg-gray-100 text-gray-800 border-gray-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "message":
        return <MessageSquare className="h-4 w-4" />
      case "announcement":
        return <Megaphone className="h-4 w-4" />
      case "assignment":
      case "exam":
        return <Archive className="h-4 w-4" />
      default:
        return <Bell className="h-4 w-4" />
    }
  }

  const unreadCount = conversations.reduce((sum, conv) => sum + conv.unreadCount, 0)
  const unreadNotifications = notifications.filter((n) => !n.isRead).length

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-serif font-bold text-foreground">Messages</h1>
          <p className="text-muted-foreground">Stay connected with your school community</p>
        </div>
        <Button asChild className="bg-primary hover:bg-primary/90">
          <Link href="/messages/compose">
            <Plus className="mr-2 h-4 w-4" />
            Compose Message
          </Link>
        </Button>
      </div>

      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search messages and announcements..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10"
        />
      </div>

      <Tabs defaultValue="messages" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="messages" className="flex items-center space-x-2">
            <MessageSquare className="h-4 w-4" />
            <span>Messages</span>
            {unreadCount > 0 && (
              <Badge variant="destructive" className="ml-1 text-xs">
                {unreadCount}
              </Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="announcements" className="flex items-center space-x-2">
            <Megaphone className="h-4 w-4" />
            <span>Announcements</span>
          </TabsTrigger>
          <TabsTrigger value="notifications" className="flex items-center space-x-2">
            <Bell className="h-4 w-4" />
            <span>Notifications</span>
            {unreadNotifications > 0 && (
              <Badge variant="destructive" className="ml-1 text-xs">
                {unreadNotifications}
              </Badge>
            )}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="messages">
          <Card>
            <CardHeader>
              <CardTitle>Conversations</CardTitle>
              <CardDescription>Your message conversations</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {filteredConversations.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    <MessageSquare className="h-8 w-8 mx-auto mb-2 opacity-50" />
                    <p>No conversations found</p>
                  </div>
                ) : (
                  filteredConversations.map((conversation) => (
                    <div
                      key={conversation.id}
                      className={`p-4 border rounded-lg cursor-pointer hover:bg-muted/50 transition-colors ${
                        conversation.unreadCount > 0 ? "bg-blue-50 border-blue-200" : ""
                      }`}
                      onClick={() => onConversationClick(conversation.id)}
                    >
                      <div className="flex items-start space-x-3">
                        <div className="flex -space-x-2">
                          {conversation.participants.slice(0, 2).map((participant, index) => (
                            <Avatar key={participant.userId} className="h-8 w-8 border-2 border-background">
                              <AvatarImage src={participant.avatar || "/placeholder.svg"} />
                              <AvatarFallback className="text-xs">
                                {participant.name
                                  .split(" ")
                                  .map((n) => n.charAt(0))
                                  .join("")}
                              </AvatarFallback>
                            </Avatar>
                          ))}
                          {conversation.participants.length > 2 && (
                            <div className="h-8 w-8 rounded-full bg-muted border-2 border-background flex items-center justify-center">
                              <span className="text-xs font-medium">+{conversation.participants.length - 2}</span>
                            </div>
                          )}
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-2">
                              <h3 className="font-medium truncate">{conversation.subject}</h3>
                              {conversation.isGroup && (
                                <Badge variant="secondary" className="text-xs">
                                  Group
                                </Badge>
                              )}
                            </div>
                            <div className="flex items-center space-x-2">
                              {conversation.unreadCount > 0 && (
                                <Badge variant="destructive" className="text-xs">
                                  {conversation.unreadCount}
                                </Badge>
                              )}
                              <span className="text-xs text-muted-foreground">
                                {conversation.lastActivity.toLocaleDateString()}
                              </span>
                            </div>
                          </div>
                          <div className="flex items-center justify-between mt-1">
                            <p className="text-sm text-muted-foreground truncate">
                              {conversation.participants
                                .filter((p) => p.userId !== "current-user")
                                .map((p) => p.name)
                                .join(", ")}
                            </p>
                            <span className="text-xs text-muted-foreground">{conversation.messageCount} messages</span>
                          </div>
                          {conversation.lastMessage && (
                            <p className="text-sm text-muted-foreground truncate mt-1">
                              {conversation.lastMessage.content}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="announcements">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Announcements</CardTitle>
                  <CardDescription>School and class announcements</CardDescription>
                </div>
                {(userRole === "admin" || userRole === "teacher") && (
                  <Button asChild variant="outline">
                    <Link href="/announcements/new">
                      <Plus className="mr-2 h-4 w-4" />
                      New Announcement
                    </Link>
                  </Button>
                )}
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {filteredAnnouncements.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    <Megaphone className="h-8 w-8 mx-auto mb-2 opacity-50" />
                    <p>No announcements found</p>
                  </div>
                ) : (
                  filteredAnnouncements.map((announcement) => (
                    <div
                      key={announcement.id}
                      className="p-4 border rounded-lg cursor-pointer hover:bg-muted/50 transition-colors"
                      onClick={() => onAnnouncementClick(announcement.id)}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <h3 className="font-medium">{announcement.title}</h3>
                            <Badge className={getPriorityColor(announcement.priority)} variant="outline">
                              {announcement.priority}
                            </Badge>
                            <Badge variant="secondary" className="text-xs">
                              {announcement.targetAudience}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground line-clamp-2">{announcement.content}</p>
                          <div className="flex items-center space-x-4 mt-2 text-xs text-muted-foreground">
                            <span>By {announcement.authorName}</span>
                            <span>{announcement.publishedAt?.toLocaleDateString()}</span>
                          </div>
                        </div>
                        <Megaphone className="h-5 w-5 text-muted-foreground ml-4" />
                      </div>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications">
          <Card>
            <CardHeader>
              <CardTitle>Notifications</CardTitle>
              <CardDescription>Recent updates and alerts</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {notifications.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    <Bell className="h-8 w-8 mx-auto mb-2 opacity-50" />
                    <p>No notifications</p>
                  </div>
                ) : (
                  notifications.map((notification) => (
                    <div
                      key={notification.id}
                      className={`p-4 border rounded-lg cursor-pointer hover:bg-muted/50 transition-colors ${
                        !notification.isRead ? "bg-blue-50 border-blue-200" : ""
                      }`}
                    >
                      <div className="flex items-start space-x-3">
                        <div className="mt-1">{getNotificationIcon(notification.type)}</div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <h3 className="font-medium">{notification.title}</h3>
                            <div className="flex items-center space-x-2">
                              {!notification.isRead && <div className="w-2 h-2 bg-blue-600 rounded-full" />}
                              <span className="text-xs text-muted-foreground">
                                {notification.createdAt.toLocaleDateString()}
                              </span>
                            </div>
                          </div>
                          <p className="text-sm text-muted-foreground mt-1">{notification.content}</p>
                          <Badge className={getPriorityColor(notification.priority)} variant="outline" size="sm">
                            {notification.type}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
