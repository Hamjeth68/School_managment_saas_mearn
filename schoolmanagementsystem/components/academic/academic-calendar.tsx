"use client";
import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Calendar, ChevronLeft, ChevronRight, Plus, Edit, Trash2 } from "lucide-react";

interface CalendarEvent {
  id: string;
  title: string;
  type: "exam" | "holiday" | "event" | "deadline" | "meeting";
  date: Date;
  endDate?: Date;
  description: string;
  classes: string[];
  priority: "high" | "medium" | "low";
  color: string;
}

const mockEvents: CalendarEvent[] = [
  {
    id: "1",
    title: "Mathematics Final Exam",
    type: "exam",
    date: new Date("2024-02-15"),
    description: "Final examination for Grade 10 Mathematics",
    classes: ["Grade 10-A", "Grade 10-B"],
    priority: "high",
    color: "bg-red-500"
  },
  {
    id: "2",
    title: "Science Fair",
    type: "event",
    date: new Date("2024-02-20"),
    endDate: new Date("2024-02-22"),
    description: "Annual science fair and exhibition",
    classes: ["All Grades"],
    priority: "medium",
    color: "bg-blue-500"
  },
  {
    id: "3",
    title: "Winter Break",
    type: "holiday",
    date: new Date("2024-12-20"),
    endDate: new Date("2024-01-08"),
    description: "Winter holiday break",
    classes: ["All Grades"],
    priority: "low",
    color: "bg-green-500"
  },
  {
    id: "4",
    title: "Assignment Deadline - Physics",
    type: "deadline",
    date: new Date("2024-02-10"),
    description: "Lab report submission deadline",
    classes: ["Grade 11-A", "Grade 11-B"],
    priority: "high",
    color: "bg-orange-500"
  }
];

