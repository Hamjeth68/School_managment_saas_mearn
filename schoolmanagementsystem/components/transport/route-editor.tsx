"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Separator } from "@/components/ui/separator"
import { MapPin, Clock, Users, AlertTriangle, CheckCircle, Plus, Edit, Eye, Bell } from "lucide-react"

// Mock data for transport management
const routes = [
  {
    id: 1,
    name: "Route A - North",
    driver: "John Smith",
    vehicle: "BUS-001",
    capacity: 50,
    occupied: 42,
    status: "active",
    eta: "08:15 AM",
    stops: 8,
  },
  {
    id: 2,
    name: "Route B - South",
    driver: "Sarah Johnson",
    vehicle: "BUS-002",
    capacity: 45,
    occupied: 38,
    status: "active",
    eta: "08:20 AM",
    stops: 6,
  },
  {
    id: 3,
    name: "Route C - East",
    driver: "Mike Wilson",
    vehicle: "BUS-003",
    capacity: 40,
    occupied: 35,
    status: "maintenance",
    eta: "N/A",
    stops: 7,
  },
  {
    id: 4,
    name: "Route D - West",
    driver: "Emma Davis",
    vehicle: "BUS-004",
    capacity: 48,
    occupied: 41,
    status: "active",
    eta: "08:10 AM",
    stops: 9,
  },
]

const stops = [
  { id: 1, name: "Main Gate", time: "07:30 AM", subscribers: 15, route: "Route A" },
  { id: 2, name: "City Center", time: "07:45 AM", subscribers: 22, route: "Route A" },
  { id: 3, name: "Park Avenue", time: "08:00 AM", subscribers: 18, route: "Route B" },
  { id: 4, name: "Mall Junction", time: "08:15 AM", subscribers: 12, route: "Route C" },
]

const safetyChecklist = [
  { id: 1, item: "First Aid Kit", checked: true, required: true },
  { id: 2, item: "Fire Extinguisher", checked: true, required: true },
  { id: 3, item: "Emergency Exit Signs", checked: false, required: true },
  { id: 4, item: "Seat Belts Functional", checked: true, required: true },
  { id: 5, item: "GPS Tracker Active", checked: true, required: false },
  { id: 6, item: "Communication Device", checked: true, required: true },
]

