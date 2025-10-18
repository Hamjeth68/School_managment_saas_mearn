"use client"
import { useState } from "react"
import { AdminLayout } from "@/components/layouts/AdminLayout"
import { MessageInbox } from "@/components/messaging/message-inbox"
import { mockConversations, mockAnnouncements, mockNotifications } from "@/lib/messaging-data"
import { useAuth } from "@/contexts/auth-context"
import { useRouter } from "next/navigation"

export default function MessagesPage() {
  const { user } = useAuth()
  const router = useRouter()
  const [conversations] = useState(mockConversations)
  const [announcements] = useState(mockAnnouncements)
  const [notifications] = useState(mockNotifications)

  const handleConversationClick = (conversationId: string) => {
    router.push(`/messages/${conversationId}`)
  }

  const handleAnnouncementClick = (announcementId: string) => {
    router.push(`/announcements/${announcementId}`)
  }

  if (!user) return null

  return (
    <AdminLayout>
      <MessageInbox
        conversations={conversations}
        announcements={announcements}
        notifications={notifications}
        onConversationClick={handleConversationClick}
        onAnnouncementClick={handleAnnouncementClick}
        userRole={user.role}
      />
    </AdminLayout>
  )
}
