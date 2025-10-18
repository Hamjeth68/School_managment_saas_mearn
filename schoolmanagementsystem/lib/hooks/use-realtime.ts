"use client"

// Real-time updates hook
import { useEffect, useRef } from "react"
import { useQueryClient, type QueryClient } from "@tanstack/react-query"
import { useAuthStore } from "@/lib/store/auth-store"

interface RealtimeEvent {
  type: string
  entity: string
  data: any
  tenantId: string
}

export function useRealtime() {
  const queryClient = useQueryClient()
  const { tenant, user } = useAuthStore()
  const wsRef = useRef<WebSocket | null>(null)

  useEffect(() => {
    if (!tenant?.id || !user?.id) return

    const wsUrl = `${process.env.NEXT_PUBLIC_WS_URL}?tenantId=${tenant.id}&userId=${user.id}`
    wsRef.current = new WebSocket(wsUrl)

    wsRef.current.onmessage = (event) => {
      const eventData: RealtimeEvent = JSON.parse(event.data)

      // Only process events for the current tenant
      if (eventData.tenantId !== tenant.id) return

      handleRealtimeEvent(eventData, queryClient)
    }

    wsRef.current.onerror = (error) => {
      console.error("WebSocket error:", error)
    }

    return () => {
      wsRef.current?.close()
    }
  }, [tenant?.id, user?.id, queryClient])

  return wsRef.current
}

function handleRealtimeEvent(event: RealtimeEvent, queryClient: QueryClient) {
  const { type, entity, data } = event

  switch (entity) {
    case "student":
      queryClient.invalidateQueries({ queryKey: ["students"] })
      if (type === "updated" && data.id) {
        queryClient.setQueryData(["students", data.tenantId, data.id], data)
      }
      break

    case "attendance":
      queryClient.invalidateQueries({ queryKey: ["attendance"] })
      break

    case "notification":
      queryClient.invalidateQueries({ queryKey: ["notifications"] })
      // Show toast notification
      break
  }
}
