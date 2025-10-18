import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Clock, User, BookOpen, Calendar, Award, AlertCircle } from "lucide-react"

interface Activity {
  id: string
  type: "assignment" | "exam" | "attendance" | "grade" | "meeting" | "announcement"
  title: string
  description: string
  time: string
  priority?: "high" | "medium" | "low"
}

interface ActivityFeedProps {
  activities: Activity[]
  title?: string
  description?: string
}

const getActivityIcon = (type: Activity["type"]) => {
  switch (type) {
    case "assignment":
      return <BookOpen className="h-4 w-4" />
    case "exam":
      return <Award className="h-4 w-4" />
    case "attendance":
      return <User className="h-4 w-4" />
    case "grade":
      return <Award className="h-4 w-4" />
    case "meeting":
      return <Calendar className="h-4 w-4" />
    case "announcement":
      return <AlertCircle className="h-4 w-4" />
    default:
      return <Clock className="h-4 w-4" />
  }
}

const getActivityColor = (type: Activity["type"]) => {
  switch (type) {
    case "assignment":
      return "text-blue-600"
    case "exam":
      return "text-purple-600"
    case "attendance":
      return "text-green-600"
    case "grade":
      return "text-yellow-600"
    case "meeting":
      return "text-orange-600"
    case "announcement":
      return "text-red-600"
    default:
      return "text-muted-foreground"
  }
}

export function ActivityFeed({
  activities,
  title = "Recent Activities",
  description = "Latest updates and activities",
}: ActivityFeedProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center">
          <Clock className="mr-2 h-5 w-5" />
          {title}
        </CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[300px]">
          <div className="space-y-4">
            {activities.map((activity) => (
              <div
                key={activity.id}
                className="flex items-start space-x-3 p-3 rounded-lg hover:bg-muted/50 transition-colors"
              >
                <div className={`mt-1 ${getActivityColor(activity.type)}`}>{getActivityIcon(activity.type)}</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-foreground truncate">{activity.title}</p>
                    {activity.priority && (
                      <Badge
                        variant={
                          activity.priority === "high"
                            ? "destructive"
                            : activity.priority === "medium"
                              ? "default"
                              : "secondary"
                        }
                        className="text-xs"
                      >
                        {activity.priority}
                      </Badge>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">{activity.description}</p>
                  <p className="text-xs text-muted-foreground mt-1">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  )
}
