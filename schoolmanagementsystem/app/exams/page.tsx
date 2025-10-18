"use client"
import { useState } from "react"
import { AdminLayout } from "@/components/layouts/AdminLayout"
import { ExamList } from "@/components/exams/exam-list"
import { mockExams } from "@/lib/academic-data"
import { useAuth } from "@/contexts/auth-context"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { QuestionBankVault } from "@/components/exams/question-bank-vault"
import { ModerationQueue } from "@/components/exams/moderation-queue"
import type { Exam } from "@/types/academic"

export default function ExamsPage() {
  const { user } = useAuth()
  const [exams, setExams] = useState<Exam[]>(mockExams)
  const [showWizard, setShowWizard] = useState(false)
  const router = useRouter()
  const [selectedExam, setSelectedExam] = useState<any | null>(null)

  const handleView = (exam: Exam) => {
    router.push(`/exams/${exam.id}`)
  }

  const handleEdit = (exam: Exam) => {
    router.push(`/exams/${exam.id}/edit`)
  }

  const handleDelete = (examId: string) => {
    setExams(exams.filter((exam) => exam.id !== examId))
  }

  const handleCreateExam = (examData: any) => {
    const newExam: Exam = {
      id: `exam-${Date.now()}`,
      title: examData.title,
      description: examData.description,
      classId: examData.classId,
      className: "Class 10-A", // Mock data
      subjectId: examData.subjectId,
      subjectName: "Mathematics", // Mock data
      teacherId: user?.id || "",
      teacherName: user?.name || "",
      examDate: new Date(examData.examDate),
      duration: examData.duration,
      maxMarks: examData.maxMarks,
      examType: examData.examType as any,
      status: "scheduled",
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    setExams([newExam, ...exams])
    setShowWizard(false)
  }

  if (!user) return null

  if (showWizard) {
    return (
      <AdminLayout>
        <div className="text-center py-12">
          <h3 className="text-lg font-medium mb-2">Exam Creation Wizard</h3>
          <p className="text-muted-foreground">Exam wizard component coming soon</p>
          <Button onClick={() => setShowWizard(false)} className="mt-4">
            Back to Exams
          </Button>
        </div>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Exams</h1>
            <p className="text-muted-foreground">Manage exams, question banks, and results</p>
          </div>
          {(user.role === "admin" || user.role === "teacher") && (
            <Button onClick={() => setShowWizard(true)} className="bg-primary hover:bg-primary/90">
              <Plus className="mr-2 h-4 w-4" />
              Create Exam
            </Button>
          )}
        </div>

        <Tabs defaultValue="exams" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="exams">Exams</TabsTrigger>
            <TabsTrigger value="questions">Question Bank</TabsTrigger>
            <TabsTrigger value="moderation">Moderation</TabsTrigger>
            <TabsTrigger value="proctoring">Proctoring</TabsTrigger>
            <TabsTrigger value="gradebook">Gradebook</TabsTrigger>
          </TabsList>

          <TabsContent value="exams">
            <ExamList
              exams={exams}
              onView={handleView}
              onEdit={handleEdit}
              onDelete={handleDelete}
              userRole={user.role}
            />
          </TabsContent>

          <TabsContent value="questions">
            <QuestionBankVault />
          </TabsContent>

          <TabsContent value="moderation">
            <ModerationQueue />
          </TabsContent>

          <TabsContent value="proctoring">
            <div className="text-center py-12">
              <h3 className="text-lg font-medium mb-2">Proctoring System</h3>
              <p className="text-muted-foreground">Advanced proctoring features coming soon</p>
            </div>
          </TabsContent>

          <TabsContent value="gradebook">
            <div className="text-center py-12">
              <h3 className="text-lg font-medium mb-2">Gradebook Management</h3>
              <p className="text-muted-foreground">Bulk editing and CSV import features coming soon</p>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </AdminLayout>
  )
}
