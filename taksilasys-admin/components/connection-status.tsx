"use client"

import { useState, useEffect } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { AlertTriangle, CheckCircle, RefreshCw } from "lucide-react"
import { useConnectionTest } from "@/hooks/use-saas-api"

export function ConnectionStatus() {
  const { connected, loading, testConnection } = useConnectionTest()
  const [isVisible, setIsVisible] = useState(true)

  // Auto-hide after 10 seconds if connected
  useEffect(() => {
    if (connected && !loading) {
      const timer = setTimeout(() => setIsVisible(false), 10000)
      return () => clearTimeout(timer)
    }
  }, [connected, loading])

  if (!isVisible && connected) {
    return null
  }

  return (
    <div className={`fixed top-4 right-4 z-50 max-w-sm ${
      connected ? 'bg-green-50 border-green-200' : 'bg-amber-50 border-amber-200'
    } border rounded-lg p-3 shadow-lg`}>
      <div className="flex items-center gap-2">
        {loading ? (
          <RefreshCw className="h-4 w-4 animate-spin text-blue-500" />
        ) : connected ? (
          <CheckCircle className="h-4 w-4 text-green-500" />
        ) : (
          <AlertTriangle className="h-4 w-4 text-amber-500" />
        )}
        
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium">
              {loading ? 'Testing Connection...' : connected ? 'Backend Connected' : 'Using Mock Data'}
            </span>
            <Badge variant={connected ? 'default' : 'secondary'} className="text-xs">
              {connected ? 'Live' : 'Offline'}
            </Badge>
          </div>
          
          {!connected && !loading && (
            <p className="text-xs text-muted-foreground mt-1">
              Backend server is not running. Demo data is being used.
            </p>
          )}
        </div>
        
        {!loading && (
          <div className="flex gap-1">
            <Button
              variant="ghost"
              size="sm"
              onClick={testConnection}
              className="h-6 px-2 text-xs"
            >
              <RefreshCw className="h-3 w-3" />
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsVisible(false)}
              className="h-6 px-2 text-xs"
            >
              ×
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}