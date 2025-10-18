import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle, AlertTriangle, Clock, Server, Globe, Shield, Zap } from "lucide-react"

const systemStatus = [
  { service: "Core Platform", status: "operational", uptime: "99.98%" },
  { service: "API Services", status: "operational", uptime: "99.95%" },
  { service: "Mobile Apps", status: "operational", uptime: "99.97%" },
  { service: "Payment Gateway", status: "operational", uptime: "99.92%" },
  { service: "SMS Service", status: "operational", uptime: "99.89%" },
  { service: "Email Service", status: "operational", uptime: "99.94%" },
]

const recentIncidents = [
  {
    date: "2024-01-10",
    title: "Scheduled Maintenance - Database Optimization",
    status: "resolved",
    duration: "2 hours",
    impact: "No service disruption",
  },
  {
    date: "2024-01-05",
    title: "SMS Delivery Delays",
    status: "resolved",
    duration: "45 minutes",
    impact: "Delayed SMS notifications",
  },
]

export default function StatusPage() {
  return (
    <div className="min-h-screen bg-ivory-50">
      {/* Header */}
      <section className="py-24 ashoka-pattern bg-gradient-to-br from-ivory-50 to-sandstone-50">
        <div className="container mx-auto px-4 text-center">
          <Badge variant="outline" className="border-leaf-gold-500 text-leaf-gold-600 mb-4">
            System Status
          </Badge>
          <h1 className="font-plus-jakarta font-bold text-5xl lg:text-6xl gradient-text mb-6">TaksilaSys Status</h1>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed mb-8">
            Real-time status of all TaksilaSys services and systems. We're committed to transparency and keeping you
            informed about our platform performance.
          </p>
          <div className="flex items-center justify-center gap-3">
            <div className="w-4 h-4 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-lg font-semibold text-green-600">All Systems Operational</span>
          </div>
        </div>
      </section>

      {/* Current Status */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-plus-jakarta font-bold text-4xl text-royal-indigo-800 mb-6">Current Status</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Live status of all TaksilaSys services and components
            </p>
          </div>

          <div className="max-w-4xl mx-auto space-y-4">
            {systemStatus.map((system, index) => (
              <Card key={index} className="border-0 bg-white/80 backdrop-blur-sm">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2">
                        <CheckCircle className="w-5 h-5 text-green-500" />
                        <span className="font-semibold text-royal-indigo-800">{system.service}</span>
                      </div>
                      <Badge className="bg-green-100 text-green-700 capitalize">{system.status}</Badge>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Uptime: <span className="font-semibold text-green-600">{system.uptime}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Performance Metrics */}
      <section className="py-20 bg-gradient-to-r from-sandstone-50 to-ivory-100">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-plus-jakarta font-bold text-4xl text-royal-indigo-800 mb-6">Performance Metrics</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Key performance indicators for the last 30 days
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            <Card className="border-0 bg-white/80 backdrop-blur-sm text-center">
              <CardContent className="p-8">
                <Server className="w-12 h-12 text-green-600 mx-auto mb-4" />
                <div className="text-3xl font-bold text-green-600 mb-2">99.95%</div>
                <div className="font-semibold text-royal-indigo-800 mb-1">Overall Uptime</div>
                <div className="text-sm text-muted-foreground">Last 30 days</div>
              </CardContent>
            </Card>

            <Card className="border-0 bg-white/80 backdrop-blur-sm text-center">
              <CardContent className="p-8">
                <Zap className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                <div className="text-3xl font-bold text-blue-600 mb-2">180ms</div>
                <div className="font-semibold text-royal-indigo-800 mb-1">Avg Response Time</div>
                <div className="text-sm text-muted-foreground">API endpoints</div>
              </CardContent>
            </Card>

            <Card className="border-0 bg-white/80 backdrop-blur-sm text-center">
              <CardContent className="p-8">
                <Globe className="w-12 h-12 text-purple-600 mx-auto mb-4" />
                <div className="text-3xl font-bold text-purple-600 mb-2">15</div>
                <div className="font-semibold text-royal-indigo-800 mb-1">Global Regions</div>
                <div className="text-sm text-muted-foreground">Data centers</div>
              </CardContent>
            </Card>

            <Card className="border-0 bg-white/80 backdrop-blur-sm text-center">
              <CardContent className="p-8">
                <Shield className="w-12 h-12 text-orange-600 mx-auto mb-4" />
                <div className="text-3xl font-bold text-orange-600 mb-2">0</div>
                <div className="font-semibold text-royal-indigo-800 mb-1">Security Incidents</div>
                <div className="text-sm text-muted-foreground">Last 90 days</div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Recent Incidents */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-plus-jakarta font-bold text-4xl text-royal-indigo-800 mb-6">Recent Incidents</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Transparency report of recent incidents and maintenance activities
            </p>
          </div>

          <div className="max-w-4xl mx-auto space-y-6">
            {recentIncidents.map((incident, index) => (
              <Card key={index} className="border-0 bg-white/80 backdrop-blur-sm">
                <CardContent className="p-8">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-green-500" />
                      <div>
                        <h3 className="font-semibold text-royal-indigo-800">{incident.title}</h3>
                        <p className="text-sm text-muted-foreground">{incident.date}</p>
                      </div>
                    </div>
                    <Badge className="bg-green-100 text-green-700">{incident.status}</Badge>
                  </div>
                  <div className="grid md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="font-medium text-royal-indigo-700">Duration: </span>
                      <span className="text-muted-foreground">{incident.duration}</span>
                    </div>
                    <div>
                      <span className="font-medium text-royal-indigo-700">Impact: </span>
                      <span className="text-muted-foreground">{incident.impact}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Subscribe to Updates */}
      <section className="py-20 bg-gradient-to-r from-royal-indigo-600 to-ashoka-blue-600">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-plus-jakarta font-bold text-4xl text-white mb-6">Stay Informed</h2>
          <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto">
            Subscribe to status updates and get notified about incidents, maintenance, and improvements.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Badge className="bg-white/20 text-white px-4 py-2">
              <Clock className="w-4 h-4 mr-2" />
              Real-time Updates
            </Badge>
            <Badge className="bg-white/20 text-white px-4 py-2">
              <AlertTriangle className="w-4 h-4 mr-2" />
              Incident Alerts
            </Badge>
          </div>
        </div>
      </section>
    </div>
  )
}
