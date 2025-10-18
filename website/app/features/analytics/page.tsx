import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { BarChart3, TrendingUp, Target, Users, DollarSign, CheckCircle, Zap, Eye, Brain } from "lucide-react"

const analyticsFeatures = [
  {
    icon: BarChart3,
    title: "Performance Analytics",
    description: "Comprehensive insights into student and institutional performance",
    features: [
      "Student performance tracking",
      "Class-wise analytics",
      "Subject performance analysis",
      "Attendance correlation",
      "Grade distribution reports",
      "Trend analysis",
    ],
  },
  {
    icon: DollarSign,
    title: "Financial Analytics",
    description: "Complete financial insights and revenue optimization",
    features: [
      "Revenue tracking and forecasting",
      "Fee collection analytics",
      "Expense management",
      "Profit margin analysis",
      "Budget vs actual reports",
      "Financial KPI dashboard",
    ],
  },
  {
    icon: Users,
    title: "Operational Analytics",
    description: "Optimize operations with data-driven insights",
    features: [
      "Staff performance metrics",
      "Resource utilization",
      "Capacity planning",
      "Efficiency measurements",
      "Process optimization",
      "Operational KPIs",
    ],
  },
]

const dashboardMetrics = [
  { title: "Student Performance", value: "85%", trend: "+5%", color: "green" },
  { title: "Fee Collection", value: "₹2.4Cr", trend: "+12%", color: "blue" },
  { title: "Attendance Rate", value: "94.2%", trend: "+2.1%", color: "purple" },
  { title: "Parent Satisfaction", value: "4.8/5", trend: "+0.3", color: "orange" },
]

export default function AnalyticsPage() {
  return (
    <div className="min-h-screen bg-ivory-50">
      {/* Header */}
      <section className="py-24 ashoka-pattern bg-gradient-to-br from-ivory-50 to-sandstone-50">
        <div className="container mx-auto px-4 text-center">
          <Badge variant="outline" className="border-leaf-gold-500 text-leaf-gold-600 mb-4">
            Analytics & Insights
          </Badge>
          <h1 className="font-plus-jakarta font-bold text-5xl lg:text-6xl gradient-text mb-6">
            Data-Driven Decision Making
          </h1>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed mb-8">
            Transform raw data into actionable insights with comprehensive analytics and reporting. Make informed
            decisions with real-time dashboards and predictive analytics.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Badge className="bg-green-100 text-green-700">
              <Eye className="w-4 h-4 mr-1" />
              Real-time Insights
            </Badge>
            <Badge className="bg-blue-100 text-blue-700">
              <Brain className="w-4 h-4 mr-1" />
              Predictive Analytics
            </Badge>
            <Badge className="bg-purple-100 text-purple-700">
              <Target className="w-4 h-4 mr-1" />
              Actionable Data
            </Badge>
          </div>
        </div>
      </section>

      {/* Analytics Features */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-plus-jakarta font-bold text-4xl text-royal-indigo-800 mb-6">
              Comprehensive Analytics Suite
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Get insights across all aspects of your educational institution
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {analyticsFeatures.map((feature, index) => (
              <Card key={index} className="border-0 bg-white/80 backdrop-blur-sm hover:shadow-xl transition-shadow">
                <CardHeader>
                  <div className="w-12 h-12 bg-royal-indigo-100 rounded-xl flex items-center justify-center mb-4">
                    <feature.icon className="w-6 h-6 text-royal-indigo-600" />
                  </div>
                  <CardTitle className="text-xl font-plus-jakarta text-royal-indigo-800">{feature.title}</CardTitle>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardHeader>
                <CardContent className="space-y-3">
                  {feature.features.map((item, itemIndex) => (
                    <div key={itemIndex} className="flex items-start gap-3">
                      <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-muted-foreground">{item}</span>
                    </div>
                  ))}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Dashboard Preview */}
      <section className="py-20 bg-gradient-to-r from-sandstone-50 to-ivory-100">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-plus-jakarta font-bold text-4xl text-royal-indigo-800 mb-6">Live Dashboard</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Real-time metrics and KPIs at your fingertips
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {dashboardMetrics.map((metric, index) => (
              <Card key={index} className="border-0 bg-white/80 backdrop-blur-sm">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold text-royal-indigo-800 text-sm">{metric.title}</h3>
                    <TrendingUp
                      className={`w-4 h-4 ${
                        metric.color === "green"
                          ? "text-green-500"
                          : metric.color === "blue"
                            ? "text-blue-500"
                            : metric.color === "purple"
                              ? "text-purple-500"
                              : "text-orange-500"
                      }`}
                    />
                  </div>
                  <div
                    className={`text-2xl font-bold mb-2 ${
                      metric.color === "green"
                        ? "text-green-600"
                        : metric.color === "blue"
                          ? "text-blue-600"
                          : metric.color === "purple"
                            ? "text-purple-600"
                            : "text-orange-600"
                    }`}
                  >
                    {metric.value}
                  </div>
                  <div className="text-sm text-green-600">{metric.trend} from last month</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-royal-indigo-600 to-ashoka-blue-600">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-plus-jakarta font-bold text-4xl text-white mb-6">Make Data-Driven Decisions</h2>
          <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto">
            Transform your institution with powerful analytics and actionable insights.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-royal-indigo-600 hover:bg-ivory-100 px-8 py-6">
              <Zap className="w-5 h-5 mr-2" />
              Start Free Trial
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-royal-indigo-600 px-8 py-6 bg-transparent"
            >
              See Analytics Demo
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
