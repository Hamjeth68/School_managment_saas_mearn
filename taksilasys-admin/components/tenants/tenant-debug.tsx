"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { apiClient, type DashboardKPIs, handleApiError } from "@/lib/api-client"
import { toast } from "sonner"
import { Building2, Users, CheckCircle2, AlertTriangle, RefreshCw, Wifi, WifiOff, AlertCircle } from "lucide-react"

export function TenantDebug() {
  const [loading, setLoading] = useState(false)
  const [kpis, setKpis] = useState<DashboardKPIs | null>(null)
  const [tenants, setTenants] = useState<any[]>([])
  const [connectionStatus, setConnectionStatus] = useState<'connecting' | 'connected' | 'error' | 'offline'>('offline')
  const [rawResponse, setRawResponse] = useState<any>(null)
  
  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    try {
      setLoading(true)
      setConnectionStatus('connecting')
      
      console.log('🔍 Testing backend connection...')
      
      // Test health check first
      const healthCheck = await apiClient.healthCheck()
      console.log('🏥 Health check result:', healthCheck)
      
      // Test KPI endpoint
      console.log('📊 Fetching KPIs...')
      const kpisResponse = await apiClient.getDashboardKPIs()
      console.log('📊 KPIs Response:', kpisResponse)
      setRawResponse({...rawResponse, kpis: kpisResponse})
      
      if (kpisResponse.success) {
        setKpis(kpisResponse.data)
        setConnectionStatus('connected')
        toast.success('✅ KPIs loaded successfully!')
      } else {
        setConnectionStatus('error')
        console.warn('⚠️ KPIs failed:', kpisResponse.error)
        // Use mock data
        const mockKPIs: DashboardKPIs = {
          mrr: 15750,
          arr: 189000,
          totalSchools: 3,
          activeSchools: 3,
          newSchoolsLast30Days: 1,
          totalUsers: 2576,
          activeUsers: 2234,
          adminUsers: 6,
          teacherUsers: 75,
          studentUsers: 1350,
          parentUsers: 1145,
          subscriptionBreakdown: {
            basic: 1,
            standard: 1,
            premium: 1
          },
          systemHealth: {
            uptime: 86400,
            apiLatency: 75.2,
            dbLatency: 15.8,
            errorRate: 0.5
          },
          monthlyGrowthRate: 8.5,
          churnRate: 2.1,
          arpu: 249
        }
        setKpis(mockKPIs)
        toast.info('📊 Using mock KPI data')
      }
      
      // Test schools endpoint
      console.log('🏫 Fetching schools...')
      const schoolsResponse = await apiClient.getSchools({ limit: 10 })
      console.log('🏫 Schools Response:', schoolsResponse)
      setRawResponse(prev => ({...prev, schools: schoolsResponse}))
      
      if (schoolsResponse.success && schoolsResponse.data) {
        const schoolsData = schoolsResponse.data.schools || schoolsResponse.data.items || []
        setTenants(schoolsData)
        toast.success(`✅ Loaded ${schoolsData.length} schools`)
      } else {
        console.warn('⚠️ Schools failed:', schoolsResponse.error)
        // Mock schools data
        const mockSchools = [
          {
            id: "school_1",
            tenantId: "tenant_1", 
            name: "demo_school",
            displayName: "Demo School",
            contactInfo: {
              email: "admin@demo-school.edu",
              phone: "+1-555-0001"
            },
            subscription: {
              plan: "premium",
              status: "active",
              maxStudents: 1000,
              maxTeachers: 50
            },
            settings: {
              timezone: "UTC",
              currency: "USD",
              language: "en"
            },
            stats: {
              totalUsers: 150,
              students: 120,
              teachers: 25
            },
            isActive: true,
            createdAt: new Date().toISOString()
          }
        ]
        setTenants(mockSchools)
        toast.info('🏫 Using mock schools data')
      }
      
    } catch (error) {
      setConnectionStatus('error')
      console.error('❌ Load data error:', error)
      toast.error(`Connection failed: ${handleApiError(error)}`)
    } finally {
      setLoading(false)
    }
  }

  const getConnectionStatusIndicator = () => {
    switch (connectionStatus) {
      case 'connecting':
        return (
          <div className="flex items-center gap-2 text-yellow-600">
            <RefreshCw className="w-4 h-4 animate-spin" />
            <span>Connecting...</span>
          </div>
        )
      case 'connected':
        return (
          <div className="flex items-center gap-2 text-green-600">
            <Wifi className="w-4 h-4" />
            <span>Connected</span>
          </div>
        )
      case 'error':
        return (
          <div className="flex items-center gap-2 text-orange-600">
            <WifiOff className="w-4 h-4" />
            <span>Mock Mode</span>
          </div>
        )
      default:
        return (
          <div className="flex items-center gap-2 text-gray-500">
            <AlertCircle className="w-4 h-4" />
            <span>Offline</span>
          </div>
        )
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-4">
            <h1 className="text-3xl font-bold tracking-tight">Tenant Management</h1>
            {getConnectionStatusIndicator()}
          </div>
          <p className="text-muted-foreground">
            Debug mode: Testing API connections and data flow
          </p>
        </div>
        <Button 
          onClick={loadData} 
          disabled={loading}
          className="flex items-center gap-2"
        >
          <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
          {loading ? 'Loading...' : 'Refresh Data'}
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Schools</CardTitle>
            <Building2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {kpis?.totalSchools ?? tenants.length}
            </div>
            <p className="text-xs text-muted-foreground">
              {connectionStatus === 'connected' ? 'Live data' : 'Mock data'}
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Schools</CardTitle>
            <CheckCircle2 className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {kpis?.activeSchools ?? tenants.filter(t => t.subscription?.status === 'active').length}
            </div>
            <p className="text-xs text-muted-foreground">
              {connectionStatus === 'connected' ? 'Live data' : 'Mock data'}
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Trial Schools</CardTitle>
            <AlertTriangle className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">
              {tenants.filter(t => t.subscription?.status === 'trial').length}
            </div>
            <p className="text-xs text-muted-foreground">
              From tenant data
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Users</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {(kpis?.totalUsers ?? tenants.reduce((sum, t) => sum + (t.stats?.totalUsers || 0), 0)).toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground">
              {connectionStatus === 'connected' ? 'Live data' : 'Mock data'}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Debug Info */}
      <Card>
        <CardHeader>
          <CardTitle>Debug Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h4 className="font-medium mb-2">Environment Configuration</h4>
            <div className="bg-gray-100 p-3 rounded text-sm font-mono">
              <div>NEXT_PUBLIC_API_URL: {process.env.NEXT_PUBLIC_API_URL || 'undefined'}</div>
              <div>NEXT_PUBLIC_MOCK_API: {process.env.NEXT_PUBLIC_MOCK_API || 'undefined'}</div>
              <div>NODE_ENV: {process.env.NODE_ENV || 'undefined'}</div>
            </div>
          </div>
          
          <div>
            <h4 className="font-medium mb-2">API Response Status</h4>
            <div className="bg-gray-100 p-3 rounded text-sm">
              <div>Connection Status: <span className="font-medium">{connectionStatus}</span></div>
              <div>KPIs Loaded: <span className="font-medium">{kpis ? 'Yes' : 'No'}</span></div>
              <div>Schools Count: <span className="font-medium">{tenants.length}</span></div>
              <div>Loading: <span className="font-medium">{loading ? 'Yes' : 'No'}</span></div>
            </div>
          </div>
          
          {rawResponse && (
            <div>
              <h4 className="font-medium mb-2">Raw API Response</h4>
              <pre className="bg-gray-100 p-3 rounded text-xs overflow-auto max-h-60">
                {JSON.stringify(rawResponse, null, 2)}
              </pre>
            </div>
          )}
          
          <div>
            <h4 className="font-medium mb-2">Schools Data</h4>
            <div className="bg-gray-100 p-3 rounded text-sm max-h-60 overflow-auto">
              {tenants.length > 0 ? (
                <pre className="text-xs">{JSON.stringify(tenants, null, 2)}</pre>
              ) : (
                <div className="text-gray-500 italic">No schools data loaded</div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Schools Table */}
      {tenants.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Schools List</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {tenants.map((school, index) => (
                <div key={school.id || index} className="border rounded p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-medium">{school.displayName || school.name || 'Unknown School'}</h3>
                      <p className="text-sm text-gray-600">{school.contactInfo?.email || 'No email'}</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-sm">
                        <span className="font-medium">{school.subscription?.plan || 'unknown'}</span> plan
                      </div>
                      <div className={`px-2 py-1 rounded text-xs ${
                        school.subscription?.status === 'active' ? 'bg-green-100 text-green-800' : 
                        school.subscription?.status === 'trial' ? 'bg-blue-100 text-blue-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {school.subscription?.status || 'unknown'}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}