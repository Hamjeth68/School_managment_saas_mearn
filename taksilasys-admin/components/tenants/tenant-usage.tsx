"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { Database, Users, Zap, MessageSquare } from "lucide-react"

interface TenantUsageProps {
  tenantId: string
}

const usageData = [
  { name: "Jan 1", users: 1200, storage: 45, api: 15000, sms: 500 },
  { name: "Jan 2", users: 1350, storage: 47, api: 18000, sms: 650 },
  { name: "Jan 3", users: 1180, storage: 48, api: 16500, sms: 420 },
  { name: "Jan 4", users: 1420, storage: 50, api: 19200, sms: 780 },
  { name: "Jan 5", users: 1650, storage: 52, api: 21000, sms: 890 },
  { name: "Jan 6", users: 1580, storage: 53, api: 20500, sms: 720 },
  { name: "Jan 7", users: 1850, storage: 55, api: 23000, sms: 950 },
]

export function TenantUsage({ tenantId }: TenantUsageProps) {
  return (
    <div className="space-y-6">
      {/* Usage Metrics */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Daily Active Users</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,850</div>
            <div className="space-y-2 mt-4">
              <div className="flex justify-between text-sm">
                <span>Limit: 2,000</span>
                <span>92.5%</span>
              </div>
              <Progress value={92.5} className="h-2" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Storage Usage</CardTitle>
            <Database className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">89.2 GB</div>
            <div className="space-y-2 mt-4">
              <div className="flex justify-between text-sm">
                <span>Limit: 200 GB</span>
                <span>44.6%</span>
              </div>
              <Progress value={44.6} className="h-2" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">API Calls</CardTitle>
            <Zap className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">23,000</div>
            <div className="space-y-2 mt-4">
              <div className="flex justify-between text-sm">
                <span>Limit: 50,000</span>
                <span>46%</span>
              </div>
              <Progress value={46} className="h-2" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">SMS Sent</CardTitle>
            <MessageSquare className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">950</div>
            <div className="space-y-2 mt-4">
              <div className="flex justify-between text-sm">
                <span>Limit: 5,000</span>
                <span>19%</span>
              </div>
              <Progress value={19} className="h-2" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Usage Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Usage Trends</CardTitle>
          <CardDescription>Daily usage metrics over the last 7 days</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={usageData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="users" fill="#2E2A5A" name="Active Users" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  )
}
