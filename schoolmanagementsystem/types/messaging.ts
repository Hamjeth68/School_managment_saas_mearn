export interface Message {
  id: string
  conversationId: string
  senderId: string
  senderName: string
  senderRole: "admin" | "teacher" | "student" | "parent"
  recipientIds: string[]
  subject: string
  content: string
  attachments?: MessageAttachment[]
  isRead: boolean
  priority: "low" | "normal" | "high" | "urgent"
  createdAt: Date
  updatedAt: Date
}

export interface MessageAttachment {
  id: string
  name: string
  size: number
  type: string
  url: string
}

export interface Conversation {
  id: string
  participants: ConversationParticipant[]
  subject: string
  lastMessage?: Message
  lastActivity: Date
  isGroup: boolean
  messageCount: number
  unreadCount: number
  createdAt: Date
}

export interface ConversationParticipant {
  userId: string
  name: string
  role: "admin" | "teacher" | "student" | "parent"
  avatar?: string
  lastReadAt?: Date
}

export interface Announcement {
  id: string
  title: string
  content: string
  authorId: string
  authorName: string
  authorRole: "admin" | "teacher"
  targetAudience: "all" | "teachers" | "students" | "parents" | "class"
  targetClassIds?: string[]
  priority: "low" | "normal" | "high" | "urgent"
  attachments?: MessageAttachment[]
  isPublished: boolean
  publishedAt?: Date
  expiresAt?: Date
  createdAt: Date
  updatedAt: Date
}

export interface Notification {
  id: string
  userId: string
  type: "message" | "announcement" | "assignment" | "exam" | "attendance" | "fee" | "general"
  title: string
  content: string
  actionUrl?: string
  isRead: boolean
  priority: "low" | "normal" | "high" | "urgent"
  createdAt: Date
}
