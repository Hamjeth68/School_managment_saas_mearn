"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Switch } from "@/components/ui/switch"
import { Progress } from "@/components/ui/progress"
import { 
  Smartphone, 
  Tablet,
  Monitor,
  Download,
  Upload,
  QrCode,
  CreditCard,
  Bell,
  User,
  Settings,
  Eye,
  Edit,
  Share2,
  RefreshCw,
  Calendar,
  Receipt,
  DollarSign,
  Users,
  TrendingUp,
  BarChart3,
  Shield,
  Zap,
  Globe,
  Wifi,
  WifiOff,
  CheckCircle,
  AlertTriangle,
  Clock,
  Star
} from "lucide-react"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"

interface MobileAppFeature {
  id: string
  name: string
  description: string
  category: "payment" | "notification" | "reporting" | "security" | "utility"
  status: "active" | "inactive" | "development"
  usage: number
  rating: number
  lastUpdated: Date
}

interface AppAnalytics {
  totalUsers: number
  activeUsers: number
  dailyTransactions: number
  averageRating: number
  downloadCount: number
  crashRate: number
  retentionRate: number
}

interface NotificationTemplate {
  id: string
  title: string
  type: "payment_due" | "payment_success" | "fee_update" | "reminder" | "alert"
  message: string
  isActive: boolean
  deliveryRate: number
  openRate: number
}

