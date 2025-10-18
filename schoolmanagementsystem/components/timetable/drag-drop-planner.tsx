"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { AlertTriangle, MapPin, User, Plus, Save } from "lucide-react"

interface TimetableSlot {
  id: string
  time: string
  duration: number
  subject?: string
  teacher?: string
  room?: string
  type: "lecture" | "lab" | "exam" | "break" | "free"
}

interface DaySchedule {
  day: string
  slots: TimetableSlot[]
}

const timeSlots = ["09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00"]

const mockSubjects = [
  { id: "math", name: "Mathematics", teacher: "Dr. Smith" },
  { id: "physics", name: "Physics", teacher: "Prof. Johnson" },
  { id: "english", name: "English", teacher: "Ms. Davis" },
  { id: "chemistry", name: "Chemistry", teacher: "Dr. Wilson" },
]

export function DragDropPlanner() {
  const [schedule, setSchedule] = useState<DaySchedule[]>([
    {
      day: "Monday",
      slots: timeSlots.map((time) => ({
        id: `mon-${time}`,
        time,
        duration: 60,
        type: "free" as const,
      })),
    },
    {
      day: "Tuesday",
      slots: timeSlots.map((time) => ({
        id: `tue-${time}`,
        time,
        duration: 60,
        type: "free" as const,
      })),
    },
    {
      day: "Wednesday",
      slots: timeSlots.map((time) => ({
        id: `wed-${time}`,
        time,
        duration: 60,
        type: "free" as const,
      })),
    },
  ])

  const [conflicts, setConflicts] = useState<string[]>([])
  const [showSubstituteModal, setShowSubstituteModal] = useState(false)
  const [selectedSlot, setSelectedSlot] = useState<TimetableSlot | null>(null)
  const [draggedSubject, setDraggedSubject] = useState<any>(null)

  const handleDragStart = (subject: any) => {
    setDraggedSubject(subject)
  }

  const handleDrop = (dayIndex: number, slotIndex: number) => {
    if (!draggedSubject) return

    const newSchedule = [...schedule]
    const slot = newSchedule[dayIndex].slots[slotIndex]

    // Check for conflicts
    const teacherConflict = schedule.some((day) =>
      day.slots.some((s) => s.time === slot.time && s.teacher === draggedSubject.teacher && s.id !== slot.id),
    )

    if (teacherConflict) {
      setConflicts([...conflicts, `${draggedSubject.teacher} has a conflict at ${slot.time}`])
    }

    // Update slot
    newSchedule[dayIndex].slots[slotIndex] = {
      ...slot,
      subject: draggedSubject.name,
      teacher: draggedSubject.teacher,
      room: "Room TBD",
      type: "lecture",
    }

    setSchedule(newSchedule)
    setDraggedSubject(null)
  }

  const getSlotColor = (slot: TimetableSlot) => {
    switch (slot.type) {
      case "lecture":
        return "bg-blue-100 border-blue-300 text-blue-800"
      case "lab":
        return "bg-green-100 border-green-300 text-green-800"
      case "exam":
        return "bg-red-100 border-red-300 text-red-800"
      case "break":
        return "bg-gray-100 border-gray-300 text-gray-800"
      case "free":
        return "bg-white border-gray-200 text-gray-400 border-dashed"
    }
  }

  return (
    <div className="space-y-6">
      {/* Conflicts Alert */}
      {conflicts.length > 0 && (
        <Card className="border-red-200 bg-red-50">
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <AlertTriangle className="h-5 w-5 text-red-600" />
              <h3 className="font-medium text-red-800">Schedule Conflicts Detected</h3>
            </div>
            <ul className="mt-2 space-y-1">
              {conflicts.map((conflict, index) => (
                <li key={index} className="text-sm text-red-700">
                  • {conflict}
                </li>
              ))}
            </ul>
            <Button variant="outline" size="sm" className="mt-2 bg-transparent" onClick={() => setConflicts([])}>
              Dismiss
            </Button>
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Subject Pool */}
        <Card>
          <CardHeader>
            <CardTitle>Available Subjects</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {mockSubjects.map((subject) => (
              <div
                key={subject.id}
                draggable
                onDragStart={() => handleDragStart(subject)}
                className="p-3 border rounded-lg cursor-move hover:bg-gray-50 transition-colors"
              >
                <div className="font-medium text-sm">{subject.name}</div>
                <div className="text-xs text-muted-foreground">{subject.teacher}</div>
              </div>
            ))}
            <Button
              variant="outline"
              size="sm"
              className="w-full mt-4 bg-transparent"
              onClick={() => setShowSubstituteModal(true)}
            >
              <Plus className="h-4 w-4 mr-2" />
              Add Substitute
            </Button>
          </CardContent>
        </Card>

        {/* Timetable Grid */}
        <div className="lg:col-span-3">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle>Weekly Timetable Planner</CardTitle>
                <Button>
                  <Save className="h-4 w-4 mr-2" />
                  Save Schedule
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-4 gap-2">
                {/* Header */}
                <div className="font-medium text-sm p-2">Time</div>
                {schedule.map((day) => (
                  <div key={day.day} className="font-medium text-sm p-2 text-center">
                    {day.day}
                  </div>
                ))}

                {/* Time slots */}
                {timeSlots.map((time) => (
                  <div key={time} className="contents">
                    <div className="text-sm p-2 font-medium text-muted-foreground">{time}</div>
                    {schedule.map((day, dayIndex) => {
                      const slot = day.slots.find((s) => s.time === time)
                      const slotIndex = day.slots.findIndex((s) => s.time === time)

                      return (
                        <div
                          key={`${day.day}-${time}`}
                          className={`p-2 border rounded-lg min-h-[80px] transition-colors ${getSlotColor(slot!)}`}
                          onDragOver={(e) => e.preventDefault()}
                          onDrop={() => handleDrop(dayIndex, slotIndex)}
                          onClick={() => setSelectedSlot(slot!)}
                        >
                          {slot?.subject ? (
                            <div className="space-y-1">
                              <div className="font-medium text-xs">{slot.subject}</div>
                              <div className="flex items-center text-xs">
                                <User className="h-3 w-3 mr-1" />
                                {slot.teacher}
                              </div>
                              <div className="flex items-center text-xs">
                                <MapPin className="h-3 w-3 mr-1" />
                                {slot.room}
                              </div>
                            </div>
                          ) : (
                            <div className="text-xs text-center text-gray-400 mt-4">Drop subject here</div>
                          )}
                        </div>
                      )
                    })}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Substitute Assignment Modal */}
      <Dialog open={showSubstituteModal} onOpenChange={setShowSubstituteModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Assign Substitute Teacher</DialogTitle>
            <DialogDescription>Assign a substitute teacher for a specific class period</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Original Teacher</label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select teacher" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="dr-smith">Dr. Smith</SelectItem>
                  <SelectItem value="prof-johnson">Prof. Johnson</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Substitute Teacher</label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select substitute" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ms-brown">Ms. Brown</SelectItem>
                  <SelectItem value="mr-taylor">Mr. Taylor</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Date</label>
              <Input type="date" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Reason</label>
              <Input placeholder="e.g., Medical leave, Conference" />
            </div>
            <div className="flex space-x-2">
              <Button variant="outline" onClick={() => setShowSubstituteModal(false)} className="flex-1">
                Cancel
              </Button>
              <Button onClick={() => setShowSubstituteModal(false)} className="flex-1">
                Assign Substitute
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
