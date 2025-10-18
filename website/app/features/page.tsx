import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  Fingerprint,
  CreditCard,
  BookOpen,
  MessageSquare,
  BarChart3,
  Users,
  Clock,
  Smartphone,
  QrCode,
  Bell,
  TrendingUp,
} from "lucide-react"

const features = [
  {
    category: "Attendance Management",
    icon: Fingerprint,
    color: "ashoka-blue",
    headline: "Attendance that runs like an empire",
    description: "Multi-modal attendance tracking with real-time insights and automated compliance.",
    capabilities: [
      {
        icon: Fingerprint,
        title: "Biometric Integration",
        description:
          "Seamless integration with fingerprint and face recognition devices from leading manufacturers like ZKTeco, eSSL, and Realtime.",
        benefits: ["99.9% accuracy", "Anti-spoofing technology", "Bulk enrollment support"],
      },
      {
        icon: QrCode,
        title: "RFID & QR Codes",
        description: "Student ID cards with RFID chips or QR codes for quick, contactless attendance marking.",
        benefits: ["Sub-second scanning", "Bulk card printing", "Lost card management"],
      },
      {
        icon: Smartphone,
        title: "Mobile App Marking",
        description: "Teachers can mark attendance on mobile devices with GPS verification and photo capture.",
        benefits: ["Offline capability", "GPS validation", "Photo verification"],
      },
      {
        icon: Clock,
        title: "Smart Rules Engine",
        description: "Automated late marking, grace periods, half-day calculations, and custom attendance policies.",
        benefits: ["Flexible policies", "Automated calculations", "Exception handling"],
      },
    ],
    integrations: ["ZKTeco", "eSSL", "Realtime", "Suprema", "Anviz"],
    metrics: { accuracy: "99.9%", speed: "<1 sec", uptime: "99.95%" },
  },
  {
    category: "Fee Management",
    icon: CreditCard,
    color: "leaf-gold",
    headline: "Revenue collection with royal precision",
    description: "Complete fee lifecycle management from structure setup to collection and reconciliation.",
    capabilities: [
      {
        icon: CreditCard,
        title: "Payment Gateway Integration",
        description: "Accept online payments through Razorpay, Stripe, PayU, and other leading payment processors.",
        benefits: ["Multiple payment modes", "Instant reconciliation", "Failed payment retry"],
      },
      {
        icon: Bell,
        title: "Automated Reminders",
        description: "Smart reminder system via SMS, email, and WhatsApp with escalation workflows.",
        benefits: ["Multi-channel reminders", "Escalation workflows", "Payment link generation"],
      },
      {
        icon: BarChart3,
        title: "Financial Analytics",
        description: "Real-time revenue tracking, collection efficiency metrics, and financial forecasting.",
        benefits: ["Revenue dashboards", "Collection analytics", "Forecasting models"],
      },
      {
        icon: Users,
        title: "Flexible Fee Structures",
        description: "Support for complex fee structures, scholarships, discounts, and installment plans.",
        benefits: ["Custom fee heads", "Scholarship management", "Installment tracking"],
      },
    ],
    integrations: ["Razorpay", "Stripe", "PayU", "CCAvenue", "Paytm"],
    metrics: { collection: "95%+", automation: "80%", reconciliation: "Real-time" },
  },
  {
    category: "Learning Management",
    icon: BookOpen,
    color: "royal-indigo",
    headline: "Knowledge delivery worthy of Takshashila",
    description: "Comprehensive LMS with content management, assessments, and progress tracking.",
    capabilities: [
      {
        icon: BookOpen,
        title: "Content Management",
        description: "Upload, organize, and deliver educational content with version control and access permissions.",
        benefits: ["Multi-format support", "Version control", "Access permissions"],
      },
      {
        icon: Users,
        title: "Online Examinations",
        description: "Create and conduct secure online exams with anti-cheating measures and auto-grading.",
        benefits: ["Secure exam environment", "Auto-grading", "Detailed analytics"],
      },
      {
        icon: TrendingUp,
        title: "Progress Tracking",
        description: "Monitor student progress with detailed analytics and personalized learning paths.",
        benefits: ["Learning analytics", "Progress visualization", "Intervention alerts"],
      },
      {
        icon: MessageSquare,
        title: "Assignment Management",
        description: "Create, distribute, and grade assignments with plagiarism detection and feedback tools.",
        benefits: ["Plagiarism detection", "Rubric-based grading", "Feedback tools"],
      },
    ],
    integrations: ["Google Classroom", "Microsoft Teams", "Zoom", "Moodle", "Canvas"],
    metrics: { engagement: "85%+", completion: "92%", satisfaction: "4.8/5" },
  },
]

