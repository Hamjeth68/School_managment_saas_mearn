import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

export default function DiscussionsPage() {
  return (
    <main className="p-6 space-y-6">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Class Discussions</h1>
          <p className="text-muted-foreground">Threads for classroom collaboration.</p>
        </div>
        <Button asChild variant="outline">
          <Link href="/communication">Communication Hub</Link>
        </Button>
      </header>

      <Card>
        <CardHeader>
          <CardTitle>Start a Discussion</CardTitle>
          <CardDescription>Create a new thread for your class.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4">
          <Input placeholder="Topic title" />
          <Textarea rows={5} placeholder="Write your discussion prompt..." />
          <div className="flex justify-end">
            <Button>Post</Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Recent Threads</CardTitle>
          <CardDescription>Latest discussions from your classes.</CardDescription>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">
          No threads yet. Be the first to start a discussion.
        </CardContent>
      </Card>
    </main>
  )
}
