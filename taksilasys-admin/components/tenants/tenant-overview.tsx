"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import type { Tenant } from "@/lib/types"
import { Users, Crown, Calendar, TrendingUp, AlertTriangle, CheckCircle } from "lucide-react"
import { format } from "date-fns"
import { Progress } from "@/components/ui/progress"

interface TenantOverviewProps {
  tenant: Tenant
}

export function TenantOverview({ tenant }: TenantOverviewProps) {
  const storagePercentage = (tenant.storageUsedGB / tenant.storageQuotaGB) * 100

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {/* Plan & Limits */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Crown className="h-5 w-5" />
            Plan & Limits
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Current Plan</span>
            <Badge variant="outline" className="capitalize">
              {tenant.plan}
            </Badge>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Storage Usage</span>
              <span>
                {tenant.storageUsedGB.toFixed(1)} / {tenant.storageQuotaGB} GB
              </span>
            </div>
            <Progress value={storagePercentage} className="h-2" />
            {storagePercentage > 80 && (
              <div className="flex items-center gap-2 text-sm text-orange-600">
                <AlertTriangle className="h-4 w-4" />
                Storage usage is high
              </div>
            )}
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">SLA Level</span>
            <Badge variant="secondary" className="capitalize">
              {tenant.settings.slaLevel}
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* Owner Information */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5" />
            Owner Information
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <div className="font-medium">{tenant.ownerEmail}</div>
            <div className="text-sm text-muted-foreground">Primary Owner</div>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle className="h-4 w-4 text-green-500" />
            <span className="text-sm">Email verified</span>
          </div>
          <Button variant="outline" size="sm" className="w-full bg-transparent">
            Contact Owner
          </Button>
        </CardContent>
      </Card>

      {/* Timeline */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Timeline
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <div>
                <div className="text-sm font-medium">Account Created</div>
                <div className="text-xs text-muted-foreground">
                  {format(new Date(tenant.createdAt), "MMM dd, yyyy 'at' HH:mm")}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <div>
                <div className="text-sm font-medium">Last Updated</div>
                <div className="text-xs text-muted-foreground">
                  {format(new Date(tenant.updatedAt), "MMM dd, yyyy 'at' HH:mm")}
                </div>
              </div>
            </div>
            {tenant.status === "trial" && (
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                <div>
                  <div className="text-sm font-medium">Trial Period</div>
                  <div className="text-xs text-muted-foreground">Expires in 14 days</div>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Recent Activity */}
      <Card className="md:col-span-2 lg:col-span-3">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Recent Activity
          </CardTitle>
          <CardDescription>Latest activities and changes for this tenant</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center gap-4 p-3 border rounded-lg">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <div className="flex-1">
                <div className="text-sm font-medium">User login spike detected</div>
                <div className="text-xs text-muted-foreground">Monthly active users increased by 15% - 2 hours ago</div>
              </div>
              <Badge variant="secondary">Growth</Badge>
            </div>
            <div className="flex items-center gap-4 p-3 border rounded-lg">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <div className="flex-1">
                <div className="text-sm font-medium">Storage usage updated</div>
                <div className="text-xs text-muted-foreground">
                  Storage increased to {tenant.storageUsedGB.toFixed(1)} GB - 6 hours ago
                </div>
              </div>
              <Badge variant="outline">System</Badge>
            </div>
            <div className="flex items-center gap-4 p-3 border rounded-lg">
              <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
              <div className="flex-1">
                <div className="text-sm font-medium">Theme customization</div>
                <div className="text-xs text-muted-foreground">Tenant updated their theme settings - 1 day ago</div>
              </div>
              <Badge variant="outline">Config</Badge>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
