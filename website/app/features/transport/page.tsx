import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MapPin, Shield, Users, Smartphone, CheckCircle, Zap } from "lucide-react"

const transportFeatures = [
  {
    icon: MapPin,
    title: "Real-time GPS Tracking",
    description: "Live vehicle tracking with accurate location updates",
    features: [
      "Real-time vehicle location tracking",
      "Route optimization and planning",
      "Geofencing and alerts",
      "Historical route analysis",
      "Driver behavior monitoring",
      "Fuel consumption tracking",
    ],
  },
  {
    icon: Shield,
    title: "Safety & Security",
    description: "Comprehensive safety features for student transportation",
    features: [
      "Student boarding/alighting alerts",
      "Emergency panic button",
      "Speed limit monitoring",
      "Unauthorized route alerts",
      "Driver verification system",
      "Incident reporting",
    ],
  },
  {
    icon: Smartphone,
    title: "Parent Mobile App",
    description: "Dedicated mobile app for parents to track their child",
    features: [
      "Live bus tracking",
      "ETA notifications",
      "Pickup/drop alerts",
      "Route information",
      "Driver contact details",
      "Emergency contacts",
    ],
  },
]

const safetyMetrics = [
  { label: "On-time Performance", value: "96.5%", color: "green" },
  { label: "Safety Incidents", value: "0.02%", color: "red" },
  { label: "Parent Satisfaction", value: "4.8/5", color: "blue" },
  { label: "Route Efficiency", value: "92%", color: "purple" },
]

export default function TransportPage() {
  return (
    <div className="min-h-screen bg-ivory-50">
      {/* Header */}
      <section className="py-24 ashoka-pattern bg-gradient-to-br from-ivory-50 to-sandstone-50">
        <div className="container mx-auto px-4 text-center">
          <Badge variant="outline" className="border-leaf-gold-500 text-leaf-gold-600 mb-4">
            Transport Management
          </Badge>
          <h1 className="font-plus-jakarta font-bold text-5xl lg:text-6xl gradient-text mb-6">
            Safe Journeys, Peace of Mind
          </h1>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed mb-8">
            Complete transport management system with real-time GPS tracking, safety monitoring, and parent
            notifications. Ensure student safety with route optimization and comprehensive fleet management.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Badge className="bg-green-100 text-green-700">
              <CheckCircle className="w-4 h-4 mr-1" />
              Real-time Tracking
            </Badge>
            <Badge className="bg-blue-100 text-blue-700">
              <Shield className="w-4 h-4 mr-1" />
              Safety First
            </Badge>
            <Badge className="bg-purple-100 text-purple-700">
              <Users className="w-4 h-4 mr-1" />
              Parent Engagement
            </Badge>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-plus-jakarta font-bold text-4xl text-royal-indigo-800 mb-6">
              Complete Transport Solution
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Everything you need to manage school transportation safely and efficiently
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {transportFeatures.map((feature, index) => (
              <Card key={index} className="border-0 bg-white/80 backdrop-blur-sm hover:shadow-xl transition-shadow">
                <CardHeader>
                  <div className="w-12 h-12 bg-ashoka-blue-100 rounded-xl flex items-center justify-center mb-4">
                    <feature.icon className="w-6 h-6 text-ashoka-blue-600" />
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

      {/* Safety Metrics */}
      <section className="py-20 bg-gradient-to-r from-sandstone-50 to-ivory-100">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-plus-jakarta font-bold text-4xl text-royal-indigo-800 mb-6">Safety Performance</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Track key safety and performance metrics across your transport fleet
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {safetyMetrics.map((metric, index) => (
              <Card key={index} className="border-0 bg-white/80 backdrop-blur-sm text-center">
                <CardContent className="p-8">
                  <div
                    className={`text-4xl font-bold mb-2 ${
                      metric.color === "green"
                        ? "text-green-600"
                        : metric.color === "red"
                          ? "text-red-600"
                          : metric.color === "blue"
                            ? "text-blue-600"
                            : "text-purple-600"
                    }`}
                  >
                    {metric.value}
                  </div>
                  <div className="font-semibold text-royal-indigo-800">{metric.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-royal-indigo-600 to-ashoka-blue-600">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-plus-jakarta font-bold text-4xl text-white mb-6">Ensure Student Safety Today</h2>
          <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto">
            Give parents peace of mind with real-time tracking and comprehensive safety features.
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
              See Transport Demo
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
