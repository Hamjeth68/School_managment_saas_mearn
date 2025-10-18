"use client"
import { useState } from "react"
import { AdminLayout } from "@/components/layouts/AdminLayout"
import { AssignmentList } from "@/components/assignments/assignment-list"
import { AssignmentSubmission } from "@/components/assignments/assignment-submission"
import { useAuth } from "@/contexts/auth-context"

// Mock assignments data
const mockAssignments = [
  {
    id: "1",
    title: "Mathematics Homework - Chapter 5",
    description: "Complete exercises 1-20 from Chapter 5: Quadratic Equations",
    className: "Grade 10-A",
    subjectName: "Mathematics",
    dueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), // 2 days from now
    maxPoints: 100,
    status: "published" as const,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: "2", 
    title: "Physics Lab Report",
    description: "Write a detailed report on the pendulum experiment conducted in class",
    className: "Grade 11-B",
    subjectName: "Physics",
    dueDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000), // 5 days from now
    maxPoints: 50,
    status: "published" as const,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: "3",
    title: "English Essay Draft",
    description: "First draft of essay on 'The Impact of Technology on Modern Society'",
    className: "Grade 12-A",
    subjectName: "English",
    dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
    maxPoints: 75,
    status: "draft" as const,
    createdAt: new Date(),
    updatedAt: new Date(),
  }
]

export default function AssignmentsPage() {
  const { user } = useAuth()
  const [assignments] = useState(mockAssignments)
  const [selectedAssignment, setSelectedAssignment] = useState<any | null>(null)

  const handleViewSubmissions = (assignment: any) => {
    setSelectedAssignment(assignment)
  }

  const handleBackToList = () => {
    setSelectedAssignment(null)
  }

  const handleEdit = (assignment: any) => {
    console.log("Edit assignment:", assignment)
  }

  const handleDelete = (assignmentId: string) => {
    console.log("Delete assignment:", assignmentId)
  }

  const handleView = (assignment: any) => {
    console.log("View assignment:", assignment)
  }

  if (!user) return null

  return (
    <AdminLayout>
      <div className="space-y-6">
        {!selectedAssignment ? (
          <AssignmentList 
            assignments={assignments}
            onEdit={handleEdit}
            onDelete={handleDelete}
            onView={handleView}
            userRole={user.role}
          />
        ) : (
          <AssignmentSubmission assignment={selectedAssignment} onBack={handleBackToList} />
        )}
      </div>
    </AdminLayout>
  )
}
