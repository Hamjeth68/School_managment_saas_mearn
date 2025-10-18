"use client"
import { useState } from "react"
import { AdminLayout } from "@/components/layouts/AdminLayout"
import { TimetableView } from "@/components/timetable/timetable-view"
import { TimetableEditor } from "@/components/timetable/timetable-editor"
import { DragDropPlanner } from "@/components/timetable/drag-drop-planner"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function TimetablePage() {
  const [isEditing, setIsEditing] = useState(false)

  const handleEdit = () => {
    setIsEditing(true)
  }

  const handleSave = (updatedTimetable: any[]) => {
    console.log("Saving timetable:", updatedTimetable)
    setIsEditing(false)
  }

  const handleCancel = () => {
    setIsEditing(false)
  }

  return (
    <AdminLayout>
      <div className="container mx-auto py-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold">Timetable Management</h1>
          <p className="text-muted-foreground">View and manage class schedules with drag-drop planning</p>
        </div>

        <Tabs defaultValue="view" className="space-y-4">
          <TabsList>
            <TabsTrigger value="view">View Schedule</TabsTrigger>
            <TabsTrigger value="planner">Drag-Drop Planner</TabsTrigger>
          </TabsList>

          <TabsContent value="view">
            {!isEditing ? (
              <TimetableView onEdit={handleEdit} />
            ) : (
              <TimetableEditor
                onSave={handleSave}
                onCancel={handleCancel}
              />
            )}
          </TabsContent>

          <TabsContent value="planner">
            <DragDropPlanner />
          </TabsContent>
        </Tabs>
      </div>
    </AdminLayout>
  )
}
