import React, { useState, useEffect } from 'react'
import { Card, CardHeader, CardTitle, CardContent } from './ui/card'
import { Badge } from './ui/badge'
import { Button } from './ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs'
import { ScrollArea } from './ui/scroll-area'
import { RefreshCw, Server, Users, BookOpen, DollarSign, Calendar, Building2, Activity } from 'lucide-react'

// Backend API endpoints configuration
const API_BASE_URL = 'http://localhost:5000'

const API_ENDPOINTS = {
  // Basic endpoints
  system: {
    root: '/',
    health: '/health'
  },

  // Students API
  students: {
    list: '/api/students',
    search: '/api/students/search',
    analytics: '/api/students/analytics',
    attendanceAnalytics: '/api/students/analytics/attendance',
    performanceAnalytics: '/api/students/analytics/performance',
    feeAnalytics: '/api/students/analytics/fees',
    auditLogs: '/api/students/audit-logs',
    filterOptions: '/api/students/filter-options'
  },

  // Teachers API
  teachers: {
    list: '/api/teachers',
    search: '/api/teachers/search',
    analytics: '/api/teachers/analytics',
    filterOptions: '/api/teachers/filter-options'
  },

  // Academic API
  academic: {
    grades: '/api/academic/grades',
    curriculum: '/api/academic/curriculum',
    calendarEvents: '/api/academic/calendar/events',
    subjects: '/api/academic/subjects',
    classes: '/api/academic/classes',
    gradeAnalytics: '/api/academic/analytics/grades',
    curriculumProgress: '/api/academic/analytics/curriculum'
  },

  // Fees API
  fees: {
    templates: '/api/fees/templates',
    components: '/api/fees/components',
    payments: '/api/fees/payments',
    discounts: '/api/fees/discounts',
    lateFees: '/api/fees/late-fees',
    collections: '/api/fees/collections',
    reports: '/api/fees/reports',
    analytics: '/api/fees/analytics',
    outstanding: '/api/fees/outstanding'
  },

  // Attendance API
  attendance: {
    records: '/api/attendance/records',
    summary: '/api/attendance/summary',
    sync: '/api/attendance/sync'
  },

  // HR API
  hr: {
    overview: '/api/hr/overview',
    employees: '/api/hr/employees',
    leaves: '/api/hr/leaves',
    departments: '/api/hr/departments',
    positions: '/api/hr/positions'
  }
}

interface EndpointResult {
  name: string
  url: string
  status: number
  success: boolean
  data?: any
  error?: string
}

interface AllPagesViewerProps {
  className?: string
}

