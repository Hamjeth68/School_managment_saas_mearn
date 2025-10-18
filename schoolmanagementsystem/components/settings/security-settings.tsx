"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { Shield, Save, KeyRound } from "lucide-react"

export function SecuritySettings() {
  const [security, setSecurity] = useState({
    twoFactorAuth: false,
    sessionTimeout: "30",
    passwordPolicy: "medium",
    loginAlerts: true,
    allowedIPs: "",
    ssoGoogle: false,
    ssoAzureAD: false,
    ssoOkta: false,
  })

  const handleSave = () => {
    console.log("[v0] Saved Security Settings:", security)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-serif font-bold text-foreground">Security Settings</h1>
          <p className="text-muted-foreground">Control authentication, sessions, and access policies</p>
        </div>
        <Button onClick={handleSave}>
          <Save className="h-4 w-4 mr-2" />
          Save Changes
        </Button>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Shield className="h-5 w-5" />
            <div>
              <CardTitle>Authentication</CardTitle>
              <CardDescription>Strengthen access and protect users</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="twofa">Two-Factor Authentication</Label>
              <p className="text-sm text-muted-foreground">Require 2FA for all staff accounts</p>
            </div>
            <Switch
              id="twofa"
              checked={security.twoFactorAuth}
              onCheckedChange={(v) => setSecurity((s) => ({ ...s, twoFactorAuth: v }))}
            />
          </div>

          <Separator />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="sessionTimeout">Session Timeout</Label>
              <Select
                value={security.sessionTimeout}
                onValueChange={(v) => setSecurity((s) => ({ ...s, sessionTimeout: v }))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="15">15 minutes</SelectItem>
                  <SelectItem value="30">30 minutes</SelectItem>
                  <SelectItem value="60">1 hour</SelectItem>
                  <SelectItem value="120">2 hours</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="passwordPolicy">Password Policy</Label>
              <Select
                value={security.passwordPolicy}
                onValueChange={(v) => setSecurity((s) => ({ ...s, passwordPolicy: v }))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">Low (6+ chars)</SelectItem>
                  <SelectItem value="medium">Medium (8+, mixed case)</SelectItem>
                  <SelectItem value="high">High (12+, mixed, numbers, symbols)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="allowedIPs">Allowed IPs (comma-separated)</Label>
              <Input
                id="allowedIPs"
                placeholder="e.g. 10.0.0.0/24, 203.0.113.1"
                value={security.allowedIPs}
                onChange={(e) => setSecurity((s) => ({ ...s, allowedIPs: e.target.value }))}
              />
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="loginAlerts">Login Alerts</Label>
              <p className="text-sm text-muted-foreground">Notify admins of unusual login activity</p>
            </div>
            <Switch
              id="loginAlerts"
              checked={security.loginAlerts}
              onCheckedChange={(v) => setSecurity((s) => ({ ...s, loginAlerts: v }))}
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <KeyRound className="h-5 w-5" />
            <div>
              <CardTitle>Single Sign-On (SSO)</CardTitle>
              <CardDescription>Enable SSO providers for staff users</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <Label>Google Workspace</Label>
              <p className="text-sm text-muted-foreground">Login with Google accounts</p>
            </div>
            <Switch
              checked={security.ssoGoogle}
              onCheckedChange={(v) => setSecurity((s) => ({ ...s, ssoGoogle: v }))}
            />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <Label>Azure AD</Label>
              <p className="text-sm text-muted-foreground">Microsoft Entra ID</p>
            </div>
            <Switch
              checked={security.ssoAzureAD}
              onCheckedChange={(v) => setSecurity((s) => ({ ...s, ssoAzureAD: v }))}
            />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <Label>Okta</Label>
              <p className="text-sm text-muted-foreground">Okta SSO</p>
            </div>
            <Switch checked={security.ssoOkta} onCheckedChange={(v) => setSecurity((s) => ({ ...s, ssoOkta: v }))} />
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