export default function RouteEditor() {
  const [selectedRoute, setSelectedRoute] = useState(null)
  const [mapView, setMapView] = useState("list")

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "default"
      case "maintenance":
        return "destructive"
      case "inactive":
        return "secondary"
      default:
        return "default"
    }
  }

  return (
    <div className="space-y-6">
      <Tabs defaultValue="routes" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="routes">Routes</TabsTrigger>
          <TabsTrigger value="stops">Stops & ETA</TabsTrigger>
          <TabsTrigger value="subscriptions">Parent Subscriptions</TabsTrigger>
          <TabsTrigger value="safety">Safety Checklist</TabsTrigger>
        </TabsList>

        <TabsContent value="routes" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Active Routes</CardTitle>
                <MapPin className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{routes.filter((r) => r.status === "active").length}</div>
                <p className="text-xs text-muted-foreground">Currently running</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Capacity</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{routes.reduce((sum, r) => sum + r.capacity, 0)}</div>
                <p className="text-xs text-muted-foreground">Across all buses</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Occupied Seats</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{routes.reduce((sum, r) => sum + r.occupied, 0)}</div>
                <p className="text-xs text-muted-foreground">Students traveling</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Maintenance</CardTitle>
                <AlertTriangle className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{routes.filter((r) => r.status === "maintenance").length}</div>
                <p className="text-xs text-muted-foreground">Buses in service</p>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Route Management</CardTitle>
                  <CardDescription>Manage bus routes and assignments</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" onClick={() => setMapView(mapView === "list" ? "map" : "list")}>
                    {mapView === "list" ? "Map View" : "List View"}
                  </Button>
                  <Button size="sm">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Route
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              {mapView === "list" ? (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Route Name</TableHead>
                      <TableHead>Driver</TableHead>
                      <TableHead>Vehicle</TableHead>
                      <TableHead>Capacity</TableHead>
                      <TableHead>Occupied</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>ETA</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {routes.map((route) => (
                      <TableRow key={route.id}>
                        <TableCell className="font-medium">{route.name}</TableCell>
                        <TableCell>{route.driver}</TableCell>
                        <TableCell>{route.vehicle}</TableCell>
                        <TableCell>{route.capacity}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <span>{route.occupied}</span>
                            <div className="w-16 bg-gray-200 rounded-full h-2">
                              <div
                                className="bg-blue-600 h-2 rounded-full"
                                style={{ width: `${(route.occupied / route.capacity) * 100}%` }}
                              ></div>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant={getStatusColor(route.status)}>{route.status}</Badge>
                        </TableCell>
                        <TableCell>{route.eta}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Button variant="ghost" size="sm">
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <Edit className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              ) : (
                <div className="h-96 bg-gray-100 rounded-lg flex items-center justify-center border-2 border-dashed">
                  <div className="text-center">
                    <MapPin className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-600">Interactive Route Map</h3>
                    <p className="text-gray-500">Map integration placeholder - shows real-time bus locations</p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="stops" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Bus Stops & ETA</CardTitle>
              <CardDescription>Manage bus stops and estimated arrival times</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <Input placeholder="Search stops..." className="max-w-sm" />
                  <Button size="sm">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Stop
                  </Button>
                </div>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Stop Name</TableHead>
                      <TableHead>Route</TableHead>
                      <TableHead>Scheduled Time</TableHead>
                      <TableHead>Subscribers</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {stops.map((stop) => (
                      <TableRow key={stop.id}>
                        <TableCell className="font-medium">{stop.name}</TableCell>
                        <TableCell>{stop.route}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Clock className="h-4 w-4 text-muted-foreground" />
                            {stop.time}
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline">{stop.subscribers} parents</Badge>
                        </TableCell>
                        <TableCell>
                          <Badge variant="default">On Time</Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Button variant="ghost" size="sm">
                              <Bell className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <Edit className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="subscriptions" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Parent Subscriptions</CardTitle>
              <CardDescription>Manage parent notifications for bus stops</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label>Select Route</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Choose route" />
                      </SelectTrigger>
                      <SelectContent>
                        {routes.map((route) => (
                          <SelectItem key={route.id} value={route.name}>
                            {route.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Select Stop</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Choose stop" />
                      </SelectTrigger>
                      <SelectContent>
                        {stops.map((stop) => (
                          <SelectItem key={stop.id} value={stop.name}>
                            {stop.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="p-4 border rounded-lg">
                  <h4 className="font-medium mb-3">Notification Preferences</h4>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <Checkbox id="sms" defaultChecked />
                      <Label htmlFor="sms">SMS notifications</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="email" defaultChecked />
                      <Label htmlFor="email">Email notifications</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="app" defaultChecked />
                      <Label htmlFor="app">In-app notifications</Label>
                    </div>
                  </div>
                </div>
                <Button>Subscribe to Notifications</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="safety" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Safety Checklist</CardTitle>
              <CardDescription>Daily safety inspection checklist for all vehicles</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Daily Safety Inspection</h4>
                    <p className="text-sm text-muted-foreground">
                      Vehicle: BUS-001 | Date: {new Date().toLocaleDateString()}
                    </p>
                  </div>
                  <Badge variant="outline">
                    {safetyChecklist.filter((item) => item.checked).length}/{safetyChecklist.length} Complete
                  </Badge>
                </div>
                <Separator />
                <div className="space-y-3">
                  {safetyChecklist.map((item) => (
                    <div key={item.id} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center space-x-3">
                        <Checkbox
                          id={`safety-${item.id}`}
                          checked={item.checked}
                          className="data-[state=checked]:bg-green-600"
                        />
                        <div>
                          <Label htmlFor={`safety-${item.id}`} className="font-medium">
                            {item.item}
                          </Label>
                          {item.required && (
                            <Badge variant="destructive" className="ml-2 text-xs">
                              Required
                            </Badge>
                          )}
                        </div>
                      </div>
                      {item.checked ? (
                        <CheckCircle className="h-5 w-5 text-green-600" />
                      ) : (
                        <AlertTriangle className="h-5 w-5 text-red-600" />
                      )}
                    </div>
                  ))}
                </div>
                <div className="flex gap-2">
                  <Button>Save Checklist</Button>
                  <Button variant="outline">Print Report</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
