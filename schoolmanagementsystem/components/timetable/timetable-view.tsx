"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar, Clock, MapPin, User, ChevronLeft, ChevronRight } from "lucide-react"

interface TimetableEntry {
  id: string
  subject: string
  teacher: string
  room: string
  time: string
  duration: number
  type: "lecture" | "lab" | "exam" | "break"
}

interface DaySchedule {
  day: string
  date: string
  entries: TimetableEntry[]
}

const mockTimetable: DaySchedule[] = [
  {
    day: "Monday",
    date: "2024-01-15",
    entries: [
      {
        id: "1",
        subject: "Mathematics",
        teacher: "Dr. Smith",
        room: "Room 101",
        time: "09:00",
        duration: 60,
        type: "lecture",
      },
      {
        id: "2",
        subject: "Physics",
        teacher: "Prof. Johnson",
        room: "Lab 201",
        time: "10:15",
        duration: 90,
        type: "lab",
      },
      { id: "3", subject: "Break", teacher: "", room: "", time: "11:45", duration: 15, type: "break" },
      {
        id: "4",
        subject: "English",
        teacher: "Ms. Davis",
        room: "Room 102",
        time: "12:00",
        duration: 60,
        type: "lecture",
      },
      {
        id: "5",
        subject: "Chemistry",
        teacher: "Dr. Wilson",
        room: "Lab 301",
        time: "13:15",
        duration: 90,
        type: "lab",
      },
    ],
  },
  {
    day: "Tuesday",
    date: "2024-01-16",
    entries: [
      {
        id: "6",
        subject: "History",
        teacher: "Mr. Brown",
        room: "Room 103",
        time: "09:00",
        duration: 60,
        type: "lecture",
      },
      {
        id: "7",
        subject: "Mathematics",
        teacher: "Dr. Smith",
        room: "Room 101",
        time: "10:15",
        duration: 60,
        type: "lecture",
      },
      { id: "8", subject: "Break", teacher: "", room: "", time: "11:15", duration: 15, type: "break" },
      { id: "9", subject: "Biology", teacher: "Dr. Taylor", room: "Lab 401", time: "11:30", duration: 90, type: "lab" },
      {
        id: "10",
        subject: "Geography",
        teacher: "Ms. Anderson",
        room: "Room 104",
        time: "13:00",
        duration: 60,
        type: "lecture",
      },
    ],
  },
  {
    day: "Wednesday",
    date: "2024-01-17",
    entries: [
      {
        id: "11",
        subject: "Physics",
        teacher: "Prof. Johnson",
        room: "Room 105",
        time: "09:00",
        duration: 60,
        type: "lecture",
      },
      {
        id: "12",
        subject: "English",
        teacher: "Ms. Davis",
        room: "Room 102",
        time: "10:15",
        duration: 60,
        type: "lecture",
      },
      {
        id: "13",
        subject: "Mathematics Test",
        teacher: "Dr. Smith",
        room: "Hall A",
        time: "11:30",
        duration: 120,
        type: "exam",
      },
      {
        id: "14",
        subject: "Art",
        teacher: "Mr. Garcia",
        room: "Art Studio",
        time: "14:00",
        duration: 90,
        type: "lecture",
      },
    ],
  },
]

interface TimetableViewProps {
  onEdit?: () => void
}

export function TimetableView({ onEdit }: TimetableViewProps = {}) {
  const [selectedClass, setSelectedClass] = useState("grade-10-a")
  const [currentWeek, setCurrentWeek] = useState(0)

  const getTypeColor = (type: TimetableEntry["type"]) => {
    switch (type) {
      case "lecture":
        return "bg-blue-100 text-blue-800 border-blue-200"
      case "lab":
        return "bg-green-100 text-green-800 border-green-200"
      case "exam":
        return "bg-red-100 text-red-800 border-red-200"
      case "break":
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const formatTime = (time: string, duration: number) => {
    const [hours, minutes] = time.split(":").map(Number)
    const startTime = new Date()
    startTime.setHours(hours, minutes, 0, 0)

    const endTime = new Date(startTime.getTime() + duration * 60000)

    return `${time} - ${endTime.toTimeString().slice(0, 5)}`
  }

  return (
    <div className="space-y-6">
      {/* Controls */}
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-4">
          <Select value={selectedClass} onValueChange={setSelectedClass}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Select Class" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="grade-10-a">Grade 10-A</SelectItem>
              <SelectItem value="grade-10-b">Grade 10-B</SelectItem>
              <SelectItem value="grade-9-a">Grade 9-A</SelectItem>
              <SelectItem value="grade-9-b">Grade 9-B</SelectItem>
            </SelectContent>
          </Select>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={() => setCurrentWeek(currentWeek - 1)}>
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <span className="text-sm font-medium">Week {currentWeek + 1}</span>
            <Button variant="outline" size="sm" onClick={() => setCurrentWeek(currentWeek + 1)}>
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
        <div className="flex gap-2">
          {onEdit && (
            <Button variant="outline" onClick={onEdit}>
              Edit Schedule
            </Button>
          )}
          <Button>
            <Calendar className="h-4 w-4 mr-2" />
            Export Schedule
          </Button>
        </div>
      </div>

      {/* Timetable Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {mockTimetable.map((day) => (
          <Card key={day.day}>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>{day.day}</span>
                <span className="text-sm font-normal text-muted-foreground">{day.date}</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {day.entries.map((entry) => (
                <div
                  key={entry.id}
                  className={`p-3 rounded-lg border ${
                    entry.type === "break" ? "bg-gray-50" : "bg-white"
                  } hover:shadow-sm transition-shadow`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-medium text-sm">{entry.subject}</h4>
                    <Badge className={getTypeColor(entry.type)} variant="outline">
                      {entry.type}
                    </Badge>
                  </div>

                  {entry.type !== "break" && (
                    <>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
                        <User className="h-3 w-3" />
                        <span>{entry.teacher}</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
                        <MapPin className="h-3 w-3" />
                        <span>{entry.room}</span>
                      </div>
                    </>
                  )}

                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Clock className="h-3 w-3" />
                    <span>{formatTime(entry.time, entry.duration)}</span>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Weekly Overview */}
      <Card>
        <CardHeader>
          <CardTitle>Weekly Overview</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">24</div>
              <div className="text-sm text-muted-foreground">Total Classes</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">8</div>
              <div className="text-sm text-muted-foreground">Lab Sessions</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-red-600">2</div>
              <div className="text-sm text-muted-foreground">Exams</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-amber-600">30</div>
              <div className="text-sm text-muted-foreground">Total Hours</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
