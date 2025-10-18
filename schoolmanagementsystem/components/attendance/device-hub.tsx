"use client"
import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Smartphone, Wifi, WifiOff, MapPin, Settings, QrCode, Clock, Users } from "lucide-react"

interface Device {
  id: string
  name: string
  type: "RFID" | "Biometric" | "QR_Scanner"
  status: "online" | "offline" | "maintenance"
  location: string
  lastSync: Date
  firmware: string
  batteryLevel?: number
  studentsScanned: number
}

const mockDevices: Device[] = [
  {
    id: "dev-001",
    name: "Main Gate RFID",
    type: "RFID",
    status: "online",
    location: "Main Entrance",
    lastSync: new Date(Date.now() - 5 * 60 * 1000),
    firmware: "v2.1.3",
    studentsScanned: 245,
  },
  {
    id: "dev-002",
    name: "Classroom A1 Scanner",
    type: "QR_Scanner",
    status: "online",
    location: "Building A - Room 101",
    lastSync: new Date(Date.now() - 2 * 60 * 1000),
    firmware: "v1.8.2",
    studentsScanned: 32,
  },
  {
    id: "dev-003",
    name: "Biometric Terminal",
    type: "Biometric",
    status: "maintenance",
    location: "Admin Block",
    lastSync: new Date(Date.now() - 2 * 60 * 60 * 1000),
    firmware: "v3.0.1",
    batteryLevel: 15,
    studentsScanned: 0,
  },
]

