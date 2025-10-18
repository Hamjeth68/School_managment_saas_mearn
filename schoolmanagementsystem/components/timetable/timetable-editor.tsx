"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Trash2, Plus, Save, X } from "lucide-react"

interface TimetableEntry {
  id: string
  subject: string
  teacher: string
  room: string
  time: string
  duration: number
  type: "lecture" | "lab" | "exam" | "break"
}

interface TimetableEditorProps {
  onSave: (timetable: TimetableEntry[]) => void
  onCancel: () => void
  initialTimetable?: TimetableEntry[]
}

export function TimetableEditor({ onSave, onCancel, initialTimetable = [] }: TimetableEditorProps) {
  const [entries, setEntries] = useState<TimetableEntry[]>(initialTimetable)
  const [newEntry, setNewEntry] = useState<Partial<TimetableEntry>>({
    subject: "",
    teacher: "",
    room: "",
    time: "",
    duration: 60,
    type: "lecture"
  })

  const addEntry = () => {
    if (newEntry.subject && newEntry.teacher && newEntry.room && newEntry.time) {
      const entry: TimetableEntry = {
        id: Date.now().toString(),
        subject: newEntry.subject,
        teacher: newEntry.teacher,
        room: newEntry.room,
        time: newEntry.time,
        duration: newEntry.duration || 60,
        type: newEntry.type || "lecture"
      }
      setEntries([...entries, entry])
      setNewEntry({
        subject: "",
        teacher: "",
        room: "",
        time: "",
        duration: 60,
        type: "lecture"
      })
    }
  }

  const removeEntry = (id: string) => {
    setEntries(entries.filter(entry => entry.id !== id))
  }

  const updateEntry = (id: string, field: keyof TimetableEntry, value: any) => {
    setEntries(entries.map(entry => 
      entry.id === id ? { ...entry, [field]: value } : entry
    ))
  }

  const handleSave = () => {
    onSave(entries)
  }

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

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Edit Timetable</h1>
          <p className="text-muted-foreground">Add, edit, or remove timetable entries</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={onCancel}>
            <X className="h-4 w-4 mr-2" />
            Cancel
          </Button>
          <Button onClick={handleSave}>
            <Save className="h-4 w-4 mr-2" />
            Save Changes
          </Button>
        </div>
      </div>

      {/* Add New Entry */}
      <Card>
        <CardHeader>
          <CardTitle>Add New Entry</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <Label htmlFor="subject">Subject</Label>
              <Input
                id="subject"
                value={newEntry.subject || ""}
                onChange={(e) => setNewEntry({ ...newEntry, subject: e.target.value })}
                placeholder="Enter subject name"
              />
            </div>
            <div>
              <Label htmlFor="teacher">Teacher</Label>
              <Input
                id="teacher"
                value={newEntry.teacher || ""}
                onChange={(e) => setNewEntry({ ...newEntry, teacher: e.target.value })}
                placeholder="Enter teacher name"
              />
            </div>
            <div>
              <Label htmlFor="room">Room</Label>
              <Input
                id="room"
                value={newEntry.room || ""}
                onChange={(e) => setNewEntry({ ...newEntry, room: e.target.value })}
                placeholder="Enter room number"
              />
            </div>
            <div>
              <Label htmlFor="time">Time</Label>
              <Input
                id="time"
                type="time"
                value={newEntry.time || ""}
                onChange={(e) => setNewEntry({ ...newEntry, time: e.target.value })}
              />
            </div>
            <div>
              <Label htmlFor="duration">Duration (minutes)</Label>
              <Input
                id="duration"
                type="number"
                value={newEntry.duration || 60}
                onChange={(e) => setNewEntry({ ...newEntry, duration: parseInt(e.target.value) })}
                min="15"
                max="240"
              />
            </div>
            <div>
              <Label htmlFor="type">Type</Label>
              <Select value={newEntry.type} onValueChange={(value: any) => setNewEntry({ ...newEntry, type: value })}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="lecture">Lecture</SelectItem>
                  <SelectItem value="lab">Lab</SelectItem>
                  <SelectItem value="exam">Exam</SelectItem>
                  <SelectItem value="break">Break</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="mt-4">
            <Button onClick={addEntry} className="w-full md:w-auto">
              <Plus className="h-4 w-4 mr-2" />
              Add Entry
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Current Entries */}
      <Card>
        <CardHeader>
          <CardTitle>Current Entries ({entries.length})</CardTitle>
        </CardHeader>
        <CardContent>
          {entries.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              No entries added yet. Add your first entry above.
            </div>
          ) : (
            <div className="space-y-4">
              {entries.map((entry) => (
                <div key={entry.id} className="p-4 border rounded-lg">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
                    <div>
                      <Label>Subject</Label>
                      <Input
                        value={entry.subject}
                        onChange={(e) => updateEntry(entry.id, 'subject', e.target.value)}
                      />
                    </div>
                    <div>
                      <Label>Teacher</Label>
                      <Input
                        value={entry.teacher}
                        onChange={(e) => updateEntry(entry.id, 'teacher', e.target.value)}
                      />
                    </div>
                    <div>
                      <Label>Room</Label>
                      <Input
                        value={entry.room}
                        onChange={(e) => updateEntry(entry.id, 'room', e.target.value)}
                      />
                    </div>
                    <div>
                      <Label>Time</Label>
                      <Input
                        type="time"
                        value={entry.time}
                        onChange={(e) => updateEntry(entry.id, 'time', e.target.value)}
                      />
                    </div>
                    <div>
                      <Label>Duration</Label>
                      <Input
                        type="number"
                        value={entry.duration}
                        onChange={(e) => updateEntry(entry.id, 'duration', parseInt(e.target.value))}
                        min="15"
                        max="240"
                      />
                    </div>
                    <div>
                      <Label>Type</Label>
                      <Select value={entry.type} onValueChange={(value: any) => updateEntry(entry.id, 'type', value)}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="lecture">Lecture</SelectItem>
                          <SelectItem value="lab">Lab</SelectItem>
                          <SelectItem value="exam">Exam</SelectItem>
                          <SelectItem value="break">Break</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="flex gap-2">
                      <Badge className={getTypeColor(entry.type)} variant="outline">
                        {entry.type}
                      </Badge>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => removeEntry(entry.id)}
                        className="text-destructive hover:text-destructive"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
