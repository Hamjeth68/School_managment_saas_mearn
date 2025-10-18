"use client";
import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { 
  Bell, 
  Mail, 
  MessageSquare, 
  Phone,
  Send,
  Clock,
  CheckCircle,
  AlertTriangle,
  Users,
  Settings,
  Smartphone,
  Calendar
} from "lucide-react";

interface NotificationRule {
  id: string;
  name: string;
  trigger: "absent" | "late" | "early_dismissal" | "pattern";
  enabled: boolean;
  channels: ("email" | "sms" | "app" | "call")[];
  delay: number; // minutes
  conditions: {
    consecutiveDays?: number;
    timeThreshold?: string;
    subjects?: string[];
  };
}

interface NotificationHistory {
  id: string;
  studentId: string;
  studentName: string;
  parentName: string;
  type: "absent" | "late" | "early_dismissal" | "pattern";
  channel: "email" | "sms" | "app" | "call";
  status: "sent" | "delivered" | "read" | "failed";
  timestamp: Date;
  message: string;
}

export function ParentNotifications() {
  const [notificationRules, setNotificationRules] = useState<NotificationRule[]>([
    {
      id: "rule-1",
      name: "Immediate Absence Alert",
      trigger: "absent",
      enabled: true,
      channels: ["email", "sms"],
      delay: 30,
      conditions: {}
    },
    {
      id: "rule-2",
      name: "Late Arrival Notification",
      trigger: "late",
      enabled: true,
      channels: ["app"],
      delay: 0,
      conditions: { timeThreshold: "09:15" }
    },
    {
      id: "rule-3",
      name: "Attendance Pattern Alert",
      trigger: "pattern",
      enabled: false,
      channels: ["email", "call"],
      delay: 60,
      conditions: { consecutiveDays: 3 }
    }
  ]);

  const [notificationHistory, setNotificationHistory] = useState<NotificationHistory[]>([
    {
      id: "notif-1",
      studentId: "s001",
      studentName: "John Doe",
      parentName: "Jane Doe",
      type: "absent",
      channel: "email",
      status: "delivered",
      timestamp: new Date(Date.now() - 1800000),
      message: "Your child John Doe was marked absent from Mathematics class today."
    },
    {
      id: "notif-2",
      studentId: "s002",
      studentName: "Sarah Wilson",
      parentName: "Mike Wilson",
      type: "late",
      channel: "sms",
      status: "read",
      timestamp: new Date(Date.now() - 3600000),
      message: "Sarah Wilson arrived late to school today at 9:25 AM."
    },
    {
      id: "notif-3",
      studentId: "s003",
      studentName: "Alex Johnson",
      parentName: "Lisa Johnson",
      type: "pattern",
      channel: "call",
      status: "failed",
      timestamp: new Date(Date.now() - 7200000),
      message: "Alex Johnson has been absent for 3 consecutive days. Please contact the school."
    }
  ]);

  const [isRuleDialogOpen, setIsRuleDialogOpen] = useState(false);
  const [editingRule, setEditingRule] = useState<Partial<NotificationRule>>({});
  const [testNotification, setTestNotification] = useState({
    recipient: "",
    channel: "email" as const,
    message: ""
  });

  // Simulate real-time notification updates
  useEffect(() => {
    const interval = setInterval(() => {
      // Randomly add new notifications
      if (Math.random() > 0.9) {
        const newNotification: NotificationHistory = {
          id: `notif-${Date.now()}`,
          studentId: `s${Math.floor(Math.random() * 100)}`,
          studentName: `Student ${Math.floor(Math.random() * 100)}`,
          parentName: `Parent ${Math.floor(Math.random() * 100)}`,
          type: ["absent", "late", "early_dismissal"][Math.floor(Math.random() * 3)] as any,
          channel: ["email", "sms", "app"][Math.floor(Math.random() * 3)] as any,
          status: ["sent", "delivered", "read"][Math.floor(Math.random() * 3)] as any,
          timestamp: new Date(),
          message: "Automated attendance notification"
        };
        setNotificationHistory(prev => [newNotification, ...prev.slice(0, 19)]);
      }
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  const getChannelIcon = (channel: string) => {
    switch (channel) {
      case "email": return <Mail className="h-4 w-4" />;
      case "sms": return <MessageSquare className="h-4 w-4" />;
      case "app": return <Smartphone className="h-4 w-4" />;
      case "call": return <Phone className="h-4 w-4" />;
      default: return <Bell className="h-4 w-4" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "sent": return "bg-blue-100 text-blue-800";
      case "delivered": return "bg-green-100 text-green-800";
      case "read": return "bg-purple-100 text-purple-800";
      case "failed": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "sent": return <Send className="h-4 w-4" />;
      case "delivered": return <CheckCircle className="h-4 w-4" />;
      case "read": return <CheckCircle className="h-4 w-4" />;
      case "failed": return <AlertTriangle className="h-4 w-4" />;
      default: return <Clock className="h-4 w-4" />;
    }
  };

  const handleRuleToggle = (ruleId: string, enabled: boolean) => {
    setNotificationRules(prev => 
      prev.map(rule => rule.id === ruleId ? { ...rule, enabled } : rule)
    );
  };

  const handleSendTestNotification = () => {
    const newNotification: NotificationHistory = {
      id: `test-${Date.now()}`,
      studentId: "test",
      studentName: "Test Student",
      parentName: testNotification.recipient,
      type: "absent",
      channel: testNotification.channel,
      status: "sent",
      timestamp: new Date(),
      message: testNotification.message || "Test notification from attendance system"
    };
    setNotificationHistory(prev => [newNotification, ...prev]);
    setTestNotification({ recipient: "", channel: "email", message: "" });
  };

  return (
    <div className="space-y-4">
      {/* Notification Rules */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center">
                <Settings className="mr-2 h-5 w-5" />
                Notification Rules
              </CardTitle>
              <CardDescription>Configure automated parent notifications</CardDescription>
            </div>
            <Dialog open={isRuleDialogOpen} onOpenChange={setIsRuleDialogOpen}>
              <DialogTrigger asChild>
                <Button size="sm">
                  <Bell className="mr-2 h-4 w-4" />
                  Add Rule
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Create Notification Rule</DialogTitle>
                  <DialogDescription>Set up automated parent notifications</DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="rule-name">Rule Name</Label>
                    <Input
                      id="rule-name"
                      placeholder="Enter rule name"
                      value={editingRule.name || ""}
                      onChange={(e) => setEditingRule({ ...editingRule, name: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="trigger">Trigger Event</Label>
                    <Select value={editingRule.trigger} onValueChange={(value: any) => setEditingRule({ ...editingRule, trigger: value })}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select trigger" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="absent">Student Absent</SelectItem>
                        <SelectItem value="late">Late Arrival</SelectItem>
                        <SelectItem value="early_dismissal">Early Dismissal</SelectItem>
                        <SelectItem value="pattern">Attendance Pattern</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex space-x-2">
                    <Button variant="outline" onClick={() => setIsRuleDialogOpen(false)}>Cancel</Button>
                    <Button onClick={() => setIsRuleDialogOpen(false)}>Create Rule</Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {notificationRules.map((rule) => (
              <div key={rule.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center space-x-4">
                  <Switch
                    checked={rule.enabled}
                    onCheckedChange={(enabled) => handleRuleToggle(rule.id, enabled)}
                  />
                  <div>
                    <h3 className="font-medium">{rule.name}</h3>
                    <p className="text-sm text-muted-foreground">
                      Trigger: {rule.trigger} • Delay: {rule.delay}min • Channels: {rule.channels.join(", ")}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  {rule.channels.map((channel) => (
                    <Badge key={channel} variant="outline">
                      {getChannelIcon(channel)}
                      <span className="ml-1">{channel}</span>
                    </Badge>
                  ))}
                  <Button variant="ghost" size="sm">
                    <Settings className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Test Notifications */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Send className="mr-2 h-5 w-5" />
            Test Notifications
          </CardTitle>
          <CardDescription>Send test notifications to verify setup</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            <div>
              <Label htmlFor="recipient">Recipient</Label>
              <Input
                id="recipient"
                placeholder="Parent name or contact"
                value={testNotification.recipient}
                onChange={(e) => setTestNotification({ ...testNotification, recipient: e.target.value })}
              />
            </div>
            <div>
              <Label htmlFor="channel">Channel</Label>
              <Select value={testNotification.channel} onValueChange={(value: any) => setTestNotification({ ...testNotification, channel: value })}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="email">Email</SelectItem>
                  <SelectItem value="sms">SMS</SelectItem>
                  <SelectItem value="app">Mobile App</SelectItem>
                  <SelectItem value="call">Phone Call</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-end">
              <Button onClick={handleSendTestNotification} className="w-full">
                <Send className="mr-2 h-4 w-4" />
                Send Test
              </Button>
            </div>
          </div>
          <div className="mt-4">
            <Label htmlFor="message">Custom Message</Label>
            <Textarea
              id="message"
              placeholder="Enter custom test message..."
              value={testNotification.message}
              onChange={(e) => setTestNotification({ ...testNotification, message: e.target.value })}
            />
          </div>
        </CardContent>
      </Card>

      {/* Notification History */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Calendar className="mr-2 h-5 w-5" />
            Notification History
          </CardTitle>
          <CardDescription>Recent parent notifications sent</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {notificationHistory.map((notification) => (
              <div key={notification.id} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center space-x-3">
                  {getChannelIcon(notification.channel)}
                  <div>
                    <p className="font-medium text-sm">{notification.studentName}</p>
                    <p className="text-xs text-muted-foreground">
                      To: {notification.parentName} • {notification.timestamp.toLocaleString()}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">{notification.message}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge className={getStatusColor(notification.status)} variant="outline">
                    {getStatusIcon(notification.status)}
                    <span className="ml-1">{notification.status}</span>
                  </Badge>
                  <Badge variant="outline">
                    {notification.type}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Statistics */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Users className="mr-2 h-5 w-5" />
            Notification Statistics
          </CardTitle>
          <CardDescription>Parent notification metrics</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <div className="text-center p-3 bg-blue-50 rounded-lg border border-blue-200">
              <div className="text-2xl font-bold text-blue-700">342</div>
              <div className="text-sm text-blue-600">Notifications Sent Today</div>
            </div>
            <div className="text-center p-3 bg-green-50 rounded-lg border border-green-200">
              <div className="text-2xl font-bold text-green-700">94.2%</div>
              <div className="text-sm text-green-600">Delivery Success Rate</div>
            </div>
            <div className="text-center p-3 bg-purple-50 rounded-lg border border-purple-200">
              <div className="text-2xl font-bold text-purple-700">78%</div>
              <div className="text-sm text-purple-600">Parent Read Rate</div>
            </div>
            <div className="text-center p-3 bg-orange-50 rounded-lg border border-orange-200">
              <div className="text-2xl font-bold text-orange-700">2.3min</div>
              <div className="text-sm text-orange-600">Avg Response Time</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