export function DeviceHub() {
  const [devices, setDevices] = useState<Device[]>(mockDevices)
  const [showQRKiosk, setShowQRKiosk] = useState(false)
  const [geofenceSettings, setGeofenceSettings] = useState({
    latitude: "40.7128",
    longitude: "-74.0060",
    radius: "100",
  })

  const getStatusColor = (status: Device["status"]) => {
    switch (status) {
      case "online":
        return "bg-green-500"
      case "offline":
        return "bg-red-500"
      case "maintenance":
        return "bg-yellow-500"
    }
  }

  const getStatusIcon = (status: Device["status"]) => {
    switch (status) {
      case "online":
        return <Wifi className="h-4 w-4" />
      case "offline":
        return <WifiOff className="h-4 w-4" />
      case "maintenance":
        return <Settings className="h-4 w-4" />
    }
  }

  const formatLastSeen = (date: Date) => {
    const now = new Date()
    const diff = now.getTime() - date.getTime()
    const minutes = Math.floor(diff / (1000 * 60))

    if (minutes < 1) return "Just now"
    if (minutes < 60) return `${minutes}m ago`
    const hours = Math.floor(minutes / 60)
    if (hours < 24) return `${hours}h ago`
    const days = Math.floor(hours / 24)
    return `${days}d ago`
  }

  return (
    <div className="space-y-6">
      <Tabs defaultValue="devices" className="space-y-4">
        <TabsList>
          <TabsTrigger value="devices">Device Status</TabsTrigger>
          <TabsTrigger value="qr-generator">QR Generator</TabsTrigger>
          <TabsTrigger value="geofencing">Geofencing</TabsTrigger>
        </TabsList>

        <TabsContent value="devices">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {devices.map((device) => (
              <Card key={device.id}>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{device.name}</CardTitle>
                    <div className="flex items-center space-x-2">
                      {getStatusIcon(device.status)}
                      <div className={`w-2 h-2 rounded-full ${getStatusColor(device.status)}`} />
                    </div>
                  </div>
                  <CardDescription className="flex items-center">
                    <MapPin className="h-3 w-3 mr-1" />
                    {device.location}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Type:</span>
                    <Badge variant="outline">{device.type}</Badge>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Last Sync:</span>
                    <span>{formatLastSeen(device.lastSync)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Firmware:</span>
                    <span>{device.firmware}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Students Today:</span>
                    <span className="font-medium">{device.studentsScanned}</span>
                  </div>
                  {device.batteryLevel && (
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Battery:</span>
                      <span className={device.batteryLevel < 20 ? "text-red-500" : ""}>{device.batteryLevel}%</span>
                    </div>
                  )}
                  <Button variant="outline" size="sm" className="w-full bg-transparent">
                    Configure Device
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="qr-generator">
          <div className="grid gap-6 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>QR Code Generator</CardTitle>
                <CardDescription>Generate QR codes for classroom attendance</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Classroom</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select classroom" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="room-101">Room 101 - Grade 10A</SelectItem>
                      <SelectItem value="room-102">Room 102 - Grade 10B</SelectItem>
                      <SelectItem value="room-201">Room 201 - Grade 11A</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Session Duration (minutes)</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select duration" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="15">15 minutes</SelectItem>
                      <SelectItem value="30">30 minutes</SelectItem>
                      <SelectItem value="60">1 hour</SelectItem>
                      <SelectItem value="120">2 hours</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Button className="w-full">
                  <QrCode className="mr-2 h-4 w-4" />
                  Generate QR Code
                </Button>
                <Button variant="outline" className="w-full bg-transparent" onClick={() => setShowQRKiosk(true)}>
                  <Smartphone className="mr-2 h-4 w-4" />
                  Launch Kiosk Mode
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>QR Code Preview</CardTitle>
                <CardDescription>Current active QR code</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col items-center space-y-4">
                <div className="w-48 h-48 bg-gray-100 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center">
                  <QrCode className="h-16 w-16 text-gray-400" />
                </div>
                <div className="text-center">
                  <p className="font-medium">Room 101 - Grade 10A</p>
                  <p className="text-sm text-muted-foreground">Expires in 23:45</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="geofencing">
          <Card>
            <CardHeader>
              <CardTitle>GPS Geofencing Settings</CardTitle>
              <CardDescription>Configure location-based attendance parameters</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label>Latitude</Label>
                  <Input
                    value={geofenceSettings.latitude}
                    onChange={(e) => setGeofenceSettings((prev) => ({ ...prev, latitude: e.target.value }))}
                    placeholder="40.7128"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Longitude</Label>
                  <Input
                    value={geofenceSettings.longitude}
                    onChange={(e) => setGeofenceSettings((prev) => ({ ...prev, longitude: e.target.value }))}
                    placeholder="-74.0060"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Radius (meters)</Label>
                <Input
                  value={geofenceSettings.radius}
                  onChange={(e) => setGeofenceSettings((prev) => ({ ...prev, radius: e.target.value }))}
                  placeholder="100"
                />
              </div>
              <div className="p-4 bg-blue-50 rounded-lg">
                <h4 className="font-medium text-blue-900 mb-2">Current Geofence</h4>
                <p className="text-sm text-blue-700">
                  Center: {geofenceSettings.latitude}, {geofenceSettings.longitude}
                </p>
                <p className="text-sm text-blue-700">Radius: {geofenceSettings.radius}m</p>
              </div>
              <Button>Save Geofence Settings</Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* QR Kiosk Mode Dialog */}
      <Dialog open={showQRKiosk} onOpenChange={setShowQRKiosk}>
        <DialogContent className="max-w-4xl h-[80vh]">
          <DialogHeader>
            <DialogTitle>Kiosk Mode - Room 101</DialogTitle>
            <DialogDescription>High contrast attendance interface</DialogDescription>
          </DialogHeader>
          <div className="flex-1 bg-black text-white rounded-lg p-8 flex flex-col items-center justify-center space-y-8">
            <div className="text-center">
              <Clock className="h-16 w-16 mx-auto mb-4 text-green-400" />
              <div className="text-6xl font-bold mb-2">
                {new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
              </div>
              <div className="text-2xl text-gray-300">
                {new Date().toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" })}
              </div>
            </div>

            <div className="w-64 h-64 bg-white p-4 rounded-lg">
              <QrCode className="w-full h-full text-black" />
            </div>

            <div className="text-center">
              <h2 className="text-4xl font-bold mb-2">Scan to Mark Attendance</h2>
              <p className="text-xl text-gray-300">Room 101 - Grade 10A Mathematics</p>
            </div>

            <div className="flex space-x-8 text-center">
              <div>
                <Users className="h-8 w-8 mx-auto mb-2 text-blue-400" />
                <div className="text-2xl font-bold">28</div>
                <div className="text-gray-300">Present</div>
              </div>
              <div>
                <Clock className="h-8 w-8 mx-auto mb-2 text-yellow-400" />
                <div className="text-2xl font-bold">2</div>
                <div className="text-gray-300">Late</div>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
