"use client";
import { useState } from "react";
import { AdminLayout } from "@/components/layouts/AdminLayout";
// import { AcademicCalendar } from "@/components/academic/academic-calendar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, Users, BookOpen, AlertTriangle, Plus, Edit } from "lucide-react";

const mockCalendarStats = {
  upcomingEvents: 12,
  thisWeekEvents: 5,
  examsPending: 8,
  holidaysRemaining: 15,
};

const mockUpcomingEvents = [
  {
    id: "1",
    title: "Mathematics Unit Test",
    type: "exam",
    date: new Date("2024-02-15"),
    classes: ["Grade 10-A", "Grade 10-B"],
    priority: "high"
  },
  {
    id: "2",
    title: "Science Fair",
    type: "event",
    date: new Date("2024-02-20"),
    classes: ["All Grades"],
    priority: "medium"
  },
  {
    id: "3",
    title: "Parent-Teacher Conference",
    type: "meeting",
    date: new Date("2024-02-25"),
    classes: ["All Grades"],
    priority: "high"
  },
  {
    id: "4",
    title: "Spring Break",
    type: "holiday",
    date: new Date("2024-03-01"),
    classes: ["All Grades"],
    priority: "low"
  },
];

export default function AcademicCalendarPage() {
  const [selectedView, setSelectedView] = useState("month");
  const [isEventDialogOpen, setIsEventDialogOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState<any>({});

  const handleAddEvent = () => {
    setEditingEvent({
      date: new Date(),
      priority: "medium",
      classes: [],
      color: "bg-blue-500"
    });
    setIsEventDialogOpen(true);
  };

  const getEventTypeColor = (type: string) => {
    switch (type) {
      case "exam": return "bg-red-100 text-red-800";
      case "event": return "bg-blue-100 text-blue-800";
      case "meeting": return "bg-purple-100 text-purple-800";
      case "holiday": return "bg-green-100 text-green-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high": return "bg-red-500";
      case "medium": return "bg-yellow-500";
      case "low": return "bg-green-500";
      default: return "bg-gray-500";
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-4 p-4 md:p-6">
        <div className="flex flex-col space-y-2">
          <h1 className="text-2xl font-bold tracking-tight">Academic Calendar</h1>
          <p className="text-muted-foreground">
            Manage academic events, exams, holidays, and important dates
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Upcoming Events</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{mockCalendarStats.upcomingEvents}</div>
              <p className="text-xs text-muted-foreground">
                Next 30 days
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">This Week</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">{mockCalendarStats.thisWeekEvents}</div>
              <p className="text-xs text-muted-foreground">
                Events this week
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pending Exams</CardTitle>
              <AlertTriangle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-600">{mockCalendarStats.examsPending}</div>
              <p className="text-xs text-muted-foreground">
                Need scheduling
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Holidays Left</CardTitle>
              <BookOpen className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{mockCalendarStats.holidaysRemaining}</div>
              <p className="text-xs text-muted-foreground">
                This academic year
              </p>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="calendar" className="space-y-4">
          <TabsList>
            <TabsTrigger value="calendar">Calendar View</TabsTrigger>
            <TabsTrigger value="events">Event List</TabsTrigger>
            <TabsTrigger value="planning">Academic Planning</TabsTrigger>
          </TabsList>

          <TabsContent value="calendar" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Interactive Calendar</CardTitle>
                <CardDescription>View and manage academic events</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">Calendar View</h3>
                  <p className="text-muted-foreground mb-4">
                    Interactive calendar component will be integrated here
                  </p>
                  <Button onClick={handleAddEvent}>
                    <Plus className="h-4 w-4 mr-2" />
                    Add Event
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="events" className="space-y-4">
            <Card>
              <CardHeader>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-2 sm:space-y-0">
                  <div>
                    <CardTitle>Upcoming Events</CardTitle>
                    <CardDescription>Manage academic events and deadlines</CardDescription>
                  </div>
                  <Button size="sm">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Event
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {mockUpcomingEvents.map((event) => (
                    <Card key={event.id}>
                      <CardContent className="pt-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <div className={`w-3 h-3 rounded-full ${getPriorityColor(event.priority)}`} />
                            <div>
                              <h3 className="font-semibold">{event.title}</h3>
                              <p className="text-sm text-muted-foreground">
                                {event.date.toLocaleDateString()} • {event.classes.join(", ")}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Badge className={getEventTypeColor(event.type)}>
                              {event.type}
                            </Badge>
                            <Button variant="ghost" size="sm">
                              <Edit className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="planning" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Academic Year Planning</CardTitle>
                  <CardDescription>Plan and track academic year milestones</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { milestone: "First Semester", progress: 75, status: "In Progress" },
                      { milestone: "Mid-term Exams", progress: 100, status: "Completed" },
                      { milestone: "Second Semester", progress: 0, status: "Planned" },
                      { milestone: "Final Exams", progress: 0, status: "Planned" },
                    ].map((milestone) => (
                      <div key={milestone.milestone} className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="font-medium">{milestone.milestone}</span>
                          <Badge variant={milestone.status === "Completed" ? "default" : "secondary"}>
                            {milestone.status}
                          </Badge>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-blue-600 h-2 rounded-full"
                            style={{ width: `${milestone.progress}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Term Schedule</CardTitle>
                  <CardDescription>Academic term and semester planning</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[
                      { term: "Fall Semester", start: "Aug 15", end: "Dec 20", status: "Active" },
                      { term: "Winter Break", start: "Dec 21", end: "Jan 8", status: "Upcoming" },
                      { term: "Spring Semester", start: "Jan 9", end: "May 25", status: "Planned" },
                      { term: "Summer Break", start: "May 26", end: "Aug 14", status: "Planned" },
                    ].map((term) => (
                      <div key={term.term} className="flex items-center justify-between p-3 border rounded-lg">
                        <div>
                          <p className="font-medium">{term.term}</p>
                          <p className="text-sm text-muted-foreground">{term.start} - {term.end}</p>
                        </div>
                        <Badge variant={term.status === "Active" ? "default" : "secondary"}>
                          {term.status}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </AdminLayout>
  );
}
