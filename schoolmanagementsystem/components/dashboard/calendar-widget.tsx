"use client"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock } from "lucide-react"
import { useState } from "react"

interface CalendarEvent {
  id: string
  title: string
  time: string
  type: "class" | "exam" | "meeting" | "event"
  priority?: "high" | "medium" | "low"
}

interface CalendarWidgetProps {
  events: CalendarEvent[]
  title?: string
}

const getEventColor = (type: CalendarEvent["type"]) => {
  switch (type) {
    case "class":
      return "bg-blue-100 text-blue-800 border-blue-200"
    case "exam":
      return "bg-red-100 text-red-800 border-red-200"
    case "meeting":
      return "bg-green-100 text-green-800 border-green-200"
    case "event":
      return "bg-purple-100 text-purple-800 border-purple-200"
    default:
      return "bg-gray-100 text-gray-800 border-gray-200"
  }
}

export function CalendarWidget({ events, title = "Today's Schedule" }: CalendarWidgetProps) {
  const [selectedDate] = useState(new Date())

  const todayEvents = events.filter((event) => {
    // In a real app, you'd filter by actual date
    return true
  })

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center">
          <Calendar className="mr-2 h-5 w-5" />
          {title}
        </CardTitle>
        <CardDescription>
          {selectedDate.toLocaleDateString("en-US", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {todayEvents.length === 0 ? (
            <div className="text-center py-6 text-muted-foreground">
              <Calendar className="h-8 w-8 mx-auto mb-2 opacity-50" />
              <p className="text-sm">No events scheduled for today</p>
            </div>
          ) : (
            todayEvents.map((event) => (
              <div
                key={event.id}
                className="flex items-center space-x-3 p-3 rounded-lg border hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-center text-muted-foreground">
                  <Clock className="h-4 w-4" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-foreground">{event.title}</p>
                    <Badge className={getEventColor(event.type)} variant="outline">
                      {event.type}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">{event.time}</p>
                </div>
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  )
}
