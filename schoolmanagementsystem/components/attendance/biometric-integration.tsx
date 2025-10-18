"use client";
import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { 
  Fingerprint, 
  Eye, 
  Scan, 
  CheckCircle, 
  XCircle,
  AlertTriangle,
  Settings,
  Users,
  Clock,
  Shield,
  Zap
} from "lucide-react";

interface BiometricDevice {
  id: string;
  name: string;
  type: "fingerprint" | "face" | "iris" | "palm";
  status: "online" | "offline" | "scanning" | "error";
  location: string;
  lastActivity: Date;
  enrolledUsers: number;
  accuracy: number;
}

interface BiometricScan {
  id: string;
  studentId: string;
  studentName: string;
  deviceId: string;
  scanType: "fingerprint" | "face" | "iris" | "palm";
  timestamp: Date;
  confidence: number;
  status: "success" | "failed" | "retry";
}

export function BiometricIntegration() {
  const [devices, setDevices] = useState<BiometricDevice[]>([
    {
      id: "bio-001",
      name: "Main Entrance Scanner",
      type: "fingerprint",
      status: "online",
      location: "Main Building Entrance",
      lastActivity: new Date(),
      enrolledUsers: 1247,
      accuracy: 99.8
    },
    {
      id: "bio-002",
      name: "Library Face Scanner",
      type: "face",
      status: "scanning",
      location: "Library Entrance",
      lastActivity: new Date(Date.now() - 120000),
      enrolledUsers: 856,
      accuracy: 97.5
    },
    {
      id: "bio-003",
      name: "Lab Iris Scanner",
      type: "iris",
      status: "offline",
      location: "Science Lab",
      lastActivity: new Date(Date.now() - 3600000),
      enrolledUsers: 423,
      accuracy: 99.9
    }
  ]);

  const [recentScans, setRecentScans] = useState<BiometricScan[]>([
    {
      id: "scan-001",
      studentId: "s001",
      studentName: "John Doe",
      deviceId: "bio-001",
      scanType: "fingerprint",
      timestamp: new Date(),
      confidence: 98.7,
      status: "success"
    },
    {
      id: "scan-002",
      studentId: "s002",
      studentName: "Jane Smith",
      deviceId: "bio-002",
      scanType: "face",
      timestamp: new Date(Date.now() - 30000),
      confidence: 95.2,
      status: "success"
    },
    {
      id: "scan-003",
      studentId: "s003",
      studentName: "Mike Johnson",
      deviceId: "bio-001",
      scanType: "fingerprint",
      timestamp: new Date(Date.now() - 60000),
      confidence: 87.3,
      status: "retry"
    }
  ]);

  const [scanningProgress, setScanningProgress] = useState(0);
  const [activeScan, setActiveScan] = useState<string | null>(null);

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      // Update device statuses randomly
      setDevices(prev => prev.map(device => ({
        ...device,
        lastActivity: device.status === "online" ? new Date() : device.lastActivity
      })));

      // Add new scans occasionally
      if (Math.random() > 0.8) {
        const newScan: BiometricScan = {
          id: `scan-${Date.now()}`,
          studentId: `s${Math.floor(Math.random() * 1000)}`,
          studentName: `Student ${Math.floor(Math.random() * 1000)}`,
          deviceId: devices[Math.floor(Math.random() * devices.length)]?.id || "bio-001",
          scanType: ["fingerprint", "face", "iris"][Math.floor(Math.random() * 3)] as any,
          timestamp: new Date(),
          confidence: 85 + Math.random() * 15,
          status: Math.random() > 0.1 ? "success" : "failed"
        };
        setRecentScans(prev => [newScan, ...prev.slice(0, 9)]);
      }
    }, 5000);

    return () => clearInterval(interval);
  }, [devices]);

  const getDeviceIcon = (type: string) => {
    switch (type) {
      case "fingerprint": return <Fingerprint className="h-5 w-5" />;
      case "face": return <Scan className="h-5 w-5" />;
      case "iris": return <Eye className="h-5 w-5" />;
      case "palm": return <Fingerprint className="h-5 w-5" />;
      default: return <Shield className="h-5 w-5" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "online": return "bg-green-100 text-green-800";
      case "scanning": return "bg-blue-100 text-blue-800";
      case "offline": return "bg-red-100 text-red-800";
      case "error": return "bg-orange-100 text-orange-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getScanStatusIcon = (status: string) => {
    switch (status) {
      case "success": return <CheckCircle className="h-4 w-4 text-green-600" />;
      case "failed": return <XCircle className="h-4 w-4 text-red-600" />;
      case "retry": return <AlertTriangle className="h-4 w-4 text-yellow-600" />;
      default: return <Clock className="h-4 w-4 text-gray-600" />;
    }
  };

  const handleDeviceTest = async (deviceId: string) => {
    setActiveScan(deviceId);
    setScanningProgress(0);

    // Simulate scanning progress
    for (let i = 0; i <= 100; i += 10) {
      await new Promise(resolve => setTimeout(resolve, 200));
      setScanningProgress(i);
    }

    setActiveScan(null);
    setScanningProgress(0);
  };

  return (
    <div className="space-y-4">
      {/* Biometric Devices Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Shield className="mr-2 h-5 w-5" />
            Biometric Devices
          </CardTitle>
          <CardDescription>Manage and monitor biometric attendance devices</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {devices.map((device) => (
              <Card key={device.id}>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      {getDeviceIcon(device.type)}
                      <span className="font-medium">{device.name}</span>
                    </div>
                    <Badge className={getStatusColor(device.status)} variant="outline">
                      {device.status}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="text-sm text-muted-foreground">
                    <p>📍 {device.location}</p>
                    <p>👥 {device.enrolledUsers} enrolled users</p>
                    <p>🎯 {device.accuracy}% accuracy</p>
                    <p>⏰ Last activity: {device.lastActivity.toLocaleTimeString()}</p>
                  </div>

                  {activeScan === device.id && (
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Testing Device</span>
                        <span className="text-sm text-muted-foreground">{scanningProgress}%</span>
                      </div>
                      <Progress value={scanningProgress} className="w-full" />
                    </div>
                  )}

                  <div className="flex space-x-2">
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="flex-1"
                      onClick={() => handleDeviceTest(device.id)}
                      disabled={activeScan === device.id}
                    >
                      <Zap className="mr-1 h-3 w-3" />
                      Test
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1">
                      <Settings className="mr-1 h-3 w-3" />
                      Config
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recent Scans */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Scan className="mr-2 h-5 w-5" />
            Recent Biometric Scans
          </CardTitle>
          <CardDescription>Live biometric attendance scanning activity</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {recentScans.map((scan) => (
              <div key={scan.id} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center space-x-3">
                  {getDeviceIcon(scan.scanType)}
                  <div>
                    <p className="font-medium text-sm">{scan.studentName}</p>
                    <p className="text-xs text-muted-foreground">
                      {scan.scanType} scan • {scan.timestamp.toLocaleTimeString()}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-sm font-medium">{scan.confidence.toFixed(1)}%</span>
                  {getScanStatusIcon(scan.status)}
                  <Badge 
                    className={scan.status === "success" ? "bg-green-100 text-green-800" : 
                              scan.status === "failed" ? "bg-red-100 text-red-800" : 
                              "bg-yellow-100 text-yellow-800"} 
                    variant="outline"
                  >
                    {scan.status}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Biometric Statistics */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Users className="mr-2 h-5 w-5" />
            Biometric Statistics
          </CardTitle>
          <CardDescription>Performance metrics for biometric attendance</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <div className="text-center p-3 bg-green-50 rounded-lg border border-green-200">
              <div className="text-2xl font-bold text-green-700">2,456</div>
              <div className="text-sm text-green-600">Successful Scans Today</div>
            </div>
            <div className="text-center p-3 bg-blue-50 rounded-lg border border-blue-200">
              <div className="text-2xl font-bold text-blue-700">98.9%</div>
              <div className="text-sm text-blue-600">Recognition Accuracy</div>
            </div>
            <div className="text-center p-3 bg-purple-50 rounded-lg border border-purple-200">
              <div className="text-2xl font-bold text-purple-700">1.2s</div>
              <div className="text-sm text-purple-600">Avg Scan Time</div>
            </div>
            <div className="text-center p-3 bg-orange-50 rounded-lg border border-orange-200">
              <div className="text-2xl font-bold text-orange-700">23</div>
              <div className="text-sm text-orange-600">Failed Attempts</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Security Alert */}
      <Alert>
        <Shield className="h-4 w-4" />
        <AlertDescription>
          Biometric data is encrypted and stored securely. All scans are logged for security audit purposes.
          Ensure proper consent and privacy compliance before enabling biometric attendance.
        </AlertDescription>
      </Alert>
    </div>
  );
}