const AllPagesViewer: React.FC<AllPagesViewerProps> = ({ className }) => {
  const [results, setResults] = useState<EndpointResult[]>([])
  const [loading, setLoading] = useState(false)
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null)
  const [serverStatus, setServerStatus] = useState<'online' | 'offline' | 'checking'>('checking')

  // Fetch data from a single endpoint
  const fetchEndpoint = async (url: string, name: string): Promise<EndpointResult> => {
    try {
      const response = await fetch(`${API_BASE_URL}${url}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        credentials: 'include'
      })

      const data = await response.json()
      
      return {
        name,
        url: `${API_BASE_URL}${url}`,
        status: response.status,
        success: response.ok,
        data: response.ok ? data : undefined,
        error: !response.ok ? data.message || `HTTP ${response.status}` : undefined
      }
    } catch (error) {
      return {
        name,
        url: `${API_BASE_URL}${url}`,
        status: 0,
        success: false,
        error: error instanceof Error ? error.message : 'Network error'
      }
    }
  }

  // Flatten endpoints object into array
  const flattenEndpoints = (endpoints: any, prefix = ''): Array<{name: string, url: string}> => {
    const result = []
    
    for (const [key, value] of Object.entries(endpoints)) {
      if (typeof value === 'string') {
        result.push({
          name: prefix ? `${prefix}.${key}` : key,
          url: value as string
        })
      } else if (typeof value === 'object') {
        const nestedName = prefix ? `${prefix}.${key}` : key
        result.push(...flattenEndpoints(value, nestedName))
      }
    }
    
    return result
  }

  // Fetch all endpoints
  const fetchAllEndpoints = async () => {
    setLoading(true)
    setServerStatus('checking')

    try {
      // Test server connectivity first
      const healthCheck = await fetchEndpoint('/health', 'health')
      setServerStatus(healthCheck.success ? 'online' : 'offline')

      // Get all endpoints
      const endpoints = flattenEndpoints(API_ENDPOINTS)
      
      // Fetch all endpoints in batches
      const batchSize = 5
      const allResults: EndpointResult[] = []

      for (let i = 0; i < endpoints.length; i += batchSize) {
        const batch = endpoints.slice(i, i + batchSize)
        const batchPromises = batch.map(ep => fetchEndpoint(ep.url, ep.name))
        const batchResults = await Promise.all(batchPromises)
        allResults.push(...batchResults)

        // Small delay between batches
        if (i + batchSize < endpoints.length) {
          await new Promise(resolve => setTimeout(resolve, 100))
        }
      }

      setResults(allResults)
      setLastUpdated(new Date())
    } catch (error) {
      console.error('Error fetching endpoints:', error)
      setServerStatus('offline')
    } finally {
      setLoading(false)
    }
  }

  // Initial load
  useEffect(() => {
    fetchAllEndpoints()
  }, [])

  // Group results by category
  const groupedResults = {
    system: results.filter(r => r.name.startsWith('system.')),
    students: results.filter(r => r.name.startsWith('students.')),
    teachers: results.filter(r => r.name.startsWith('teachers.')),
    academic: results.filter(r => r.name.startsWith('academic.')),
    fees: results.filter(r => r.name.startsWith('fees.')),
    attendance: results.filter(r => r.name.startsWith('attendance.')),
    hr: results.filter(r => r.name.startsWith('hr.'))
  }

  const successCount = results.filter(r => r.success).length
  const totalCount = results.length

  // Category icons
  const categoryIcons = {
    system: Server,
    students: Users,
    teachers: BookOpen,
    academic: BookOpen,
    fees: DollarSign,
    attendance: Calendar,
    hr: Building2
  }

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Backend API Explorer</h1>
          <p className="text-muted-foreground mt-1">
            Connect to all backend routes at http://localhost:5000
          </p>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Activity className="h-4 w-4" />
            <span className="text-sm">
              Server: <Badge variant={serverStatus === 'online' ? 'default' : 'destructive'}>
                {serverStatus}
              </Badge>
            </span>
          </div>
          
          <Button 
            onClick={fetchAllEndpoints}
            disabled={loading}
            size="sm"
          >
            {loading ? (
              <RefreshCw className="h-4 w-4 animate-spin mr-2" />
            ) : (
              <RefreshCw className="h-4 w-4 mr-2" />
            )}
            Refresh All
          </Button>
        </div>
      </div>

      {/* Status Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Total Endpoints</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalCount}</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Successful</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{successCount}</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Failed</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{totalCount - successCount}</div>
          </CardContent>
        </Card>
      </div>

      {lastUpdated && (
        <p className="text-sm text-muted-foreground">
          Last updated: {lastUpdated.toLocaleString()}
        </p>
      )}

      {/* Results Tabs */}
      <Tabs defaultValue="system" className="w-full">
        <TabsList className="grid w-full grid-cols-7">
          {Object.keys(groupedResults).map((category) => {
            const Icon = categoryIcons[category as keyof typeof categoryIcons]
            const count = groupedResults[category as keyof typeof groupedResults].length
            return (
              <TabsTrigger key={category} value={category} className="flex items-center gap-1">
                <Icon className="h-4 w-4" />
                <span className="capitalize">{category}</span>
                <Badge variant="outline" className="ml-1 text-xs">
                  {count}
                </Badge>
              </TabsTrigger>
            )
          })}
        </TabsList>

        {Object.entries(groupedResults).map(([category, categoryResults]) => (
          <TabsContent key={category} value={category}>
            <ScrollArea className="h-96">
              <div className="space-y-4">
                {categoryResults.length === 0 ? (
                  <Card>
                    <CardContent className="pt-6">
                      <p className="text-center text-muted-foreground">
                        No endpoints in this category
                      </p>
                    </CardContent>
                  </Card>
                ) : (
                  categoryResults.map((result, index) => (
                    <Card key={index}>
                      <CardHeader className="pb-3">
                        <div className="flex items-center justify-between">
                          <CardTitle className="text-base">
                            {result.name.split('.').pop()}
                          </CardTitle>
                          <Badge variant={result.success ? 'default' : 'destructive'}>
                            {result.status}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground font-mono">
                          {result.url}
                        </p>
                      </CardHeader>
                      <CardContent>
                        {result.success && result.data ? (
                          <div className="space-y-2">
                            <div className="text-xs text-muted-foreground">Response Data:</div>
                            <pre className="text-xs bg-muted p-2 rounded overflow-auto max-h-40">
                              {JSON.stringify(result.data, null, 2)}
                            </pre>
                          </div>
                        ) : result.error ? (
                          <div className="text-sm text-red-600">
                            Error: {result.error}
                          </div>
                        ) : null}
                      </CardContent>
                    </Card>
                  ))
                )}
              </div>
            </ScrollArea>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  )
}

export default AllPagesViewer