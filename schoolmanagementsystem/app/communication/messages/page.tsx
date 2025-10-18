"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useSession } from "next-auth/react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Send, Paperclip, Smile, Search, Plus, MessageSquare, UserPlus, Phone, Video, Info } from "lucide-react"
import { cn } from "@/lib/utils"

interface Message {
  id: string
  sender: string
  senderId: string
  avatar: string
  content: string
  timestamp: Date
  isCurrentUser: boolean
}

interface Conversation {
  id: string
  name: string
  avatar: string
  lastMessage: string
  time: string
  unread: number
  isOnline: boolean
}

export default function MessagesPage() {
  const sessionResult = useSession()
  const session = sessionResult?.data
  const [message, setMessage] = useState("")
  const [activeConversation, setActiveConversation] = useState<string | null>(null)
  const [conversations, setConversations] = useState<Conversation[]>([])
  const [messages, setMessages] = useState<Message[]>([])
  const [searchQuery, setSearchQuery] = useState("")

  // Mock data - replace with actual data fetching
  useEffect(() => {
    // Simulate loading conversations
    setConversations([
      {
        id: "1",
        name: "John Doe",
        avatar: "/avatars/01.png",
        lastMessage: "Hey, how are you doing?",
        time: "10:30 AM",
        unread: 2,
        isOnline: true,
      },
      // Add more conversations...
    ])

    // Simulate loading messages when a conversation is selected
    if (activeConversation) {
      setMessages([
        {
          id: "1",
          sender: "John Doe",
          senderId: "2",
          avatar: "/avatars/01.png",
          content: "Hey there! How can I help you today?",
          timestamp: new Date(),
          isCurrentUser: false,
        },
        // Add more messages...
      ])
    }
  }, [activeConversation])

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault()
    if (!message.trim()) return

    // Add new message to the messages array
    const newMessage: Message = {
      id: Date.now().toString(),
      sender: session?.user?.name || "You",
      senderId: "1",
      avatar: session?.user?.image || "/avatars/default.png",
      content: message,
      timestamp: new Date(),
      isCurrentUser: true,
    }

    setMessages([...messages, newMessage])
    setMessage("")
  }

  return (
    <div className="flex h-[calc(100vh-6rem)]">
      {/* Sidebar */}
      <div className="w-80 border-r flex flex-col">
        <div className="p-4 border-b">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold">Messages</h2>
            <Button variant="outline" size="icon">
              <UserPlus className="h-4 w-4" />
            </Button>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search conversations..."
              className="pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <ScrollArea className="flex-1">
          <div className="divide-y">
            {conversations.map((conversation) => (
              <div
                key={conversation.id}
                className={cn(
                  "p-4 hover:bg-accent cursor-pointer transition-colors",
                  activeConversation === conversation.id && "bg-accent",
                )}
                onClick={() => setActiveConversation(conversation.id)}
              >
                <div className="flex items-center space-x-3">
                  <div className="relative">
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={conversation.avatar || "/placeholder.svg"} alt={conversation.name} />
                      <AvatarFallback>{conversation.name?.charAt(0) || "U"}</AvatarFallback>
                    </Avatar>
                    {conversation.isOnline && (
                      <div className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-background bg-green-500" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <h3 className="font-medium truncate">{conversation.name}</h3>
                      <span className="text-xs text-muted-foreground">{conversation.time}</span>
                    </div>
                    <p className="text-sm text-muted-foreground truncate">{conversation.lastMessage}</p>
                  </div>
                  {conversation.unread > 0 && (
                    <div className="h-5 w-5 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs">
                      {conversation.unread}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {activeConversation ? (
          <>
            {/* Chat Header */}
            <div className="border-b p-4 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Avatar className="h-10 w-10">
                  <AvatarImage
                    src={conversations.find((c) => c.id === activeConversation)?.avatar || ""}
                    alt={conversations.find((c) => c.id === activeConversation)?.name || ""}
                  />
                  <AvatarFallback>
                    {conversations.find((c) => c.id === activeConversation)?.name?.charAt(0) || "U"}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="font-medium">{conversations.find((c) => c.id === activeConversation)?.name}</h3>
                  <p className="text-xs text-muted-foreground">
                    {conversations.find((c) => c.id === activeConversation)?.isOnline ? "Online" : "Offline"}
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Button variant="ghost" size="icon">
                  <Phone className="h-5 w-5" />
                </Button>
                <Button variant="ghost" size="icon">
                  <Video className="h-5 w-5" />
                </Button>
                <Button variant="ghost" size="icon">
                  <Info className="h-5 w-5" />
                </Button>
              </div>
            </div>

            {/* Messages */}
            <ScrollArea className="flex-1 p-4 space-y-4">
              {messages.map((message) => (
                <div key={message.id} className={cn("flex", message.isCurrentUser ? "justify-end" : "justify-start")}>
                  <div
                    className={cn(
                      "max-w-[70%] rounded-lg px-4 py-2",
                      message.isCurrentUser ? "bg-primary text-primary-foreground" : "bg-muted",
                    )}
                  >
                    {!message.isCurrentUser && <div className="text-xs font-medium mb-1">{message.sender}</div>}
                    <p>{message.content}</p>
                    <div className="text-xs opacity-70 mt-1 text-right">
                      {new Date(message.timestamp).toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </div>
                  </div>
                </div>
              ))}
            </ScrollArea>

            {/* Message Input */}
            <div className="border-t p-4">
              <form onSubmit={handleSendMessage} className="flex items-end space-x-2">
                <Button type="button" variant="ghost" size="icon">
                  <Paperclip className="h-5 w-5" />
                </Button>
                <div className="flex-1 relative">
                  <Input
                    placeholder="Type a message..."
                    className="pr-12"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8"
                  >
                    <Smile className="h-5 w-5" />
                  </Button>
                </div>
                <Button type="submit" size="icon">
                  <Send className="h-5 w-5" />
                </Button>
              </form>
            </div>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
            <MessageSquare className="h-16 w-16 text-muted-foreground mb-4" />
            <h3 className="text-2xl font-medium mb-2">No conversation selected</h3>
            <p className="text-muted-foreground mb-6">Select a conversation or start a new one</p>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              New Message
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
