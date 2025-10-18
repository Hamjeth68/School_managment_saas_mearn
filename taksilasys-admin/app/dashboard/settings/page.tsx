"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import {
  Settings,
  Shield,
  Bell,
  Mail,
  Database,
  Key,
  Users,
  Building2,
  CreditCard,
  Webhook,
  Lock,
  Save,
  AlertTriangle,
  CheckCircle
} from "lucide-react"
import { toast } from "sonner"

interface PlatformSettings {
  general: {
    platformName: string
    supportEmail: string
    maintenanceMode: boolean
    allowRegistration: boolean
    defaultTimezone: string
    defaultCurrency: string
    maxSchoolsPerTenant: number
  }
  security: {
    enforceSSL: boolean
    sessionTimeout: number
    maxLoginAttempts: number
    passwordMinLength: number
    requireMFA: boolean
    allowedDomains: string[]
  }
  notifications: {
    emailNotifications: boolean
    smsNotifications: boolean
    webhookNotifications: boolean
    slackIntegration: boolean
    systemAlerts: boolean
    billingAlerts: boolean
  }
  billing: {
    stripePublishableKey: string
    stripeSecretKey: string
    taxCalculation: boolean
    invoicePrefix: string
    gracePeriod: number
    latePaymentFee: number
  }
  api: {
    rateLimitPerHour: number
    enableDocumentation: boolean
    webhookRetries: number
    cachingEnabled: boolean
    loggingLevel: 'debug' | 'info' | 'warn' | 'error'
  }
}

const defaultSettings: PlatformSettings = {
  general: {
    platformName: "TaksilaSys",
    supportEmail: "support@taksilasys.com",
    maintenanceMode: false,
    allowRegistration: true,
    defaultTimezone: "UTC",
    defaultCurrency: "USD",
    maxSchoolsPerTenant: 1
  },
  security: {
    enforceSSL: true,
    sessionTimeout: 3600,
    maxLoginAttempts: 5,
    passwordMinLength: 8,
    requireMFA: false,
    allowedDomains: []
  },
  notifications: {
    emailNotifications: true,
    smsNotifications: false,
    webhookNotifications: true,
    slackIntegration: false,
    systemAlerts: true,
    billingAlerts: true
  },
  billing: {
    stripePublishableKey: "",
    stripeSecretKey: "",
    taxCalculation: true,
    invoicePrefix: "INV",
    gracePeriod: 7,
    latePaymentFee: 25
  },
  api: {
    rateLimitPerHour: 1000,
    enableDocumentation: true,
    webhookRetries: 3,
    cachingEnabled: true,
    loggingLevel: 'info'
  }
}

