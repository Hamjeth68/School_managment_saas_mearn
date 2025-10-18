import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Fingerprint,
  QrCode,
  Smartphone,
  Clock,
  Users,
  BarChart3,
  Shield,
  Zap,
  CheckCircle,
  Camera,
  ArrowRight,
} from "lucide-react"

const attendanceFeatures = [
  {
    icon: Fingerprint,
    title: "Biometric Integration",
    description: "Seamless integration with fingerprint and face recognition devices",
    benefits: [
      "99.9% accuracy in identification",
      "Anti-spoofing technology",
      "Works with leading device brands",
      "Bulk enrollment support",
    ],
    devices: ["ZKTeco", "eSSL", "Realtime", "Suprema", "Anviz"],
  },
  {
    icon: QrCode,
    title: "RFID & QR Codes",
    description: "Contactless attendance marking with student ID cards",
    benefits: [
      "Sub-second scanning speed",
      "Bulk card printing support",
      "Lost card management",
      "Custom card designs",
    ],
    devices: ["RFID Readers", "QR Scanners", "Mobile Apps", "Web Interface"],
  },
  {
    icon: Smartphone,
    title: "Mobile Attendance",
    description: "Teacher-controlled attendance via mobile app",
    benefits: [
      "GPS location verification",
      "Photo capture for verification",
      "Offline capability",
      "Bulk marking options",
    ],
    devices: ["iOS App", "Android App", "Web Browser", "Tablet Support"],
  },
  {
    icon: Camera,
    title: "Face Recognition",
    description: "Advanced AI-powered facial recognition system",
    benefits: [
      "Contactless and hygienic",
      "Mask detection capability",
      "Temperature screening integration",
      "Multiple face enrollment",
    ],
    devices: ["Face Recognition Cameras", "Thermal Scanners", "Access Control", "Mobile Recognition"],
  },
]

const smartFeatures = [
  {
    icon: Clock,
    title: "Smart Rules Engine",
    description: "Automated attendance policies and calculations",
    features: [
      "Late marking with configurable grace periods",
      "Half-day calculations",
      "Holiday and weekend handling",
      "Custom attendance policies per class",
      "Automatic absence notifications",
    ],
  },
  {
    icon: BarChart3,
    title: "Real-time Analytics",
    description: "Comprehensive attendance insights and reporting",
    features: [
      "Daily, weekly, monthly reports",
      "Attendance percentage tracking",
      "Trend analysis and predictions",
      "Parent notification triggers",
      "Defaulter identification",
    ],
  },
  {
    icon: Shield,
    title: "Data Security",
    description: "Enterprise-grade security for biometric data",
    features: [
      "Encrypted biometric templates",
      "GDPR compliant data handling",
      "Access control and audit logs",
      "Secure data transmission",
      "Regular security audits",
    ],
  },
]

const integrationBenefits = [
  {
    title: "For Schools",
    benefits: [
      "Eliminate proxy attendance",
      "Reduce administrative workload",
      "Improve student safety",
      "Generate compliance reports",
    ],
    stats: { accuracy: "99.9%", timeSaved: "5hrs/day", improvement: "85%" },
  },
  {
    title: "For Teachers",
    benefits: [
      "Quick class attendance marking",
      "Real-time student presence data",
      "Automated late notifications",
      "Easy makeup class tracking",
    ],
    stats: { timeReduction: "80%", efficiency: "95%", satisfaction: "4.8/5" },
  },
  {
    title: "For Parents",
    benefits: [
      "Real-time attendance notifications",
      "Historical attendance tracking",
      "Absence explanation submission",
      "Attendance percentage monitoring",
    ],
    stats: { notifications: "Real-time", engagement: "90%", transparency: "100%" },
  },
]

const caseStudy = {
  school: "Delhi Public School, Gurgaon",
  challenge: "Managing attendance for 2000+ students across multiple buildings with frequent proxy attendance issues.",
  solution:
    "Implemented TaksilaSys biometric attendance system with face recognition and RFID backup, integrated with parent notification system.",
  results: [
    { metric: "Proxy Attendance", value: "0%", description: "Completely eliminated" },
    { metric: "Time Saved", value: "6hrs/day", description: "Administrative time" },
    { metric: "Parent Satisfaction", value: "98%", description: "Real-time notifications" },
    { metric: "Attendance Accuracy", value: "99.9%", description: "Data accuracy" },
  ],
  testimonial:
    "TaksilaSys transformed our attendance system. What used to take hours now happens automatically, and parents love the real-time updates.",
  author: "Dr. Priya Sharma, Principal",
}