export function AcademicCalendar() {
  const [events, setEvents] = useState<CalendarEvent[]>(mockEvents);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [isEventDialogOpen, setIsEventDialogOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState<Partial<CalendarEvent>>({});

  const eventsForSelectedDate = events.filter(event => 
    selectedDate && 
    event.date.toDateString() === selectedDate.toDateString()
  );

  const eventsForMonth = events.filter(event => 
    event.date.getMonth() === currentMonth.getMonth() &&
    event.date.getFullYear() === currentMonth.getFullYear()
  );

  const handleAddEvent = () => {
    setEditingEvent({
      date: selectedDate || new Date(),
      priority: "medium",
      classes: [],
      color: "bg-blue-500"
    });
    setIsEventDialogOpen(true);
  };

  const handleEventSave = () => {
    if (editingEvent.title && editingEvent.date) {
      const newEvent: CalendarEvent = {
        id: Date.now().toString(),
        title: editingEvent.title,
        type: editingEvent.type || "event",
        date: editingEvent.date,
        endDate: editingEvent.endDate,
        description: editingEvent.description || "",
        classes: editingEvent.classes || [],
        priority: editingEvent.priority || "medium",
        color: editingEvent.color || "bg-blue-500"
      };
      setEvents([...events, newEvent]);
      setIsEventDialogOpen(false);
      setEditingEvent({});
    }
  };

  const getEventTypeIcon = (type: string) => {
    switch (type) {
      case "exam": return "📝";
      case "holiday": return "🏖️";
      case "event": return "🎉";
      case "deadline": return "⏰";
      case "meeting": return "👥";
      default: return "📅";
    }
  };

  return (
    <div className="space-y-4">
      <div className="grid gap-4 md:grid-cols-3">
        {/* Calendar */}
        <Card className="md:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Calendar View</CardTitle>
              <div className="flex items-center space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1))}
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <span className="font-medium">
                  {currentMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1))}
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <CalendarComponent
              mode="single"
              selected={selectedDate}
              onSelect={setSelectedDate}
              month={currentMonth}
              onMonthChange={setCurrentMonth}
              className="rounded-md border"
            />
            <div className="mt-4 flex flex-wrap gap-2">
              <Badge className="bg-red-100 text-red-800">Exams</Badge>
              <Badge className="bg-blue-100 text-blue-800">Events</Badge>
              <Badge className="bg-green-100 text-green-800">Holidays</Badge>
              <Badge className="bg-orange-100 text-orange-800">Deadlines</Badge>
              <Badge className="bg-purple-100 text-purple-800">Meetings</Badge>
            </div>
          </CardContent>
        </Card>

        {/* Events for Selected Date */}
        <Card>
          <CardHeader>
            <CardTitle>
              {selectedDate ? selectedDate.toLocaleDateString() : "Select a Date"}
            </CardTitle>
            <CardDescription>
              {eventsForSelectedDate.length} event(s) scheduled
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {eventsForSelectedDate.length > 0 ? (
                eventsForSelectedDate.map((event) => (
                  <div key={event.id} className="p-3 border rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-lg">{getEventTypeIcon(event.type)}</span>
                      <Badge className={`${event.color.replace('bg-', 'bg-').replace('-500', '-100')} text-${event.color.split('-')[1]}-800`}>
                        {event.type}
                      </Badge>
                    </div>
                    <h4 className="font-medium">{event.title}</h4>
                    <p className="text-sm text-muted-foreground">{event.description}</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {event.classes.join(", ")}
                    </p>
                  </div>
                ))
              ) : (
                <div className="text-center py-8">
                  <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">No events scheduled</p>
                  <Button variant="outline" size="sm" className="mt-2" onClick={handleAddEvent}>
                    <Plus className="h-4 w-4 mr-2" />
                    Add Event
                  </Button>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Monthly Events Overview */}
      <Card>
        <CardHeader>
          <CardTitle>Monthly Overview</CardTitle>
          <CardDescription>All events for {currentMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {eventsForMonth.map((event) => (
              <Card key={event.id}>
                <CardContent className="pt-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-lg">{getEventTypeIcon(event.type)}</span>
                    <div className="flex space-x-1">
                      <Button variant="ghost" size="sm">
                        <Edit className="h-3 w-3" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                  <h4 className="font-medium text-sm">{event.title}</h4>
                  <p className="text-xs text-muted-foreground">{event.date.toLocaleDateString()}</p>
                  <Badge className={getEventTypeColor(event.type)} size="sm">
                    {event.type}
                  </Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Add/Edit Event Dialog */}
      <Dialog open={isEventDialogOpen} onOpenChange={setIsEventDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Add Academic Event</DialogTitle>
            <DialogDescription>
              Create a new event for the academic calendar
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="event-title" className="text-right">
                Title
              </Label>
              <Input
                id="event-title"
                value={editingEvent.title || ""}
                onChange={(e) => setEditingEvent({ ...editingEvent, title: e.target.value })}
                className="col-span-3"
                placeholder="Event title"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="event-type" className="text-right">
                Type
              </Label>
              <Select
                value={editingEvent.type || ""}
                onValueChange={(value: any) => setEditingEvent({ ...editingEvent, type: value })}
              >
                <SelectTrigger className="col-span-3">
                  <SelectValue placeholder="Select event type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="exam">Exam</SelectItem>
                  <SelectItem value="event">Event</SelectItem>
                  <SelectItem value="holiday">Holiday</SelectItem>
                  <SelectItem value="deadline">Deadline</SelectItem>
                  <SelectItem value="meeting">Meeting</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="event-description" className="text-right">
                Description
              </Label>
              <Textarea
                id="event-description"
                value={editingEvent.description || ""}
                onChange={(e) => setEditingEvent({ ...editingEvent, description: e.target.value })}
                className="col-span-3"
                placeholder="Event description"
              />
            </div>
          </div>
          <div className="flex justify-end space-x-2">
            <Button variant="outline" onClick={() => setIsEventDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleEventSave}>
              Save Event
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
