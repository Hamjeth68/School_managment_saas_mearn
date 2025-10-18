import type { Message, Conversation, Announcement, Notification } from "@/types/messaging"

export const mockMessages: Message[] = [
  {
    id: "1",
    conversationId: "conv-1",
    senderId: "1",
    senderName: "Dr. Sarah Thompson",
    senderRole: "teacher",
    recipientIds: ["parent-1"],
    subject: "Emma's Progress Update",
    content:
      "I wanted to update you on Emma's excellent progress in Mathematics. She has shown remarkable improvement in algebra and is consistently scoring above 90% on her assignments.",
    isRead: false,
    priority: "normal",
    createdAt: new Date("2024-01-15T10:30:00"),
    updatedAt: new Date("2024-01-15T10:30:00"),
  },
  {
    id: "2",
    conversationId: "conv-2",
    senderId: "admin-1",
    senderName: "John Administrator",
    senderRole: "admin",
    recipientIds: ["1", "2"],
    subject: "Staff Meeting Reminder",
    content:
      "Reminder: Staff meeting tomorrow at 3:00 PM in the conference room. We'll be discussing the upcoming parent-teacher conferences and new curriculum updates.",
    isRead: true,
    priority: "high",
    createdAt: new Date("2024-01-14T14:00:00"),
    updatedAt: new Date("2024-01-14T14:00:00"),
  },
]

export const mockConversations: Conversation[] = [
  {
    id: "conv-1",
    participants: [
      {
        userId: "1",
        name: "Dr. Sarah Thompson",
        role: "teacher",
        lastReadAt: new Date("2024-01-15T10:30:00"),
      },
      {
        userId: "parent-1",
        name: "Robert Johnson",
        role: "parent",
        lastReadAt: new Date("2024-01-15T09:00:00"),
      },
    ],
    subject: "Emma's Progress Update",
    lastMessage: mockMessages[0],
    lastActivity: new Date("2024-01-15T10:30:00"),
    isGroup: false,
    messageCount: 3,
    unreadCount: 1,
    createdAt: new Date("2024-01-10T08:00:00"),
  },
  {
    id: "conv-2",
    participants: [
      {
        userId: "admin-1",
        name: "John Administrator",
        role: "admin",
      },
      {
        userId: "1",
        name: "Dr. Sarah Thompson",
        role: "teacher",
      },
      {
        userId: "2",
        name: "Mr. James Rodriguez",
        role: "teacher",
      },
    ],
    subject: "Staff Meeting Reminder",
    lastMessage: mockMessages[1],
    lastActivity: new Date("2024-01-14T14:00:00"),
    isGroup: true,
    messageCount: 1,
    unreadCount: 0,
    createdAt: new Date("2024-01-14T14:00:00"),
  },
]

export const mockAnnouncements: Announcement[] = [
  {
    id: "1",
    title: "School Holiday Notice",
    content:
      "Please note that the school will be closed on February 20th for Presidents' Day. Regular classes will resume on February 21st. Have a great long weekend!",
    authorId: "admin-1",
    authorName: "John Administrator",
    authorRole: "admin",
    targetAudience: "all",
    priority: "normal",
    isPublished: true,
    publishedAt: new Date("2024-01-10T08:00:00"),
    createdAt: new Date("2024-01-10T08:00:00"),
    updatedAt: new Date("2024-01-10T08:00:00"),
  },
  {
    id: "2",
    title: "Parent-Teacher Conference Schedule",
    content:
      "Parent-teacher conferences are scheduled for March 1-3. Please check your email for your assigned time slot. If you need to reschedule, contact the office by February 25th.",
    authorId: "admin-1",
    authorName: "John Administrator",
    authorRole: "admin",
    targetAudience: "parents",
    priority: "high",
    isPublished: true,
    publishedAt: new Date("2024-01-12T09:00:00"),
    createdAt: new Date("2024-01-12T09:00:00"),
    updatedAt: new Date("2024-01-12T09:00:00"),
  },
]

export const mockNotifications: Notification[] = [
  {
    id: "1",
    userId: "1",
    type: "message",
    title: "New message from Robert Johnson",
    content: "Thank you for the update on Emma's progress...",
    actionUrl: "/messages/conv-1",
    isRead: false,
    priority: "normal",
    createdAt: new Date("2024-01-15T11:00:00"),
  },
  {
    id: "2",
    userId: "1",
    type: "assignment",
    title: "Assignment due tomorrow",
    content: "Algebra Problem Set 1 is due tomorrow at 11:59 PM",
    actionUrl: "/assignments/1",
    isRead: false,
    priority: "high",
    createdAt: new Date("2024-01-14T16:00:00"),
  },
  {
    id: "3",
    userId: "1",
    type: "announcement",
    title: "New school announcement",
    content: "Parent-Teacher Conference Schedule has been posted",
    actionUrl: "/announcements/2",
    isRead: true,
    priority: "normal",
    createdAt: new Date("2024-01-12T09:00:00"),
  },
]
