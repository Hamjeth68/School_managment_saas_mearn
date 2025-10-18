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
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { CalendarIcon, Users, QrCode, DollarSign, TrendingUp, MapPin, Clock, Plus, Eye, Edit } from "lucide-react"
import { format } from "date-fns"

// Mock data for hostel enhancements
const occupancyData = [
  { floor: "Ground Floor", rooms: 20, occupied: 18, capacity: 40, rate: 90 },
  { floor: "First Floor", rooms: 20, occupied: 16, capacity: 40, rate: 80 },
  { floor: "Second Floor", rooms: 20, occupied: 19, capacity: 40, rate: 95 },
  { floor: "Third Floor", rooms: 15, occupied: 12, capacity: 30, rate: 80 },
]

const incidents = [
  {
    id: 1,
    type: "Maintenance",
    description: "Broken window in Room 201",
    reporter: "John Smith",
    date: "2024-01-20",
    status: "pending",
    priority: "medium",
  },
  {
    id: 2,
    type: "Disciplinary",
    description: "Noise complaint from Room 305",
    reporter: "Sarah Johnson",
    date: "2024-01-19",
    status: "resolved",
    priority: "low",
  },
  {
    id: 3,
    type: "Safety",
    description: "Fire extinguisher needs refill",
    reporter: "Mike Wilson",
    date: "2024-01-18",
    status: "in-progress",
    priority: "high",
  },
]

const messMenu = [
  {
    day: "Monday",
    breakfast: "Idli, Sambar, Chutney",
    lunch: "Rice, Dal, Vegetable Curry",
    dinner: "Chapati, Paneer Curry, Rice",
  },
  { day: "Tuesday", breakfast: "Poha, Tea", lunch: "Rice, Rajma, Salad", dinner: "Rice, Fish Curry, Vegetables" },
  { day: "Wednesday", breakfast: "Upma, Coffee", lunch: "Rice, Chole, Pickle", dinner: "Chapati, Chicken Curry, Dal" },
]

const visitors = [
  {
    id: 1,
    name: "Rajesh Kumar",
    student: "John Smith",
    purpose: "Parent Visit",
    checkIn: "10:30 AM",
    checkOut: "2:15 PM",
    date: "2024-01-20",
  },
  {
    id: 2,
    name: "Priya Sharma",
    student: "Sarah Johnson",
    purpose: "Guardian Meeting",
    checkIn: "11:00 AM",
    checkOut: "1:30 PM",
    date: "2024-01-20",
  },
]

