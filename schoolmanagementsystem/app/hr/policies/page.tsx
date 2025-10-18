"use client"

import { AdminLayout } from "@/components/layouts/AdminLayout"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"

export default function HRPoliciesPage() {
  return (
    <AdminLayout>
      <div className="space-y-6 p-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">HR Policies</h1>
          <p className="text-muted-foreground">Maintain and communicate school HR policies</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>General Policy</CardTitle>
            <CardDescription>Write or paste policy content (read-only integration can follow)</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Textarea rows={10} placeholder="Enter policy details..." />
            <div className="flex gap-2">
              <Button>Save Draft</Button>
              <Button variant="outline">Publish</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  )
}
