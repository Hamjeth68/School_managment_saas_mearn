"use client"
import { useState } from "react"
import type React from "react"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Send, ArrowLeft, X, Paperclip, Users } from "lucide-react"
import Link from "next/link"

interface Recipient {
  id: string
  name: string
  role: "admin" | "teacher" | "student" | "parent"
  email: string
  avatar?: string
}

interface ComposeMessageProps {
  availableRecipients: Recipient[]
  onSend: (message: {
    recipientIds: string[]
    subject: string
    content: string
    priority: string
    attachments?: File[]
  }) => void
  onCancel?: () => void
  isLoading?: boolean
}

export function ComposeMessage({ availableRecipients, onSend, onCancel, isLoading }: ComposeMessageProps) {
  const [selectedRecipients, setSelectedRecipients] = useState<Recipient[]>([])
  const [subject, setSubject] = useState("")
  const [content, setContent] = useState("")
  const [priority, setPriority] = useState("normal")
  const [searchTerm, setSearchTerm] = useState("")
  const [showRecipientSearch, setShowRecipientSearch] = useState(false)

  const filteredRecipients = availableRecipients.filter(
    (recipient) =>
      !selectedRecipients.find((selected) => selected.id === recipient.id) &&
      (recipient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        recipient.email.toLowerCase().includes(searchTerm.toLowerCase())),
  )

  const handleAddRecipient = (recipient: Recipient) => {
    setSelectedRecipients((prev) => [...prev, recipient])
    setSearchTerm("")
    setShowRecipientSearch(false)
  }

  const handleRemoveRecipient = (recipientId: string) => {
    setSelectedRecipients((prev) => prev.filter((r) => r.id !== recipientId))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (selectedRecipients.length === 0 || !subject.trim() || !content.trim()) {
      return
    }

    onSend({
      recipientIds: selectedRecipients.map((r) => r.id),
      subject: subject.trim(),
      content: content.trim(),
      priority,
    })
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
          <h1 className="text-3xl font-serif font-bold text-foreground">Compose Message</h1>
          <p className="text-muted-foreground">Send a message to school community members</p>
        </div>
        <Button variant="outline" asChild>
          <Link href="/messages">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Messages
          </Link>
        </Button>
      </div>

      <form onSubmit={handleSubmit}>
        <Card>
          <CardHeader>
            <CardTitle>New Message</CardTitle>
            <CardDescription>Compose and send your message</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Recipients */}
            <div className="space-y-3">
              <Label>Recipients *</Label>
              <div className="space-y-3">
                {/* Selected Recipients */}
                {selectedRecipients.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {selectedRecipients.map((recipient) => (
                      <div
                        key={recipient.id}
                        className="flex items-center space-x-2 bg-muted px-3 py-2 rounded-lg border"
                      >
                        <Avatar className="h-6 w-6">
                          <AvatarImage src={recipient.avatar || "/placeholder.svg"} />
                          <AvatarFallback className="text-xs">
                            {recipient.name
                              .split(" ")
                              .map((n) => n.charAt(0))
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <span className="text-sm font-medium">{recipient.name}</span>
                        <Badge className={getRoleColor(recipient.role)} variant="outline" size="sm">
                          {recipient.role}
                        </Badge>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          className="h-4 w-4 p-0"
                          onClick={() => handleRemoveRecipient(recipient.id)}
                        >
                          <X className="h-3 w-3" />
                        </Button>
                      </div>
                    ))}
                  </div>
                )}

                {/* Add Recipients */}
                <div className="relative">
                  <div className="flex items-center space-x-2">
                    <Input
                      placeholder="Search for recipients..."
                      value={searchTerm}
                      onChange={(e) => {
                        setSearchTerm(e.target.value)
                        setShowRecipientSearch(e.target.value.length > 0)
                      }}
                      onFocus={() => setShowRecipientSearch(searchTerm.length > 0)}
                    />
                    <Button type="button" variant="outline" size="icon">
                      <Users className="h-4 w-4" />
                    </Button>
                  </div>

                  {/* Recipient Search Results */}
                  {showRecipientSearch && filteredRecipients.length > 0 && (
                    <div className="absolute top-full left-0 right-0 z-10 mt-1 bg-background border rounded-md shadow-lg max-h-48 overflow-y-auto">
                      {filteredRecipients.slice(0, 10).map((recipient) => (
                        <div
                          key={recipient.id}
                          className="flex items-center space-x-3 p-3 hover:bg-muted cursor-pointer"
                          onClick={() => handleAddRecipient(recipient)}
                        >
                          <Avatar className="h-8 w-8">
                            <AvatarImage src={recipient.avatar || "/placeholder.svg"} />
                            <AvatarFallback>
                              {recipient.name
                                .split(" ")
                                .map((n) => n.charAt(0))
                                .join("")}
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <div className="font-medium">{recipient.name}</div>
                            <div className="text-sm text-muted-foreground">{recipient.email}</div>
                          </div>
                          <Badge className={getRoleColor(recipient.role)} variant="outline" size="sm">
                            {recipient.role}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Subject */}
            <div className="space-y-2">
              <Label htmlFor="subject">Subject *</Label>
              <Input
                id="subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Enter message subject"
                required
              />
            </div>

            {/* Priority */}
            <div className="space-y-2">
              <Label htmlFor="priority">Priority</Label>
              <Select value={priority} onValueChange={setPriority}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">Low</SelectItem>
                  <SelectItem value="normal">Normal</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                  <SelectItem value="urgent">Urgent</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Content */}
            <div className="space-y-2">
              <Label htmlFor="content">Message *</Label>
              <Textarea
                id="content"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Type your message here..."
                className="min-h-[200px]"
                required
              />
            </div>

            {/* Attachments */}
            <div className="space-y-2">
              <Label>Attachments</Label>
              <div className="border-2 border-dashed border-border rounded-lg p-6 text-center">
                <Paperclip className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                <p className="text-sm text-muted-foreground">Drag and drop files here, or click to browse</p>
                <Button type="button" variant="outline" className="mt-2 bg-transparent">
                  Choose Files
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-end space-x-4 pt-6">
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
          <Button
            type="submit"
            disabled={isLoading || selectedRecipients.length === 0 || !subject.trim() || !content.trim()}
            className="bg-primary hover:bg-primary/90"
          >
            {isLoading ? (
              "Sending..."
            ) : (
              <>
                <Send className="mr-2 h-4 w-4" />
                Send Message
              </>
            )}
          </Button>
        </div>
      </form>
    </div>
  )
}
