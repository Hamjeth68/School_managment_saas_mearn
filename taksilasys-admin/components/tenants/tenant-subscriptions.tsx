"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CreditCard, DollarSign } from "lucide-react"

interface TenantSubscriptionsProps {
  tenantId: string
}

export function TenantSubscriptions({ tenantId }: TenantSubscriptionsProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CreditCard className="h-5 w-5" />
            Current Subscription
          </CardTitle>
          <CardDescription>Active subscription details and billing information</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Plan</span>
            <Badge variant="outline">Professional</Badge>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Status</span>
            <Badge className="bg-green-100 text-green-800">Active</Badge>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Amount</span>
            <span className="font-medium">₹2,999/month</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Next Billing</span>
            <span className="font-medium">Jan 15, 2024</span>
          </div>
          <Button variant="outline" className="w-full bg-transparent">
            View Invoice Preview
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <DollarSign className="h-5 w-5" />
            Add-ons & Usage
          </CardTitle>
          <CardDescription>Additional services and usage-based billing</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm">Extra Storage (50GB)</span>
              <span className="text-sm font-medium">₹500/month</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm">SMS Credits (10,000)</span>
              <span className="text-sm font-medium">₹200/month</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm">API Calls Overage</span>
              <span className="text-sm font-medium">₹150</span>
            </div>
          </div>
          <div className="pt-3 border-t">
            <div className="flex items-center justify-between font-medium">
              <span>Total Monthly</span>
              <span>₹3,849</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
