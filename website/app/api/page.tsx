import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Code, Globe, Key, Zap, Shield, BookOpen, ExternalLink, Copy } from "lucide-react"

const apiFeatures = [
  {
    title: "RESTful API",
    description: "Complete REST API with JSON responses",
    endpoints: "200+",
    icon: Globe,
  },
  {
    title: "Authentication",
    description: "OAuth 2.0 and API key authentication",
    security: "Enterprise-grade",
    icon: Key,
  },
  {
    title: "Rate Limiting",
    description: "Intelligent rate limiting and throttling",
    limits: "1000 req/min",
    icon: Zap,
  },
  {
    title: "Webhooks",
    description: "Real-time event notifications",
    events: "50+ events",
    icon: Shield,
  },
]

const codeExamples = {
  authentication: `curl -X POST https://api.taksilasys.com/auth/token \\
  -H "Content-Type: application/json" \\
  -d '{
    "client_id": "your_client_id",
    "client_secret": "your_client_secret",
    "grant_type": "client_credentials"
  }'`,

  students: `curl -X GET https://api.taksilasys.com/v1/students \\
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \\
  -H "Content-Type: application/json"`,

  attendance: `curl -X POST https://api.taksilasys.com/v1/attendance \\
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \\
  -H "Content-Type: application/json" \\
  -d '{
    "student_id": "12345",
    "date": "2024-01-15",
    "status": "present",
    "timestamp": "2024-01-15T09:00:00Z"
  }'`,

  webhook: `{
  "event": "student.attendance.marked",
  "timestamp": "2024-01-15T09:00:00Z",
  "data": {
    "student_id": "12345",
    "student_name": "John Doe",
    "class": "10-A",
    "status": "present",
    "marked_by": "teacher_123"
  }
}`,
}