export default function HostelEnhancements() {
  const [selectedDate, setSelectedDate] = useState<Date>()
  const [qrModalOpen, setQrModalOpen] = useState(false)

  const getStatusColor = (status: string) => {
    switch (status) {
      case "resolved":
        return "default"
      case "pending":
        return "secondary"
      case "in-progress":
        return "destructive"
      default:
        return "default"
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "destructive"
      case "medium":
        return "secondary"
      case "low":
        return "default"
      default:
        return "default"
    }
  }

  return (
    <div className="space-y-6">
      <Tabs defaultValue="occupancy" className="space-y-4">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="occupancy">Occupancy</TabsTrigger>
          <TabsTrigger value="incidents">Incidents</TabsTrigger>
          <TabsTrigger value="mess">Mess Menu</TabsTrigger>
          <TabsTrigger value="fees">Fee Linkage</TabsTrigger>
          <TabsTrigger value="visitors">Visitor Log</TabsTrigger>
        </TabsList>

        <TabsContent value="occupancy" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Rooms</CardTitle>
                <MapPin className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{occupancyData.reduce((sum, floor) => sum + floor.rooms, 0)}</div>
                <p className="text-xs text-muted-foreground">Across all floors</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Occupied</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {occupancyData.reduce((sum, floor) => sum + floor.occupied, 0)}
                </div>
                <p className="text-xs text-muted-foreground">Students housed</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Capacity</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {occupancyData.reduce((sum, floor) => sum + floor.capacity, 0)}
                </div>
                <p className="text-xs text-muted-foreground">Total beds</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Avg Occupancy</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {Math.round(occupancyData.reduce((sum, floor) => sum + floor.rate, 0) / occupancyData.length)}%
                </div>
                <p className="text-xs text-muted-foreground">Across all floors</p>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Occupancy Heatmap</CardTitle>
              <CardDescription>Real-time room occupancy by floor</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {occupancyData.map((floor, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium">{floor.floor}</h4>
                      <Badge variant="outline">{floor.rate}% occupied</Badge>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="flex-1">
                        <div className="w-full bg-gray-200 rounded-full h-4">
                          <div
                            className={`h-4 rounded-full ${
                              floor.rate >= 90 ? "bg-red-500" : floor.rate >= 75 ? "bg-yellow-500" : "bg-green-500"
                            }`}
                            style={{ width: `${floor.rate}%` }}
                          ></div>
                        </div>
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {floor.occupied}/{floor.capacity} beds
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="incidents" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Incidents Register</CardTitle>
                  <CardDescription>Track and manage hostel incidents and complaints</CardDescription>
                </div>
                <Button size="sm">
                  <Plus className="h-4 w-4 mr-2" />
                  Report Incident
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <Input placeholder="Search incidents..." className="max-w-sm" />
                  <Select>
                    <SelectTrigger className="w-[180px]">
                      <SelectValue placeholder="Filter by type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Types</SelectItem>
                      <SelectItem value="maintenance">Maintenance</SelectItem>
                      <SelectItem value="disciplinary">Disciplinary</SelectItem>
                      <SelectItem value="safety">Safety</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Type</TableHead>
                      <TableHead>Description</TableHead>
                      <TableHead>Reporter</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Priority</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {incidents.map((incident) => (
                      <TableRow key={incident.id}>
                        <TableCell>
                          <Badge variant="outline">{incident.type}</Badge>
                        </TableCell>
                        <TableCell className="font-medium">{incident.description}</TableCell>
                        <TableCell>{incident.reporter}</TableCell>
                        <TableCell>{incident.date}</TableCell>
                        <TableCell>
                          <Badge variant={getPriorityColor(incident.priority)}>{incident.priority}</Badge>
                        </TableCell>
                        <TableCell>
                          <Badge variant={getStatusColor(incident.status)}>{incident.status}</Badge>
                        </TableCell>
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
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="mess" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Mess Menu Calendar</CardTitle>
              <CardDescription>Weekly meal planning and nutritional management</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label>Select Date</Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button variant="outline" className="w-full justify-start text-left font-normal bg-transparent">
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {selectedDate ? format(selectedDate, "PPP") : "Pick a date"}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0">
                        <Calendar mode="single" selected={selectedDate} onSelect={setSelectedDate} initialFocus />
                      </PopoverContent>
                    </Popover>
                  </div>
                  <Button className="w-full">Update Menu</Button>
                </div>
                <div className="space-y-4">
                  <h4 className="font-medium">Weekly Menu</h4>
                  <div className="space-y-3">
                    {messMenu.map((menu, index) => (
                      <div key={index} className="p-3 border rounded-lg">
                        <h5 className="font-medium mb-2">{menu.day}</h5>
                        <div className="space-y-1 text-sm">
                          <p>
                            <span className="font-medium">Breakfast:</span> {menu.breakfast}
                          </p>
                          <p>
                            <span className="font-medium">Lunch:</span> {menu.lunch}
                          </p>
                          <p>
                            <span className="font-medium">Dinner:</span> {menu.dinner}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="fees" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Hostel Fee Linkage</CardTitle>
              <CardDescription>Connect hostel services with fee management</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label>Fee Category</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select fee type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="accommodation">Accommodation Fee</SelectItem>
                        <SelectItem value="mess">Mess Fee</SelectItem>
                        <SelectItem value="maintenance">Maintenance Fee</SelectItem>
                        <SelectItem value="security">Security Deposit</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Amount</Label>
                    <Input type="number" placeholder="Enter amount" />
                  </div>
                  <div className="space-y-2">
                    <Label>Billing Cycle</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select cycle" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="monthly">Monthly</SelectItem>
                        <SelectItem value="quarterly">Quarterly</SelectItem>
                        <SelectItem value="semester">Semester</SelectItem>
                        <SelectItem value="annual">Annual</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Button className="w-full">
                    <DollarSign className="h-4 w-4 mr-2" />
                    Link to Fee System
                  </Button>
                </div>
                <div className="space-y-4">
                  <h4 className="font-medium">Current Fee Structure</h4>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <p className="font-medium">Accommodation Fee</p>
                        <p className="text-sm text-muted-foreground">Monthly</p>
                      </div>
                      <p className="font-medium">₹8,000</p>
                    </div>
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <p className="font-medium">Mess Fee</p>
                        <p className="text-sm text-muted-foreground">Monthly</p>
                      </div>
                      <p className="font-medium">₹4,500</p>
                    </div>
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <p className="font-medium">Security Deposit</p>
                        <p className="text-sm text-muted-foreground">One-time</p>
                      </div>
                      <p className="font-medium">₹10,000</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="visitors" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Visitor QR Log</CardTitle>
                  <CardDescription>Digital visitor management with QR code check-in</CardDescription>
                </div>
                <Button size="sm" onClick={() => setQrModalOpen(true)}>
                  <QrCode className="h-4 w-4 mr-2" />
                  Generate QR
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <Input placeholder="Search visitors..." className="max-w-sm" />
                  <Button variant="outline" size="sm">
                    <Plus className="h-4 w-4 mr-2" />
                    Manual Entry
                  </Button>
                </div>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Visitor Name</TableHead>
                      <TableHead>Student</TableHead>
                      <TableHead>Purpose</TableHead>
                      <TableHead>Check-in</TableHead>
                      <TableHead>Check-out</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {visitors.map((visitor) => (
                      <TableRow key={visitor.id}>
                        <TableCell className="font-medium">{visitor.name}</TableCell>
                        <TableCell>{visitor.student}</TableCell>
                        <TableCell>{visitor.purpose}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Clock className="h-4 w-4 text-green-600" />
                            {visitor.checkIn}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Clock className="h-4 w-4 text-red-600" />
                            {visitor.checkOut}
                          </div>
                        </TableCell>
                        <TableCell>{visitor.date}</TableCell>
                        <TableCell>
                          <Button variant="ghost" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* QR Code Generation Modal */}
      <Dialog open={qrModalOpen} onOpenChange={setQrModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Generate Visitor QR Code</DialogTitle>
            <DialogDescription>Create QR codes for visitor check-in</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="flex justify-center">
              <div className="w-48 h-48 bg-gray-100 border-2 border-dashed rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <QrCode className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-500">QR Code Preview</p>
                </div>
              </div>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label>Visitor Type</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="parent">Parent</SelectItem>
                    <SelectItem value="guardian">Guardian</SelectItem>
                    <SelectItem value="relative">Relative</SelectItem>
                    <SelectItem value="official">Official</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Valid Until</Label>
                <Input type="datetime-local" />
              </div>
            </div>
            <div className="flex gap-2">
              <Button className="flex-1">Generate QR Code</Button>
              <Button variant="outline" className="flex-1 bg-transparent">
                Print
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