export function FeeMobileInterface() {
  const [selectedPlatform, setSelectedPlatform] = useState("android")
  const [isPreviewOpen, setIsPreviewOpen] = useState(false)

  // Mock data
  const appFeatures: MobileAppFeature[] = [
    {
      id: "feat_001",
      name: "Quick Payment",
      description: "One-tap fee payment with saved payment methods",
      category: "payment",
      status: "active",
      usage: 89.5,
      rating: 4.7,
      lastUpdated: new Date("2024-08-25")
    },
    {
      id: "feat_002",
      name: "Fee Calculator",
      description: "Calculate fees with discounts and late charges",
      category: "utility",
      status: "active",
      usage: 76.2,
      rating: 4.5,
      lastUpdated: new Date("2024-08-20")
    },
    {
      id: "feat_003",
      name: "Payment History",
      description: "View detailed payment history and receipts",
      category: "reporting",
      status: "active",
      usage: 92.1,
      rating: 4.8,
      lastUpdated: new Date("2024-08-28")
    },
    {
      id: "feat_004",
      name: "Push Notifications",
      description: "Real-time payment reminders and updates",
      category: "notification",
      status: "active",
      usage: 95.3,
      rating: 4.6,
      lastUpdated: new Date("2024-08-29")
    },
    {
      id: "feat_005",
      name: "Biometric Security",
      description: "Fingerprint and face recognition for secure access",
      category: "security",
      status: "development",
      usage: 0,
      rating: 0,
      lastUpdated: new Date("2024-08-29")
    }
  ]

  const appAnalytics: AppAnalytics = {
    totalUsers: 2450,
    activeUsers: 1876,
    dailyTransactions: 156,
    averageRating: 4.6,
    downloadCount: 3200,
    crashRate: 0.8,
    retentionRate: 78.5
  }

  const notificationTemplates: NotificationTemplate[] = [
    {
      id: "notif_001",
      title: "Fee Payment Due",
      type: "payment_due",
      message: "Your fee payment of ₹{amount} is due on {date}. Pay now to avoid late charges.",
      isActive: true,
      deliveryRate: 98.5,
      openRate: 76.3
    },
    {
      id: "notif_002",
      title: "Payment Successful",
      type: "payment_success",
      message: "Payment of ₹{amount} received successfully. Receipt: {receipt_id}",
      isActive: true,
      deliveryRate: 99.2,
      openRate: 89.7
    },
    {
      id: "notif_003",
      title: "Fee Structure Updated",
      type: "fee_update",
      message: "Fee structure has been updated for the new academic year. View details in app.",
      isActive: true,
      deliveryRate: 97.8,
      openRate: 65.4
    }
  ]

  const getStatusBadge = (status: string) => {
    const variants: Record<string, any> = {
      active: "default",
      inactive: "secondary",
      development: "outline"
    }
    const colors: Record<string, string> = {
      active: "text-green-600",
      inactive: "text-gray-600",
      development: "text-yellow-600"
    }
    return <Badge variant={variants[status]} className={colors[status]}>{status.toUpperCase()}</Badge>
  }

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "payment": return <CreditCard className="h-4 w-4 text-green-600" />
      case "notification": return <Bell className="h-4 w-4 text-blue-600" />
      case "reporting": return <BarChart3 className="h-4 w-4 text-purple-600" />
      case "security": return <Shield className="h-4 w-4 text-red-600" />
      case "utility": return <Settings className="h-4 w-4 text-gray-600" />
      default: return <Smartphone className="h-4 w-4 text-gray-600" />
    }
  }

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star 
        key={i} 
        className={`h-3 w-3 ${i < Math.floor(rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} 
      />
    ))
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold flex items-center">
            <Smartphone className="mr-3 h-8 w-8 text-blue-600" />
            Fee Mobile App Interface
          </h1>
          <p className="text-muted-foreground">Manage mobile app features and user experience</p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Download APK
          </Button>
          <Button variant="outline">
            <QrCode className="mr-2 h-4 w-4" />
            Generate QR
          </Button>
          <Dialog open={isPreviewOpen} onOpenChange={setIsPreviewOpen}>
            <DialogTrigger asChild>
              <Button>
                <Eye className="mr-2 h-4 w-4" />
                Preview App
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle>Mobile App Preview</DialogTitle>
                <DialogDescription>Preview the mobile app interface</DialogDescription>
              </DialogHeader>
              <div className="bg-gray-100 rounded-lg p-4 mx-auto" style={{ width: '280px', height: '500px' }}>
                <div className="bg-white rounded-lg h-full p-4 shadow-lg">
                  <div className="text-center mb-4">
                    <h3 className="font-bold text-lg">School Fee App</h3>
                    <p className="text-sm text-gray-600">Welcome back, Parent!</p>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="bg-blue-50 p-3 rounded border-l-4 border-blue-400">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium">Pending Payment</span>
                        <span className="font-bold text-blue-600">₹15,000</span>
                      </div>
                      <p className="text-xs text-gray-600">Due: Sep 5, 2024</p>
                    </div>
                    
                    <Button className="w-full">
                      <CreditCard className="mr-2 h-4 w-4" />
                      Pay Now
                    </Button>
                    
                    <div className="grid grid-cols-2 gap-2">
                      <Button variant="outline" size="sm">
                        <Receipt className="mr-1 h-3 w-3" />
                        History
                      </Button>
                      <Button variant="outline" size="sm">
                        <BarChart3 className="mr-1 h-3 w-3" />
                        Reports
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
              <DialogFooter>
                <Button onClick={() => setIsPreviewOpen(false)}>Close</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* App Analytics Overview */}
      <div className="grid grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Users</p>
                <p className="text-3xl font-bold">{appAnalytics.totalUsers.toLocaleString()}</p>
              </div>
              <Users className="h-8 w-8 text-blue-600" />
            </div>
            <div className="text-xs text-green-600 mt-2">+12% from last month</div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Daily Transactions</p>
                <p className="text-3xl font-bold">{appAnalytics.dailyTransactions}</p>
              </div>
              <TrendingUp className="h-8 w-8 text-green-600" />
            </div>
            <div className="text-xs text-green-600 mt-2">+8% from yesterday</div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">App Rating</p>
                <p className="text-3xl font-bold">{appAnalytics.averageRating}</p>
              </div>
              <Star className="h-8 w-8 text-yellow-500" />
            </div>
            <div className="flex mt-2">
              {renderStars(appAnalytics.averageRating)}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Retention Rate</p>
                <p className="text-3xl font-bold">{appAnalytics.retentionRate}%</p>
              </div>
              <RefreshCw className="h-8 w-8 text-purple-600" />
            </div>
            <div className="text-xs text-green-600 mt-2">Above industry avg</div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="features" className="space-y-4">
        <TabsList>
          <TabsTrigger value="features">App Features</TabsTrigger>
          <TabsTrigger value="notifications">Push Notifications</TabsTrigger>
          <TabsTrigger value="analytics">Usage Analytics</TabsTrigger>
          <TabsTrigger value="settings">App Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="features" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Mobile App Features</CardTitle>
              <CardDescription>Manage and monitor app functionality</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {appFeatures.map((feature) => (
                  <div key={feature.id} className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        {getCategoryIcon(feature.category)}
                        <div>
                          <h4 className="font-medium">{feature.name}</h4>
                          <p className="text-sm text-muted-foreground">{feature.description}</p>
                        </div>
                        {getStatusBadge(feature.status)}
                        <Badge variant="outline">{feature.category}</Badge>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Switch checked={feature.status === 'active'} />
                        <Button size="sm" variant="outline">
                          <Edit className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-4 gap-4 text-sm">
                      <div>
                        <span className="font-medium">Usage:</span>
                        <div className="flex items-center space-x-2">
                          <Progress value={feature.usage} className="flex-1" />
                          <span className="text-blue-600">{feature.usage}%</span>
                        </div>
                      </div>
                      <div>
                        <span className="font-medium">Rating:</span>
                        <div className="flex items-center space-x-1">
                          {renderStars(feature.rating)}
                          <span className="text-yellow-600">{feature.rating}</span>
                        </div>
                      </div>
                      <div>
                        <span className="font-medium">Category:</span>
                        <div className="text-muted-foreground capitalize">{feature.category}</div>
                      </div>
                      <div>
                        <span className="font-medium">Last Updated:</span>
                        <div className="text-muted-foreground">
                          {feature.lastUpdated.toLocaleDateString()}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Push Notification Templates</CardTitle>
              <CardDescription>Manage automated notification messages</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {notificationTemplates.map((template) => (
                  <div key={template.id} className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <Bell className="h-5 w-5 text-blue-600" />
                        <div>
                          <h4 className="font-medium">{template.title}</h4>
                          <p className="text-sm text-muted-foreground">{template.message}</p>
                        </div>
                        <Badge variant="outline">{template.type.replace('_', ' ')}</Badge>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Switch checked={template.isActive} />
                        <Button size="sm" variant="outline">
                          <Edit className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div>
                        <span className="font-medium">Delivery Rate:</span>
                        <div className="flex items-center space-x-2">
                          <Progress value={template.deliveryRate} className="flex-1" />
                          <span className="text-green-600">{template.deliveryRate}%</span>
                        </div>
                      </div>
                      <div>
                        <span className="font-medium">Open Rate:</span>
                        <div className="flex items-center space-x-2">
                          <Progress value={template.openRate} className="flex-1" />
                          <span className="text-blue-600">{template.openRate}%</span>
                        </div>
                      </div>
                      <div>
                        <span className="font-medium">Status:</span>
                        <div className={template.isActive ? "text-green-600" : "text-red-600"}>
                          {template.isActive ? "Active" : "Inactive"}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          <div className="grid grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>User Engagement</CardTitle>
                <CardDescription>App usage and engagement metrics</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Active Users</span>
                    <span className="font-bold">{appAnalytics.activeUsers}</span>
                  </div>
                  <Progress value={(appAnalytics.activeUsers / appAnalytics.totalUsers) * 100} />
                  
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Retention Rate</span>
                    <span className="font-bold text-green-600">{appAnalytics.retentionRate}%</span>
                  </div>
                  <Progress value={appAnalytics.retentionRate} />
                  
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Crash Rate</span>
                    <span className="font-bold text-red-600">{appAnalytics.crashRate}%</span>
                  </div>
                  <Progress value={appAnalytics.crashRate} />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Platform Distribution</CardTitle>
                <CardDescription>Usage across different platforms</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 border rounded">
                    <div className="flex items-center space-x-3">
                      <Smartphone className="h-5 w-5 text-green-600" />
                      <span>Android</span>
                    </div>
                    <div className="text-right">
                      <div className="font-bold">68%</div>
                      <div className="text-sm text-muted-foreground">1,666 users</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 border rounded">
                    <div className="flex items-center space-x-3">
                      <Smartphone className="h-5 w-5 text-blue-600" />
                      <span>iOS</span>
                    </div>
                    <div className="text-right">
                      <div className="font-bold">32%</div>
                      <div className="text-sm text-muted-foreground">784 users</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Feature Usage Statistics</CardTitle>
              <CardDescription>Most and least used app features</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Feature</TableHead>
                    <TableHead>Usage Rate</TableHead>
                    <TableHead>User Rating</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {appFeatures
                    .sort((a, b) => b.usage - a.usage)
                    .map((feature) => (
                      <TableRow key={feature.id}>
                        <TableCell className="font-medium">{feature.name}</TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            <Progress value={feature.usage} className="w-16" />
                            <span className="text-sm">{feature.usage}%</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-1">
                            {renderStars(feature.rating)}
                            <span className="text-sm ml-1">{feature.rating}</span>
                          </div>
                        </TableCell>
                        <TableCell className="capitalize">{feature.category}</TableCell>
                        <TableCell>{getStatusBadge(feature.status)}</TableCell>
                      </TableRow>
                    ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="settings" className="space-y-6">
          <div className="grid grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>App Configuration</CardTitle>
                <CardDescription>Global app settings and preferences</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-2">
                  <Switch defaultChecked />
                  <Label>Enable push notifications</Label>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Switch defaultChecked />
                  <Label>Allow offline payments</Label>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Switch />
                  <Label>Enable biometric authentication</Label>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Switch defaultChecked />
                  <Label>Auto-sync payment data</Label>
                </div>
                
                <div>
                  <Label>App Theme</Label>
                  <Select defaultValue="auto">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="light">Light</SelectItem>
                      <SelectItem value="dark">Dark</SelectItem>
                      <SelectItem value="auto">Auto</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Security Settings</CardTitle>
                <CardDescription>App security and privacy configuration</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label>Session timeout (minutes)</Label>
                  <Input type="number" defaultValue="30" />
                </div>
                
                <div>
                  <Label>Maximum login attempts</Label>
                  <Input type="number" defaultValue="3" />
                </div>
                
                <div className="flex items-center space-x-2">
                  <Switch defaultChecked />
                  <Label>Require PIN for payments</Label>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Switch defaultChecked />
                  <Label>Enable data encryption</Label>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Switch />
                  <Label>Allow screenshot capture</Label>
                </div>
              </CardContent>
            </Card>
          </div>
          
          <Card>
            <CardHeader>
              <CardTitle>App Updates & Maintenance</CardTitle>
              <CardDescription>Version control and maintenance settings</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <Label>Current Version</Label>
                  <Input value="2.1.4" readOnly />
                </div>
                <div>
                  <Label>Minimum Supported Version</Label>
                  <Input value="2.0.0" />
                </div>
                <div>
                  <Label>Force Update Version</Label>
                  <Input value="2.1.0" />
                </div>
              </div>
              
              <div className="flex justify-between items-center mt-6">
                <div className="flex items-center space-x-2">
                  <Switch />
                  <Label>Enable automatic updates</Label>
                </div>
                <Button>
                  <Upload className="mr-2 h-4 w-4" />
                  Deploy Update
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
