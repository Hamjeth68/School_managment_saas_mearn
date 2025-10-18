"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card"
import { Badge } from "./ui/badge"
import { Button } from "./ui/button"
import { Alert, AlertDescription } from "./ui/alert"
import { useDashboardKPIs, useTenants, useUsers } from "@/lib/hooks/use-backend-api"
import { Loader2, CheckCircle, AlertTriangle, RefreshCw } from "lucide-react"

/**
 * BackendStatus component to verify backend connectivity
 * Displays the status of key API endpoints and data
 */
export function BackendStatus() {
  const { data: kpisData, isLoading: kpisLoading, error: kpisError, refetch: refetchKPIs } = useDashboardKPIs()
  const { data: schoolsData, isLoading: schoolsLoading, error: schoolsError, refetch: refetchSchools } = useTenants()
  const { data: usersData, isLoading: usersLoading, error: usersError, refetch: refetchUsers } = useUsers()

  const endpoints = [
    {
      name: "Dashboard KPIs",
      status: kpisLoading ? "loading" : kpisError ? "error" : kpisData?.data ? "success" : "empty",
      data: kpisData?.data,
      error: kpisError,
      refetch: refetchKPIs
    },
    {
      name: "Schools/Tenants",
      status: schoolsLoading ? "loading" : schoolsError ? "error" : schoolsData?.data ? "success" : "empty",
      data: schoolsData?.data,
      error: schoolsError,
      refetch: refetchSchools
    },
    {
      name: "Users",
      status: usersLoading ? "loading" : usersError ? "error" : usersData?.data ? "success" : "empty",
      data: usersData?.data,
      error: usersError,
      refetch: refetchUsers
    }
  ]

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "loading":
        return <Badge variant="secondary"><Loader2 className="w-3 h-3 animate-spin mr-1" />Loading</Badge>
      case "success":
        return <Badge variant="default" className="bg-green-100 text-green-800"><CheckCircle className="w-3 h-3 mr-1" />Connected</Badge>
      case "error":
        return <Badge variant="destructive"><AlertTriangle className="w-3 h-3 mr-1" />Error</Badge>
      case "empty":
        return <Badge variant="outline">No Data</Badge>
      default:
        return <Badge variant="secondary">Unknown</Badge>
    }
  }

  const overallStatus = endpoints.every(e => e.status === "success") 
    ? "success" 
    : endpoints.some(e => e.status === "error") 
    ? "error" 
    : "partial"

  return (
    <Card className="w-full max-w-2xl">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          Backend API Status
          {getStatusBadge(overallStatus)}
        </CardTitle>
        <CardDescription>
          Real-time status of backend API connections and data availability
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {overallStatus === "error" && (
          <Alert variant="destructive">
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription>
              Some backend services are not responding properly. Check your connection and backend server status.
            </AlertDescription>
          </Alert>
        )}

        <div className="grid gap-3">
          {endpoints.map((endpoint, index) => (
            <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
              <div className="flex items-center gap-3">
                <div className="font-medium">{endpoint.name}</div>
                {getStatusBadge(endpoint.status)}
              </div>
              <div className="flex items-center gap-2">
                {endpoint.data && (
                  <span className="text-sm text-muted-foreground">
                    {(endpoint.data as any)?.items ? `${(endpoint.data as any).items.length} items` : "Data loaded"}
                  </span>
                )}
                {endpoint.error && (
                  <span className="text-sm text-red-600">
                    {endpoint.error?.message || "Connection failed"}
                  </span>
                )}
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => endpoint.refetch()}
                  disabled={endpoint.status === "loading"}
                >
                  <RefreshCw className={`w-3 h-3 ${endpoint.status === "loading" ? "animate-spin" : ""}`} />
                </Button>
              </div>
            </div>
          ))}
        </div>

        <div className="pt-4 border-t">
          <h4 className="font-medium mb-2">Integration Details:</h4>
          <ul className="text-sm text-muted-foreground space-y-1">
            <li>✅ React Query hooks for data fetching</li>
            <li>✅ Real backend API client integration</li>
            <li>✅ JWT token authentication</li>
            <li>✅ Error handling and loading states</li>
            <li>✅ Automatic cache invalidation</li>
            <li>✅ Type-safe API responses</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  )
}