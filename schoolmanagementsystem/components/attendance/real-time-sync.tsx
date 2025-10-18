"use client";
import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Progress } from "@/components/ui/progress";
import { 
  Wifi, 
  WifiOff, 
  RefreshCw, 
  CheckCircle, 
  AlertTriangle, 
  Clock,
  Database,
  CloudUpload,
  Smartphone
} from "lucide-react";

interface SyncStatus {
  isConnected: boolean;
  lastSync: Date;
  pendingRecords: number;
  syncInProgress: boolean;
  deviceStatus: "online" | "offline" | "syncing";
}

interface RealTimeSyncProps {
  className?: string;
}

export function RealTimeSync({ className }: RealTimeSyncProps) {
  const [syncStatus, setSyncStatus] = useState<SyncStatus>({
    isConnected: true,
    lastSync: new Date(),
    pendingRecords: 0,
    syncInProgress: false,
    deviceStatus: "online"
  });
  const [autoSync, setAutoSync] = useState(true);
  const [syncProgress, setSyncProgress] = useState(0);

  // Simulate real-time sync status updates
  useEffect(() => {
    const interval = setInterval(() => {
      setSyncStatus(prev => ({
        ...prev,
        lastSync: new Date(),
        pendingRecords: Math.max(0, prev.pendingRecords - Math.floor(Math.random() * 3))
      }));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const handleManualSync = async () => {
    setSyncStatus(prev => ({ ...prev, syncInProgress: true, deviceStatus: "syncing" }));
    setSyncProgress(0);

    // Simulate sync progress
    for (let i = 0; i <= 100; i += 10) {
      await new Promise(resolve => setTimeout(resolve, 200));
      setSyncProgress(i);
    }

    setSyncStatus(prev => ({
      ...prev,
      syncInProgress: false,
      deviceStatus: "online",
      lastSync: new Date(),
      pendingRecords: 0
    }));
    setSyncProgress(0);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "online": return "bg-green-100 text-green-800";
      case "offline": return "bg-red-100 text-red-800";
      case "syncing": return "bg-blue-100 text-blue-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "online": return <Wifi className="h-4 w-4" />;
      case "offline": return <WifiOff className="h-4 w-4" />;
      case "syncing": return <RefreshCw className="h-4 w-4 animate-spin" />;
      default: return <AlertTriangle className="h-4 w-4" />;
    }
  };

  return (
    <div className={`space-y-4 ${className}`}>
      {/* Sync Status Overview */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center">
                <Database className="mr-2 h-5 w-5" />
                Real-Time Sync Status
              </CardTitle>
              <CardDescription>Live attendance data synchronization</CardDescription>
            </div>
            <Badge className={getStatusColor(syncStatus.deviceStatus)}>
              {getStatusIcon(syncStatus.deviceStatus)}
              <span className="ml-2 capitalize">{syncStatus.deviceStatus}</span>
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Auto Sync</span>
                <Switch checked={autoSync} onCheckedChange={setAutoSync} />
              </div>
              <p className="text-xs text-muted-foreground">
                Automatically sync attendance data
              </p>
            </div>
            
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Last Sync</span>
                <span className="text-xs text-muted-foreground">
                  {syncStatus.lastSync.toLocaleTimeString()}
                </span>
              </div>
              <p className="text-xs text-muted-foreground">
                Most recent synchronization
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Pending Records</span>
                <Badge variant={syncStatus.pendingRecords > 0 ? "destructive" : "default"}>
                  {syncStatus.pendingRecords}
                </Badge>
              </div>
              <p className="text-xs text-muted-foreground">
                Records waiting to sync
              </p>
            </div>
          </div>

          {syncStatus.syncInProgress && (
            <div className="mt-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Sync Progress</span>
                <span className="text-sm text-muted-foreground">{syncProgress}%</span>
              </div>
              <Progress value={syncProgress} className="w-full" />
            </div>
          )}

          <div className="mt-4 flex space-x-2">
            <Button 
              onClick={handleManualSync} 
              disabled={syncStatus.syncInProgress}
              size="sm"
            >
              <RefreshCw className={`mr-2 h-4 w-4 ${syncStatus.syncInProgress ? 'animate-spin' : ''}`} />
              {syncStatus.syncInProgress ? 'Syncing...' : 'Manual Sync'}
            </Button>
            <Button variant="outline" size="sm">
              <CloudUpload className="mr-2 h-4 w-4" />
              Force Upload
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Connected Devices */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Smartphone className="mr-2 h-5 w-5" />
            Connected Devices
          </CardTitle>
          <CardDescription>Devices currently syncing attendance data</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { id: "device-1", name: "Teacher Tablet - Room 101", status: "online", lastSync: "2 min ago" },
              { id: "device-2", name: "Mobile App - John Smith", status: "online", lastSync: "5 min ago" },
              { id: "device-3", name: "Biometric Scanner - Main Hall", status: "syncing", lastSync: "syncing..." },
              { id: "device-4", name: "QR Scanner - Library", status: "offline", lastSync: "1 hour ago" },
            ].map((device) => (
              <div key={device.id} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center space-x-3">
                  {getStatusIcon(device.status)}
                  <div>
                    <p className="font-medium text-sm">{device.name}</p>
                    <p className="text-xs text-muted-foreground">Last sync: {device.lastSync}</p>
                  </div>
                </div>
                <Badge className={getStatusColor(device.status)} variant="outline">
                  {device.status}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Sync Statistics */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <CheckCircle className="mr-2 h-5 w-5" />
            Sync Statistics
          </CardTitle>
          <CardDescription>Data synchronization metrics</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <div className="text-center p-3 bg-green-50 rounded-lg border border-green-200">
              <div className="text-2xl font-bold text-green-700">1,247</div>
              <div className="text-sm text-green-600">Records Synced Today</div>
            </div>
            <div className="text-center p-3 bg-blue-50 rounded-lg border border-blue-200">
              <div className="text-2xl font-bold text-blue-700">99.8%</div>
              <div className="text-sm text-blue-600">Sync Success Rate</div>
            </div>
            <div className="text-center p-3 bg-purple-50 rounded-lg border border-purple-200">
              <div className="text-2xl font-bold text-purple-700">2.3s</div>
              <div className="text-sm text-purple-600">Avg Sync Time</div>
            </div>
            <div className="text-center p-3 bg-orange-50 rounded-lg border border-orange-200">
              <div className="text-2xl font-bold text-orange-700">4</div>
              <div className="text-sm text-orange-600">Active Devices</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
