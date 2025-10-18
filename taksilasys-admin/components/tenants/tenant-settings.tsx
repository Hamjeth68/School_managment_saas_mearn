"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { Globe, Palette, Shield, Trash2, Download, AlertTriangle } from "lucide-react"
import type { Tenant } from "@/lib/types"
import { Alert, AlertDescription } from "@/components/ui/alert"

interface TenantSettingsProps {
  tenant: Tenant
}

export function TenantSettings({ tenant }: TenantSettingsProps) {
  const [settings, setSettings] = useState(tenant.settings)

  return (
    <div className="space-y-6">
      {/* Domain Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Globe className="h-5 w-5" />
            Domain Settings
          </CardTitle>
          <CardDescription>Configure subdomain and custom domain for this tenant</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="subdomain">Subdomain</Label>
            <div className="flex">
              <Input id="subdomain" value={tenant.subdomain} className="rounded-r-none" readOnly />
              <div className="px-3 py-2 bg-muted border border-l-0 rounded-r-md text-sm text-muted-foreground">
                .taksilasys.com
              </div>
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="customDomain">Custom Domain</Label>
            <Input id="customDomain" value={tenant.customDomain || ""} placeholder="portal.yourschool.edu.in" />
            {tenant.customDomain && (
              <div className="flex items-center gap-2">
                <Badge className="bg-green-100 text-green-800">Verified</Badge>
                <span className="text-sm text-muted-foreground">SSL certificate active</span>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Theme & Branding */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Palette className="h-5 w-5" />
            Theme & Branding
          </CardTitle>
          <CardDescription>Customize the appearance of the tenant portal</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="theme">Theme Color</Label>
            <Select value={settings.theme} onValueChange={(value) => setSettings({ ...settings, theme: value })}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="blue">Blue</SelectItem>
                <SelectItem value="green">Green</SelectItem>
                <SelectItem value="purple">Purple</SelectItem>
                <SelectItem value="orange">Orange</SelectItem>
                <SelectItem value="red">Red</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Data & Privacy */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5" />
            Data & Privacy
          </CardTitle>
          <CardDescription>Configure data residency and privacy settings</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="dataResidency">Data Residency</Label>
            <Select
              value={settings.dataResidency}
              onValueChange={(value) => setSettings({ ...settings, dataResidency: value })}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="india">India</SelectItem>
                <SelectItem value="singapore">Singapore</SelectItem>
                <SelectItem value="us">United States</SelectItem>
                <SelectItem value="eu">European Union</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="slaLevel">SLA Level</Label>
            <Select
              value={settings.slaLevel}
              onValueChange={(value) => setSettings({ ...settings, slaLevel: value as any })}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="standard">Standard (99.5%)</SelectItem>
                <SelectItem value="premium">Premium (99.9%)</SelectItem>
                <SelectItem value="enterprise">Enterprise (99.95%)</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Data Export & Deletion */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Download className="h-5 w-5" />
            Data Management
          </CardTitle>
          <CardDescription>Export or delete tenant data</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium">Export All Data</div>
              <div className="text-sm text-muted-foreground">Download a complete backup of all tenant data</div>
            </div>
            <Button variant="outline">
              <Download className="mr-2 h-4 w-4" />
              Export
            </Button>
          </div>
          <Separator />
          <Alert>
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription>
              <strong>Danger Zone:</strong> The following actions are irreversible and will permanently delete all
              tenant data.
            </AlertDescription>
          </Alert>
          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium text-red-600">Delete Tenant</div>
              <div className="text-sm text-muted-foreground">
                Permanently delete this tenant and all associated data
              </div>
            </div>
            <Button variant="destructive">
              <Trash2 className="mr-2 h-4 w-4" />
              Delete
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Save Changes */}
      <div className="flex justify-end">
        <Button>Save Changes</Button>
      </div>
    </div>
  )
}
