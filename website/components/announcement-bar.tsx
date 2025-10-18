"use client"

import { useState } from "react"
import { X } from "lucide-react"
import { Button } from "@/components/ui/button"

export function AnnouncementBar() {
  const [isVisible, setIsVisible] = useState(true)

  if (!isVisible) return null

  return (
    <div className="bg-royal-indigo text-white py-2 px-4 text-center text-sm relative">
      <div className="flex items-center justify-center gap-2">
        <span className="font-medium">🌟 Monsoon Offer – 20% off annual plans</span>
        <span className="text-leaf-gold">|</span>
        <span>Limited time only</span>
      </div>
      <Button
        variant="ghost"
        size="sm"
        className="absolute right-2 top-1/2 -translate-y-1/2 h-6 w-6 p-0 text-white hover:bg-white/10"
        onClick={() => setIsVisible(false)}
      >
        <X className="h-4 w-4" />
      </Button>
    </div>
  )
}
