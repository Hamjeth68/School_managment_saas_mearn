"use client"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { AdminLayout } from "@/components/layouts/AdminLayout"
import { ComposeMessage } from "@/components/messaging/compose-message"
import { mockStudents, mockTeachers } from "@/lib/mock-data"

const mockRecipients = [
  ...mockTeachers.map((teacher) => ({
    id: teacher.id,
    name: `${teacher.firstName} ${teacher.lastName}`,
    role: "teacher" as const,
    email: teacher.email,
    avatar: teacher.avatar,
  })),
  ...mockStudents.map((student) => ({
    id: student.id,
    name: `${student.firstName} ${student.lastName}`,
    role: "student" as const,
    email: student.email,
    avatar: student.avatar,
  })),
  {
    id: "admin-1",
    name: "John Administrator",
    role: "admin" as const,
    email: "admin@school.edu",
  },
]

export default function ComposeMessagePage() {
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleSend = async (messageData: any) => {
    setIsLoading(true)
    try {
      // In a real app, you'd make an API call to send the message
      console.log("Sending message:", messageData)

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000))

      router.push("/messages")
    } catch (error) {
      console.error("Error sending message:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleCancel = () => {
    router.push("/messages")
  }

  return (
    <AdminLayout>
      <ComposeMessage
        availableRecipients={mockRecipients}
        onSend={handleSend}
        onCancel={handleCancel}
        isLoading={isLoading}
      />
    </AdminLayout>
  )
}