export default function SettingsPage() {
  const [settings, setSettings] = useState<PlatformSettings>(defaultSettings)
  const [loading, setLoading] = useState(false)
  const [activeTab, setActiveTab] = useState("general")
  const [hasChanges, setHasChanges] = useState(false)

  const handleSettingChange = (section: keyof PlatformSettings, key: string, value: any) => {
    setSettings(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [key]: value
      }
    }))
    setHasChanges(true)
  }

  const handleSaveSettings = async () => {
    try {
      setLoading(true)
      // TODO: Implement API call to save settings
      await new Promise(resolve => setTimeout(resolve, 1000)) // Mock API call
      toast.success("Settings saved successfully")
      setHasChanges(false)
    } catch (error) {
      toast.error("Failed to save settings")
    } finally {
      setLoading(false)
    }
  }

  const handleResetSettings = () => {
    setSettings(defaultSettings)
    setHasChanges(true)
    toast.info("Settings reset to defaults")
  }

  const testConnection = async (service: string) => {
    try {
      // Mock connection test
      await new Promise(resolve => setTimeout(resolve, 2000))
      toast.success(`${service} connection successful`)
    } catch (error) {
      toast.error(`${service} connection failed`)
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Platform Settings</h1>
          <p className="text-muted-foreground">
            Configure system settings and platform preferences
          </p>
        </div>
        <div className="flex items-center gap-2">
          {hasChanges && (
            <Badge variant="outline" className="text-orange-600">
              Unsaved Changes
            </Badge>
          )}
          <Button 
            onClick={handleSaveSettings} 
            disabled={!hasChanges || loading}
            className="flex items-center gap-2"
          >
            <Save className="h-4 w-4" />
            {loading ? "Saving..." : "Save Changes"}
          </Button>
        </div>
      </div>

      {/* Settings Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="general">General</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="billing">Billing</TabsTrigger>
          <TabsTrigger value="api">API & Integration</TabsTrigger>
        </TabsList>

        <TabsContent value="general" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="h-5 w-5" />
                General Settings
              </CardTitle>
              <CardDescription>
                Basic platform configuration and default settings
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="platformName">Platform Name</Label>
                  <Input
                    id="platformName"
                    value={settings.general.platformName}
                    onChange={(e) => handleSettingChange('general', 'platformName', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="supportEmail">Support Email</Label>
                  <Input
                    id="supportEmail"
                    type="email"
                    value={settings.general.supportEmail}
                    onChange={(e) => handleSettingChange('general', 'supportEmail', e.target.value)}
                  />
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="defaultTimezone">Default Timezone</Label>
                  <Select
                    value={settings.general.defaultTimezone}
                    onValueChange={(value) => handleSettingChange('general', 'defaultTimezone', value)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="UTC">UTC</SelectItem>
                      <SelectItem value="America/New_York">Eastern Time</SelectItem>
                      <SelectItem value="America/Los_Angeles">Pacific Time</SelectItem>
                      <SelectItem value="Europe/London">GMT</SelectItem>
                      <SelectItem value="Asia/Kolkata">IST</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="defaultCurrency">Default Currency</Label>
                  <Select
                    value={settings.general.defaultCurrency}
                    onValueChange={(value) => handleSettingChange('general', 'defaultCurrency', value)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="USD">USD</SelectItem>
                      <SelectItem value="EUR">EUR</SelectItem>
                      <SelectItem value="GBP">GBP</SelectItem>
                      <SelectItem value="INR">INR</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Maintenance Mode</Label>
                    <p className="text-sm text-muted-foreground">
                      Enable maintenance mode to restrict access
                    </p>
                  </div>
                  <Switch
                    checked={settings.general.maintenanceMode}
                    onCheckedChange={(checked) => handleSettingChange('general', 'maintenanceMode', checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Allow Registration</Label>
                    <p className="text-sm text-muted-foreground">
                      Allow new schools to register on the platform
                    </p>
                  </div>
                  <Switch
                    checked={settings.general.allowRegistration}
                    onCheckedChange={(checked) => handleSettingChange('general', 'allowRegistration', checked)}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                Security Settings
              </CardTitle>
              <CardDescription>
                Configure authentication, authorization, and security policies
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="sessionTimeout">Session Timeout (seconds)</Label>
                  <Input
                    id="sessionTimeout"
                    type="number"
                    value={settings.security.sessionTimeout}
                    onChange={(e) => handleSettingChange('security', 'sessionTimeout', parseInt(e.target.value))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="maxLoginAttempts">Max Login Attempts</Label>
                  <Input
                    id="maxLoginAttempts"
                    type="number"
                    value={settings.security.maxLoginAttempts}
                    onChange={(e) => handleSettingChange('security', 'maxLoginAttempts', parseInt(e.target.value))}
                  />
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Enforce SSL/HTTPS</Label>
                    <p className="text-sm text-muted-foreground">
                      Redirect all HTTP traffic to HTTPS
                    </p>
                  </div>
                  <Switch
                    checked={settings.security.enforceSSL}
                    onCheckedChange={(checked) => handleSettingChange('security', 'enforceSSL', checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Require Multi-Factor Authentication</Label>
                    <p className="text-sm text-muted-foreground">
                      Force MFA for all administrator accounts
                    </p>
                  </div>
                  <Switch
                    checked={settings.security.requireMFA}
                    onCheckedChange={(checked) => handleSettingChange('security', 'requireMFA', checked)}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Allowed Domains</Label>
                <Textarea
                  placeholder="Enter allowed domains, one per line (e.g., example.com)"
                  value={settings.security.allowedDomains.join('\n')}
                  onChange={(e) => handleSettingChange('security', 'allowedDomains', e.target.value.split('\n').filter(Boolean))}
                  rows={4}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="h-5 w-5" />
                Notification Settings
              </CardTitle>
              <CardDescription>
                Configure notification channels and alert preferences
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Email Notifications</Label>
                    <p className="text-sm text-muted-foreground">
                      Send notifications via email
                    </p>
                  </div>
                  <Switch
                    checked={settings.notifications.emailNotifications}
                    onCheckedChange={(checked) => handleSettingChange('notifications', 'emailNotifications', checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>SMS Notifications</Label>
                    <p className="text-sm text-muted-foreground">
                      Send critical alerts via SMS
                    </p>
                  </div>
                  <Switch
                    checked={settings.notifications.smsNotifications}
                    onCheckedChange={(checked) => handleSettingChange('notifications', 'smsNotifications', checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Webhook Notifications</Label>
                    <p className="text-sm text-muted-foreground">
                      Send events to configured webhooks
                    </p>
                  </div>
                  <Switch
                    checked={settings.notifications.webhookNotifications}
                    onCheckedChange={(checked) => handleSettingChange('notifications', 'webhookNotifications', checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>System Alerts</Label>
                    <p className="text-sm text-muted-foreground">
                      Alerts for system issues and maintenance
                    </p>
                  </div>
                  <Switch
                    checked={settings.notifications.systemAlerts}
                    onCheckedChange={(checked) => handleSettingChange('notifications', 'systemAlerts', checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Billing Alerts</Label>
                    <p className="text-sm text-muted-foreground">
                      Notifications for payment issues and renewals
                    </p>
                  </div>
                  <Switch
                    checked={settings.notifications.billingAlerts}
                    onCheckedChange={(checked) => handleSettingChange('notifications', 'billingAlerts', checked)}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="billing" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CreditCard className="h-5 w-5" />
                Billing & Payment Settings
              </CardTitle>
              <CardDescription>
                Configure payment processing and billing parameters
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="stripePublishableKey">Stripe Publishable Key</Label>
                  <Input
                    id="stripePublishableKey"
                    type="password"
                    value={settings.billing.stripePublishableKey}
                    onChange={(e) => handleSettingChange('billing', 'stripePublishableKey', e.target.value)}
                    placeholder="pk_..."
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="stripeSecretKey">Stripe Secret Key</Label>
                  <Input
                    id="stripeSecretKey"
                    type="password"
                    value={settings.billing.stripeSecretKey}
                    onChange={(e) => handleSettingChange('billing', 'stripeSecretKey', e.target.value)}
                    placeholder="sk_..."
                  />
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => testConnection("Stripe")}
                >
                  Test Connection
                </Button>
                <CheckCircle className="h-4 w-4 text-green-500" />
                <span className="text-sm text-green-600">Connected</span>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="invoicePrefix">Invoice Prefix</Label>
                  <Input
                    id="invoicePrefix"
                    value={settings.billing.invoicePrefix}
                    onChange={(e) => handleSettingChange('billing', 'invoicePrefix', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="gracePeriod">Grace Period (days)</Label>
                  <Input
                    id="gracePeriod"
                    type="number"
                    value={settings.billing.gracePeriod}
                    onChange={(e) => handleSettingChange('billing', 'gracePeriod', parseInt(e.target.value))}
                  />
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Tax Calculation</Label>
                  <p className="text-sm text-muted-foreground">
                    Automatically calculate taxes based on location
                  </p>
                </div>
                <Switch
                  checked={settings.billing.taxCalculation}
                  onCheckedChange={(checked) => handleSettingChange('billing', 'taxCalculation', checked)}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="api" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Webhook className="h-5 w-5" />
                API & Integration Settings
              </CardTitle>
              <CardDescription>
                Configure API limits, logging, and integration parameters
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="rateLimitPerHour">Rate Limit (per hour)</Label>
                  <Input
                    id="rateLimitPerHour"
                    type="number"
                    value={settings.api.rateLimitPerHour}
                    onChange={(e) => handleSettingChange('api', 'rateLimitPerHour', parseInt(e.target.value))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="webhookRetries">Webhook Retries</Label>
                  <Input
                    id="webhookRetries"
                    type="number"
                    value={settings.api.webhookRetries}
                    onChange={(e) => handleSettingChange('api', 'webhookRetries', parseInt(e.target.value))}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="loggingLevel">Logging Level</Label>
                <Select
                  value={settings.api.loggingLevel}
                  onValueChange={(value: any) => handleSettingChange('api', 'loggingLevel', value)}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="debug">Debug</SelectItem>
                    <SelectItem value="info">Info</SelectItem>
                    <SelectItem value="warn">Warning</SelectItem>
                    <SelectItem value="error">Error</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Enable API Documentation</Label>
                    <p className="text-sm text-muted-foreground">
                      Public API documentation endpoint
                    </p>
                  </div>
                  <Switch
                    checked={settings.api.enableDocumentation}
                    onCheckedChange={(checked) => handleSettingChange('api', 'enableDocumentation', checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Response Caching</Label>
                    <p className="text-sm text-muted-foreground">
                      Cache API responses for better performance
                    </p>
                  </div>
                  <Switch
                    checked={settings.api.cachingEnabled}
                    onCheckedChange={(checked) => handleSettingChange('api', 'cachingEnabled', checked)}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Danger Zone */}
      <Card className="border-red-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-red-600">
            <AlertTriangle className="h-5 w-5" />
            Danger Zone
          </CardTitle>
          <CardDescription>
            Irreversible and destructive actions
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium">Reset All Settings</h4>
              <p className="text-sm text-muted-foreground">
                Reset all platform settings to their default values
              </p>
            </div>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="destructive" size="sm">
                  Reset Settings
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Reset All Settings</AlertDialogTitle>
                  <AlertDialogDescription>
                    This will reset all platform settings to their default values. 
                    This action cannot be undone.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction onClick={handleResetSettings}>
                    Reset Settings
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}