import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function ParentTeacherPage() {
  return (
    <main className="p-6 space-y-6">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Parent-Teacher</h1>
          <p className="text-muted-foreground">Schedule and track parent-teacher conferences.</p>
        </div>
        <Button asChild variant="outline">
          <Link href="/communication">Communication Hub</Link>
        </Button>
      </header>

      <Card>
        <CardHeader>
          <CardTitle>Schedule Meeting</CardTitle>
          <CardDescription>Create a new parent-teacher conference.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-3">
          <div className="grid gap-2">
            <Label htmlFor="student">Student</Label>
            <Input id="student" placeholder="Search student by name/ID" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="teacher">Teacher</Label>
            <Input id="teacher" placeholder="Search teacher by name/ID" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="slot">Time Slot</Label>
            <Select>
              <SelectTrigger id="slot">
                <SelectValue placeholder="Select slot" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="slot-1">09:00 AM</SelectItem>
                <SelectItem value="slot-2">11:00 AM</SelectItem>
                <SelectItem value="slot-3">02:00 PM</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="md:col-span-3 flex justify-end">
            <Button>Schedule</Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Upcoming Meetings</CardTitle>
          <CardDescription>All scheduled conferences.</CardDescription>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">No meetings scheduled yet.</CardContent>
      </Card>
    </main>
  )
}