export default function APIPage() {
  return (
    <div className="min-h-screen bg-ivory-50">
      {/* Header */}
      <section className="py-24 ashoka-pattern bg-gradient-to-br from-ivory-50 to-sandstone-50">
        <div className="container mx-auto px-4 text-center">
          <Badge variant="outline" className="border-leaf-gold-500 text-leaf-gold-600 mb-4">
            Developer API
          </Badge>
          <h1 className="font-plus-jakarta font-bold text-5xl lg:text-6xl gradient-text mb-6">
            Build with TaksilaSys API
          </h1>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed mb-8">
            Powerful REST API to integrate TaksilaSys with your existing systems. Complete documentation, SDKs, and
            developer tools to build custom solutions.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Badge className="bg-green-100 text-green-700">
              <Code className="w-4 h-4 mr-1" />
              200+ Endpoints
            </Badge>
            <Badge className="bg-blue-100 text-blue-700">
              <Shield className="w-4 h-4 mr-1" />
              Enterprise Security
            </Badge>
            <Badge className="bg-purple-100 text-purple-700">
              <BookOpen className="w-4 h-4 mr-1" />
              Complete Documentation
            </Badge>
          </div>
        </div>
      </section>

      {/* API Features */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-plus-jakarta font-bold text-4xl text-royal-indigo-800 mb-6">API Features</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Everything you need to build powerful integrations
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
            {apiFeatures.map((feature, index) => (
              <Card key={index} className="border-0 bg-white/80 backdrop-blur-sm hover:shadow-lg transition-shadow">
                <CardHeader className="text-center">
                  <div className="w-12 h-12 bg-ashoka-blue-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <feature.icon className="w-6 h-6 text-ashoka-blue-600" />
                  </div>
                  <CardTitle className="text-xl font-plus-jakarta text-royal-indigo-800">{feature.title}</CardTitle>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </CardHeader>
                <CardContent className="text-center">
                  <div className="text-2xl font-bold text-leaf-gold-600">
                    {feature.endpoints || feature.security || feature.limits || feature.events}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Code Examples */}
      <section className="py-20 bg-gradient-to-r from-sandstone-50 to-ivory-100">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-plus-jakarta font-bold text-4xl text-royal-indigo-800 mb-6">Code Examples</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Get started quickly with these code examples
            </p>
          </div>

          <div className="max-w-6xl mx-auto">
            <Tabs defaultValue="authentication" className="w-full">
              <TabsList className="grid w-full grid-cols-4 mb-8 bg-white/50 backdrop-blur-sm">
                <TabsTrigger value="authentication">Authentication</TabsTrigger>
                <TabsTrigger value="students">Get Students</TabsTrigger>
                <TabsTrigger value="attendance">Mark Attendance</TabsTrigger>
                <TabsTrigger value="webhook">Webhook</TabsTrigger>
              </TabsList>

              {Object.entries(codeExamples).map(([key, code]) => (
                <TabsContent key={key} value={key}>
                  <Card className="border-0 bg-gray-900 text-green-400">
                    <CardHeader className="flex flex-row items-center justify-between">
                      <CardTitle className="text-white capitalize">{key} Example</CardTitle>
                      <Button variant="outline" size="sm" className="bg-transparent border-gray-600 text-gray-300">
                        <Copy className="w-4 h-4 mr-2" />
                        Copy
                      </Button>
                    </CardHeader>
                    <CardContent>
                      <pre className="text-sm overflow-x-auto">
                        <code>{code}</code>
                      </pre>
                    </CardContent>
                  </Card>
                </TabsContent>
              ))}
            </Tabs>
          </div>
        </div>
      </section>

      {/* Documentation Links */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-plus-jakarta font-bold text-4xl text-royal-indigo-800 mb-6">Developer Resources</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Everything you need to get started with TaksilaSys API
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <Card className="border-0 bg-white/80 backdrop-blur-sm hover:shadow-lg transition-shadow">
              <CardContent className="p-8 text-center">
                <BookOpen className="w-12 h-12 text-royal-indigo-600 mx-auto mb-4" />
                <h3 className="font-plus-jakarta font-bold text-xl text-royal-indigo-800 mb-3">API Documentation</h3>
                <p className="text-muted-foreground mb-6">Complete API reference with examples and use cases</p>
                <Button className="w-full bg-royal-indigo-600 hover:bg-royal-indigo-700">
                  View Docs
                  <ExternalLink className="w-4 h-4 ml-2" />
                </Button>
              </CardContent>
            </Card>

            <Card className="border-0 bg-white/80 backdrop-blur-sm hover:shadow-lg transition-shadow">
              <CardContent className="p-8 text-center">
                <Code className="w-12 h-12 text-leaf-gold-600 mx-auto mb-4" />
                <h3 className="font-plus-jakarta font-bold text-xl text-royal-indigo-800 mb-3">SDKs & Libraries</h3>
                <p className="text-muted-foreground mb-6">JavaScript/TypeScript SDKs for rapid development</p>
                <Button className="w-full bg-leaf-gold-600 hover:bg-leaf-gold-700">
                  Download SDK
                  <ExternalLink className="w-4 h-4 ml-2" />
                </Button>
              </CardContent>
            </Card>

            <Card className="border-0 bg-white/80 backdrop-blur-sm hover:shadow-lg transition-shadow">
              <CardContent className="p-8 text-center">
                <Zap className="w-12 h-12 text-ashoka-blue-600 mx-auto mb-4" />
                <h3 className="font-plus-jakarta font-bold text-xl text-royal-indigo-800 mb-3">Postman Collection</h3>
                <p className="text-muted-foreground mb-6">Ready-to-use Postman collection for API testing</p>
                <Button className="w-full bg-ashoka-blue-600 hover:bg-ashoka-blue-700">
                  Import Collection
                  <ExternalLink className="w-4 h-4 ml-2" />
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-royal-indigo-600 to-ashoka-blue-600">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-plus-jakarta font-bold text-4xl text-white mb-6">Start Building Today</h2>
          <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto">
            Get your API keys and start integrating TaksilaSys with your applications.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-royal-indigo-600 hover:bg-ivory-100 px-8 py-6">
              <Key className="w-5 h-5 mr-2" />
              Get API Keys
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-royal-indigo-600 px-8 py-6 bg-transparent"
            >
              <BookOpen className="w-5 h-5 mr-2" />
              View Documentation
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
