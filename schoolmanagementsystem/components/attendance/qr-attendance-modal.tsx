"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { QrCode, MapPin, Fingerprint, Clock } from "lucide-react"

interface QRAttendanceModalProps {
  isOpen: boolean
  onClose: () => void
  className: string
  onMarkAttendance: (method: "qr" | "biometric" | "manual") => void
}

export function QRAttendanceModal({ isOpen, onClose, className, onMarkAttendance }: QRAttendanceModalProps) {
  const [selectedMethod, setSelectedMethod] = useState<"qr" | "biometric" | "manual">("qr")
  const [gpsLocation, setGpsLocation] = useState<{ lat: number; lng: number } | null>(null)

  const handleGetLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setGpsLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          })
        },
        (error) => {
          console.error("Error getting location:", error)
        },
      )
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Quick Attendance - {className}</DialogTitle>
          <DialogDescription>Choose your preferred method to mark attendance</DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {/* QR Code Method */}
          <div
            className={`p-4 border rounded-lg cursor-pointer transition-colors ${
              selectedMethod === "qr" ? "border-primary bg-primary/5" : "border-border"
            }`}
            onClick={() => setSelectedMethod("qr")}
          >
            <div className="flex items-center space-x-3">
              <QrCode className="h-8 w-8 text-primary" />
              <div>
                <h3 className="font-medium">QR Code Scan</h3>
                <p className="text-sm text-muted-foreground">Students scan QR to mark attendance</p>
              </div>
            </div>
            {selectedMethod === "qr" && (
              <div className="mt-4 p-4 bg-white border rounded-lg text-center">
                <div className="w-32 h-32 mx-auto bg-gray-100 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center">
                  <QrCode className="h-16 w-16 text-gray-400" />
                </div>
                <p className="text-sm text-muted-foreground mt-2">QR Code for {className}</p>
              </div>
            )}
          </div>

          {/* Biometric Method */}
          <div
            className={`p-4 border rounded-lg cursor-pointer transition-colors ${
              selectedMethod === "biometric" ? "border-primary bg-primary/5" : "border-border"
            }`}
            onClick={() => setSelectedMethod("biometric")}
          >
            <div className="flex items-center space-x-3">
              <Fingerprint className="h-8 w-8 text-green-600" />
              <div>
                <h3 className="font-medium">Biometric Scan</h3>
                <p className="text-sm text-muted-foreground">Fingerprint or face recognition</p>
              </div>
              <Badge variant="secondary">Coming Soon</Badge>
            </div>
            {selectedMethod === "biometric" && (
              <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg text-center">
                <Fingerprint className="h-16 w-16 text-green-600 mx-auto" />
                <p className="text-sm text-green-600 mt-2">Biometric scanner integration pending</p>
              </div>
            )}
          </div>

          {/* Manual Method */}
          <div
            className={`p-4 border rounded-lg cursor-pointer transition-colors ${
              selectedMethod === "manual" ? "border-primary bg-primary/5" : "border-border"
            }`}
            onClick={() => setSelectedMethod("manual")}
          >
            <div className="flex items-center space-x-3">
              <Clock className="h-8 w-8 text-blue-600" />
              <div>
                <h3 className="font-medium">Manual Entry</h3>
                <p className="text-sm text-muted-foreground">Traditional roll call method</p>
              </div>
            </div>
          </div>

          {/* GPS Location */}
          <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4 text-amber-600" />
                <span className="text-sm font-medium">GPS Location</span>
              </div>
              <Button variant="outline" size="sm" onClick={handleGetLocation}>
                Get Location
              </Button>
            </div>
            {gpsLocation && (
              <p className="text-xs text-amber-700 mt-2">
                Location: {gpsLocation.lat.toFixed(6)}, {gpsLocation.lng.toFixed(6)}
              </p>
            )}
          </div>

          <div className="flex space-x-2">
            <Button variant="outline" onClick={onClose} className="flex-1 bg-transparent">
              Cancel
            </Button>
            <Button onClick={() => onMarkAttendance(selectedMethod)} className="flex-1 bg-primary hover:bg-primary/90">
              Start Attendance
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
