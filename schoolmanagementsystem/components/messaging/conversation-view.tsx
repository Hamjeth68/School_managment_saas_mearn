"use client"
import { useState } from "react"
import type React from "react"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Send, ArrowLeft, MoreHorizontal, Paperclip } from "lucide-react"
import Link from "next/link"
import type { Conversation, Message } from "@/types/messaging"

interface ConversationViewProps {
  conversation: Conversation
  messages: Message[]
  currentUserId: string
  onSendMessage: (content: string) => void
  isLoading?: boolean
}

export function ConversationView({
  conversation,
  messages,
  currentUserId,
  onSendMessage,
  isLoading,
}: ConversationViewProps) {
  const [newMessage, setNewMessage] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newMessage.trim()) return

    onSendMessage(newMessage.trim())
    setNewMessage("")
  }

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

  const getRoleColor = (role: string) => {
    switch (role) {
      case "admin":
        return "bg-red-100 text-red-800 border-red-200"
      case "teacher":
        return "bg-blue-100 text-blue-800 border-blue-200"
      case "student":
        return "bg-green-100 text-green-800 border-green-200"
      case "parent":
        return "bg-purple-100 text-purple-800 border-purple-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center space-x-3">
            <Button variant="outline" size="icon" asChild>
              <Link href="/messages">
                <ArrowLeft className="h-4 w-4" />
              </Link>
            </Button>
            <div>
              <h1 className="text-2xl font-serif font-bold text-foreground">{conversation.subject}</h1>
              <p className="text-muted-foreground">
                {conversation.participants.length} participants • {conversation.messageCount} messages
              </p>
            </div>
          </div>
        </div>
        <Button variant="outline" size="icon">
          <MoreHorizontal className="h-4 w-4" />
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-4">
        {/* Messages */}
        <div className="lg:col-span-3">
          <Card className="h-[600px] flex flex-col">
            <CardHeader className="border-b">
              <div className="flex items-center justify-between">
                <CardTitle>Conversation</CardTitle>
                <div className="flex -space-x-2">
                  {conversation.participants.map((participant) => (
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
                </div>
              </div>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col p-0">
              {/* Messages List */}
              <ScrollArea className="flex-1 p-4">
                <div className="space-y-4">
                  {messages.map((message) => {
                    const isCurrentUser = message.senderId === currentUserId
                    return (
                      <div
                        key={message.id}
                        className={`flex ${isCurrentUser ? "justify-end" : "justify-start"} space-x-3`}
                      >
                        {!isCurrentUser && (
                          <Avatar className="h-8 w-8">
                            <AvatarImage src="/placeholder.svg" />
                            <AvatarFallback className="text-xs">
                              {message.senderName
                                .split(" ")
                                .map((n) => n.charAt(0))
                                .join("")}
                            </AvatarFallback>
                          </Avatar>
                        )}
                        <div className={`max-w-[70%] ${isCurrentUser ? "text-right" : ""}`}>
                          <div
                            className={`p-3 rounded-lg ${
                              isCurrentUser ? "bg-primary text-primary-foreground" : "bg-muted border border-border"
                            }`}
                          >
                            {!isCurrentUser && (
                              <div className="flex items-center space-x-2 mb-2">
                                <span className="text-sm font-medium">{message.senderName}</span>
                                <Badge className={getRoleColor(message.senderRole)} variant="outline" size="sm">
                                  {message.senderRole}
                                </Badge>
                                {message.priority !== "normal" && (
                                  <Badge className={getPriorityColor(message.priority)} variant="outline" size="sm">
                                    {message.priority}
                                  </Badge>
                                )}
                              </div>
                            )}
                            <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                            {message.attachments && message.attachments.length > 0 && (
                              <div className="mt-2 space-y-1">
                                {message.attachments.map((attachment) => (
                                  <div key={attachment.id} className="flex items-center space-x-2 text-xs opacity-80">
                                    <Paperclip className="h-3 w-3" />
                                    <span>{attachment.name}</span>
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                          <div className="mt-1 text-xs text-muted-foreground">{message.createdAt.toLocaleString()}</div>
                        </div>
                        {isCurrentUser && (
                          <Avatar className="h-8 w-8">
                            <AvatarImage src="/placeholder.svg" />
                            <AvatarFallback className="text-xs">You</AvatarFallback>
                          </Avatar>
                        )}
                      </div>
                    )
                  })}
                </div>
              </ScrollArea>

              {/* Message Input */}
              <div className="border-t p-4">
                <form onSubmit={handleSubmit} className="flex space-x-2">
                  <Textarea
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    placeholder="Type your message..."
                    className="flex-1 min-h-[60px] resize-none"
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && !e.shiftKey) {
                        e.preventDefault()
                        handleSubmit(e)
                      }
                    }}
                  />
                  <div className="flex flex-col space-y-2">
                    <Button type="button" variant="outline" size="icon">
                      <Paperclip className="h-4 w-4" />
                    </Button>
                    <Button type="submit" disabled={isLoading || !newMessage.trim()} size="icon">
                      <Send className="h-4 w-4" />
                    </Button>
                  </div>
                </form>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Participants */}
        <div>
          <Card>
            <CardHeader>
              <CardTitle>Participants</CardTitle>
              <CardDescription>{conversation.participants.length} members</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {conversation.participants.map((participant) => (
                  <div key={participant.userId} className="flex items-center space-x-3">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={participant.avatar || "/placeholder.svg"} />
                      <AvatarFallback className="text-xs">
                        {participant.name
                          .split(" ")
                          .map((n) => n.charAt(0))
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="font-medium text-sm">{participant.name}</div>
                      <Badge className={getRoleColor(participant.role)} variant="outline" size="sm">
                        {participant.role}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