export default function FeaturesPage() {
  return (
    <div className="min-h-screen bg-ivory">
      {/* Header */}
      <section className="py-24 ashoka-pattern">
        <div className="container mx-auto px-4 text-center">
          <Badge variant="outline" className="border-leaf-gold text-leaf-gold mb-4">
            Comprehensive Features
          </Badge>
          <h1 className="font-plus-jakarta font-bold text-5xl text-royal-indigo mb-6">
            Every Tool Your Institution Needs
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            From attendance to analytics, TaksilaSys provides a complete suite of tools designed for modern educational
            institutions with ancient wisdom principles.
          </p>
        </div>
      </section>

      {/* Feature Sections */}
      {features.map((feature, index) => (
        <section key={index} className={`py-20 ${index % 2 === 1 ? "bg-sandstone/5" : ""}`}>
          <div className="container mx-auto px-4">
            <div className="max-w-7xl mx-auto">
              {/* Section Header */}
              <div className="text-center mb-16">
                <div
                  className={`w-16 h-16 bg-${feature.color}/10 rounded-2xl flex items-center justify-center mx-auto mb-6`}
                >
                  <feature.icon className={`w-8 h-8 text-${feature.color}`} />
                </div>
                <h2 className="font-plus-jakarta font-bold text-4xl text-royal-indigo mb-4">{feature.headline}</h2>
                <p className="text-xl text-muted-foreground max-w-3xl mx-auto">{feature.description}</p>
              </div>

              {/* Capabilities Grid */}
              <div className="grid lg:grid-cols-2 gap-8 mb-16">
                {feature.capabilities.map((capability, capIndex) => (
                  <Card key={capIndex} className="border-sandstone/20 hover:shadow-lg transition-shadow">
                    <CardContent className="p-8">
                      <div className="flex items-start gap-4 mb-6">
                        <div
                          className={`w-12 h-12 bg-${feature.color}/10 rounded-xl flex items-center justify-center flex-shrink-0`}
                        >
                          <capability.icon className={`w-6 h-6 text-${feature.color}`} />
                        </div>
                        <div>
                          <h3 className="font-plus-jakarta font-bold text-xl text-royal-indigo mb-2">
                            {capability.title}
                          </h3>
                          <p className="text-muted-foreground leading-relaxed">{capability.description}</p>
                        </div>
                      </div>

                      <div className="space-y-2">
                        {capability.benefits.map((benefit, benefitIndex) => (
                          <div key={benefitIndex} className="flex items-center gap-2">
                            <div className="w-1.5 h-1.5 bg-leaf-gold rounded-full" />
                            <span className="text-sm text-muted-foreground">{benefit}</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Integrations & Metrics */}
              <div className="grid lg:grid-cols-2 gap-8">
                <Card className="border-sandstone/20">
                  <CardContent className="p-8">
                    <h3 className="font-plus-jakarta font-bold text-xl text-royal-indigo mb-4">Integrations</h3>
                    <div className="flex flex-wrap gap-2">
                      {feature.integrations.map((integration, intIndex) => (
                        <Badge key={intIndex} variant="outline" className="border-leaf-gold/30">
                          {integration}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-sandstone/20">
                  <CardContent className="p-8">
                    <h3 className="font-plus-jakarta font-bold text-xl text-royal-indigo mb-4">Performance Metrics</h3>
                    <div className="grid grid-cols-3 gap-4">
                      {Object.entries(feature.metrics).map(([key, value]) => (
                        <div key={key} className="text-center">
                          <div className={`text-2xl font-bold text-${feature.color} mb-1`}>{value}</div>
                          <div className="text-xs text-muted-foreground capitalize">{key}</div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-royal-indigo to-ashoka-blue">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-plus-jakarta font-bold text-4xl text-white mb-6">Experience All Features Risk-Free</h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Start your 30-day free trial and see how TaksilaSys can transform your institution's operations with
            comprehensive, integrated tools.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-royal-indigo hover:bg-sandstone px-8 py-6">
              Start Free Trial
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-royal-indigo px-8 py-6 bg-transparent"
            >
              Schedule Live Demo
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