export default function AttendancePage() {
  return (
    <div className="min-h-screen bg-ivory-50">
      {/* Header */}
      <section className="py-24 ashoka-pattern bg-gradient-to-br from-ivory-50 to-sandstone-50">
        <div className="container mx-auto px-4 text-center">
          <Badge variant="outline" className="border-leaf-gold-500 text-leaf-gold-600 mb-4">
            Attendance Management
          </Badge>
          <h1 className="font-plus-jakarta font-bold text-5xl lg:text-6xl gradient-text mb-6">
            Attendance That Runs Like an Empire
          </h1>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed mb-8">
            Multi-modal attendance tracking with real-time insights and automated compliance. From biometric devices to
            mobile apps, ensure accurate attendance recording with Mauryan precision.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <Badge className="bg-green-100 text-green-700">
              <CheckCircle className="w-4 h-4 mr-1" />
              99.9% Accuracy
            </Badge>
            <Badge className="bg-blue-100 text-blue-700">
              <Zap className="w-4 h-4 mr-1" />
              Real-time Tracking
            </Badge>
            <Badge className="bg-purple-100 text-purple-700">
              <Users className="w-4 h-4 mr-1" />
              Multi-device Support
            </Badge>
          </div>
        </div>
      </section>

      {/* Attendance Methods */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-plus-jakarta font-bold text-4xl text-royal-indigo-800 mb-6">
              Multiple Attendance Methods
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Choose from various attendance marking methods or use them in combination for maximum flexibility and
              accuracy
            </p>
          </div>

          <Tabs defaultValue="biometric" className="max-w-7xl mx-auto">
            <TabsList className="grid w-full grid-cols-4 mb-12 bg-white/50 backdrop-blur-sm">
              <TabsTrigger value="biometric">Biometric</TabsTrigger>
              <TabsTrigger value="rfid">RFID & QR</TabsTrigger>
              <TabsTrigger value="mobile">Mobile App</TabsTrigger>
              <TabsTrigger value="face">Face Recognition</TabsTrigger>
            </TabsList>

            {attendanceFeatures.map((method, index) => (
              <TabsContent
                key={index}
                value={method.title.toLowerCase().split(" ")[0].replace("&", "")}
                className="space-y-8"
              >
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                  <div>
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-16 h-16 bg-ashoka-blue-100 rounded-2xl flex items-center justify-center">
                        <method.icon className="w-8 h-8 text-ashoka-blue-600" />
                      </div>
                      <div>
                        <h3 className="font-plus-jakarta font-bold text-3xl text-royal-indigo-800">{method.title}</h3>
                        <p className="text-lg text-muted-foreground">{method.description}</p>
                      </div>
                    </div>

                    <div className="space-y-4 mb-8">
                      {method.benefits.map((benefit, benefitIndex) => (
                        <div key={benefitIndex} className="flex items-center gap-3">
                          <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                          <span className="text-muted-foreground">{benefit}</span>
                        </div>
                      ))}
                    </div>

                    <div>
                      <h4 className="font-semibold text-royal-indigo-800 mb-3">Compatible Devices</h4>
                      <div className="flex flex-wrap gap-2">
                        {method.devices.map((device, deviceIndex) => (
                          <Badge key={deviceIndex} variant="outline" className="border-leaf-gold-200">
                            {device}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="relative">
                    <div className="bg-white/90 backdrop-blur-md rounded-3xl shadow-2xl border border-white/20 p-8">
                      <div className="text-center mb-6">
                        <h4 className="font-semibold text-royal-indigo-800 mb-2">Live Demo</h4>
                        <p className="text-sm text-muted-foreground">See {method.title} in action</p>
                      </div>
                      <div className="bg-gradient-to-br from-ashoka-blue-50 to-ashoka-blue-100 rounded-2xl p-6 text-center">
                        <method.icon className="w-16 h-16 text-ashoka-blue-600 mx-auto mb-4" />
                        <div className="text-2xl font-bold text-ashoka-blue-700 mb-2">98.7%</div>
                        <div className="text-sm text-ashoka-blue-600">Success Rate Today</div>
                      </div>
                    </div>
                  </div>
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>

      {/* Smart Features */}
      <section className="py-20 bg-gradient-to-r from-sandstone-50 to-ivory-100">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-plus-jakarta font-bold text-4xl text-royal-indigo-800 mb-6">
              Smart Attendance Features
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Beyond basic attendance marking - intelligent features that automate complex attendance management
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {smartFeatures.map((feature, index) => (
              <Card key={index} className="border-0 bg-white/80 backdrop-blur-sm hover:shadow-xl transition-shadow">
                <CardHeader>
                  <div className="w-12 h-12 bg-leaf-gold-100 rounded-xl flex items-center justify-center mb-4">
                    <feature.icon className="w-6 h-6 text-leaf-gold-600" />
                  </div>
                  <CardTitle className="text-xl font-plus-jakarta text-royal-indigo-800">{feature.title}</CardTitle>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardHeader>
                <CardContent className="space-y-3">
                  {feature.features.map((item, itemIndex) => (
                    <div key={itemIndex} className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-ashoka-blue-500 rounded-full mt-2 flex-shrink-0" />
                      <span className="text-sm text-muted-foreground">{item}</span>
                    </div>
                  ))}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits by Role */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-plus-jakarta font-bold text-4xl text-royal-indigo-800 mb-6">Benefits for Everyone</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              See how TaksilaSys attendance management benefits different stakeholders in your institution
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {integrationBenefits.map((role, index) => (
              <Card key={index} className="border-0 bg-white/80 backdrop-blur-sm hover:shadow-xl transition-shadow">
                <CardHeader>
                  <CardTitle className="text-xl font-plus-jakarta text-royal-indigo-800">{role.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-3">
                    {role.benefits.map((benefit, benefitIndex) => (
                      <div key={benefitIndex} className="flex items-start gap-3">
                        <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-muted-foreground">{benefit}</span>
                      </div>
                    ))}
                  </div>

                  <div className="bg-gradient-to-r from-sandstone-50 to-ivory-100 rounded-xl p-4">
                    <h4 className="font-semibold text-royal-indigo-700 mb-3 text-sm">Key Metrics</h4>
                    <div className="grid grid-cols-3 gap-3">
                      {Object.entries(role.stats).map(([key, value]) => (
                        <div key={key} className="text-center">
                          <div className="text-lg font-bold text-ashoka-blue-600">{value}</div>
                          <div className="text-xs text-muted-foreground capitalize">
                            {key.replace(/([A-Z])/g, " $1").trim()}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Case Study */}
      <section className="py-20 bg-gradient-to-r from-sandstone-50 to-ivory-100">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-plus-jakarta font-bold text-4xl text-royal-indigo-800 mb-6">Success Story</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              See how {caseStudy.school} transformed their attendance management
            </p>
          </div>

          <Card className="max-w-6xl mx-auto border-0 bg-white/80 backdrop-blur-sm">
            <CardContent className="p-12">
              <div className="grid lg:grid-cols-2 gap-12">
                <div className="space-y-8">
                  <div>
                    <h3 className="font-plus-jakarta font-bold text-2xl text-royal-indigo-800 mb-4">
                      {caseStudy.school}
                    </h3>
                    <div className="space-y-4">
                      <div>
                        <h4 className="font-semibold text-royal-indigo-700 mb-2">Challenge</h4>
                        <p className="text-muted-foreground text-sm">{caseStudy.challenge}</p>
                      </div>
                      <div>
                        <h4 className="font-semibold text-royal-indigo-700 mb-2">Solution</h4>
                        <p className="text-muted-foreground text-sm">{caseStudy.solution}</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-royal-indigo-50 rounded-xl p-6">
                    <p className="text-royal-indigo-700 italic mb-4">"{caseStudy.testimonial}"</p>
                    <div className="text-sm font-medium text-royal-indigo-800">{caseStudy.author}</div>
                  </div>
                </div>

                <div className="space-y-6">
                  <h4 className="font-semibold text-royal-indigo-700 text-center">Results Achieved</h4>
                  <div className="grid grid-cols-2 gap-6">
                    {caseStudy.results.map((result, index) => (
                      <div key={index} className="text-center">
                        <div className="text-3xl font-bold text-ashoka-blue-600 mb-2">{result.value}</div>
                        <div className="font-medium text-royal-indigo-800 mb-1">{result.metric}</div>
                        <div className="text-xs text-muted-foreground">{result.description}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Implementation */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-plus-jakarta font-bold text-4xl text-royal-indigo-800 mb-6">
              Quick Implementation Process
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Get your attendance system up and running in just a few days
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {[
              {
                step: "1",
                title: "Device Setup",
                description: "Install and configure biometric devices",
                time: "Day 1",
              },
              {
                step: "2",
                title: "Data Import",
                description: "Upload student and staff information",
                time: "Day 2",
              },
              {
                step: "3",
                title: "Enrollment",
                description: "Register biometric templates",
                time: "Day 3-4",
              },
              {
                step: "4",
                title: "Go Live",
                description: "Start real-time attendance tracking",
                time: "Day 5",
              },
            ].map((step, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-ashoka-blue-600 text-white rounded-2xl flex items-center justify-center mx-auto mb-6 text-xl font-bold">
                  {step.step}
                </div>
                <h3 className="font-plus-jakarta font-bold text-xl text-royal-indigo-800 mb-3">{step.title}</h3>
                <p className="text-muted-foreground mb-2">{step.description}</p>
                <Badge variant="outline" className="text-xs">
                  {step.time}
                </Badge>
                {index < 3 && (
                  <ArrowRight className="hidden md:block absolute top-8 -right-4 w-6 h-6 text-muted-foreground" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-royal-indigo-600 to-ashoka-blue-600">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-plus-jakarta font-bold text-4xl text-white mb-6">
            Ready to Revolutionize Your Attendance?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto">
            Join hundreds of institutions that have eliminated attendance hassles with TaksilaSys. Start your free trial
            and see the difference accurate, automated attendance makes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-royal-indigo-600 hover:bg-ivory-100 px-8 py-6">
              Start Free Trial
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-royal-indigo-600 px-8 py-6 bg-transparent"
            >
              Schedule Demo
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
