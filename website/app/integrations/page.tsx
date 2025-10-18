import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Fingerprint,
  CreditCard,
  MessageSquare,
  Cloud,
  Zap,
  Globe,
  Code,
  Settings,
  CheckCircle,
  ExternalLink,
} from "lucide-react"

const integrationCategories = [
  {
    id: "hardware",
    title: "Hardware Integrations",
    icon: Fingerprint,
    description: "Seamless connectivity with biometric devices, RFID systems, and GPS trackers",
    integrations: [
      {
        name: "ZKTeco",
        type: "Biometric Devices",
        description: "Fingerprint and face recognition devices",
        features: ["Real-time sync", "Bulk enrollment", "Anti-spoofing"],
        status: "verified",
        logo: "/placeholder.svg?height=40&width=120&text=ZKTeco",
      },
      {
        name: "eSSL",
        type: "Access Control",
        description: "Time attendance and access control systems",
        features: ["Multi-modal authentication", "Cloud connectivity", "Mobile app"],
        status: "verified",
        logo: "/placeholder.svg?height=40&width=120&text=eSSL",
      },
      {
        name: "Realtime",
        type: "Biometric Solutions",
        description: "Advanced biometric attendance systems",
        features: ["Face recognition", "Temperature screening", "Mask detection"],
        status: "verified",
        logo: "/placeholder.svg?height=40&width=120&text=Realtime",
      },
      {
        name: "Suprema",
        type: "Access Control",
        description: "Enterprise-grade access control solutions",
        features: ["Multi-factor authentication", "Mobile credentials", "Cloud management"],
        status: "verified",
        logo: "/placeholder.svg?height=40&width=120&text=Suprema",
      },
      {
        name: "RFID Solutions",
        type: "Card Systems",
        description: "Student ID cards with RFID technology",
        features: ["Contactless scanning", "Bulk printing", "Lost card management"],
        status: "verified",
        logo: "/placeholder.svg?height=40&width=120&text=RFID",
      },
      {
        name: "GPS Trackers",
        type: "Vehicle Tracking",
        description: "Real-time bus and vehicle tracking systems",
        features: ["Live tracking", "Geofencing", "Route optimization"],
        status: "verified",
        logo: "/placeholder.svg?height=40&width=120&text=GPS",
      },
    ],
  },
  {
    id: "payments",
    title: "Payment Gateways",
    icon: CreditCard,
    description: "Secure payment processing with leading financial service providers",
    integrations: [
      {
        name: "Razorpay",
        type: "Payment Gateway",
        description: "Complete payment solution for Indian businesses",
        features: ["UPI, Cards, Wallets", "Instant settlements", "Smart routing"],
        status: "verified",
        logo: "/placeholder.svg?height=40&width=120&text=Razorpay",
      },
      {
        name: "Stripe",
        type: "Global Payments",
        description: "International payment processing platform",
        features: ["Global coverage", "Subscription billing", "Fraud protection"],
        status: "verified",
        logo: "/placeholder.svg?height=40&width=120&text=Stripe",
      },
      {
        name: "PayU",
        type: "Payment Solutions",
        description: "Leading payment technology company",
        features: ["Multiple payment modes", "Risk management", "Analytics"],
        status: "verified",
        logo: "/placeholder.svg?height=40&width=120&text=PayU",
      },
      {
        name: "CCAvenue",
        type: "Payment Gateway",
        description: "Comprehensive payment gateway solution",
        features: ["200+ payment options", "Multi-currency", "Mobile payments"],
        status: "verified",
        logo: "/placeholder.svg?height=40&width=120&text=CCAvenue",
      },
      {
        name: "Paytm",
        type: "Digital Payments",
        description: "Digital payment and financial services",
        features: ["QR code payments", "Wallet integration", "Business dashboard"],
        status: "verified",
        logo: "/placeholder.svg?height=40&width=120&text=Paytm",
      },
      {
        name: "PhonePe",
        type: "UPI Payments",
        description: "UPI-based payment solutions",
        features: ["Instant payments", "QR codes", "Payment links"],
        status: "verified",
        logo: "/placeholder.svg?height=40&width=120&text=PhonePe",
      },
    ],
  },
  {
    id: "communication",
    title: "Communication Platforms",
    icon: MessageSquare,
    description: "Multi-channel communication through SMS, email, and messaging apps",
    integrations: [
      {
        name: "WhatsApp Business API",
        type: "Messaging",
        description: "Official WhatsApp integration for business communication",
        features: ["Rich media messages", "Templates", "Chatbots"],
        status: "verified",
        logo: "/placeholder.svg?height=40&width=120&text=WhatsApp",
      },
      {
        name: "Twilio",
        type: "SMS & Voice",
        description: "Cloud communications platform",
        features: ["Global SMS", "Voice calls", "Programmable messaging"],
        status: "verified",
        logo: "/placeholder.svg?height=40&width=120&text=Twilio",
      },
      {
        name: "SendGrid",
        type: "Email Delivery",
        description: "Email delivery and marketing platform",
        features: ["Transactional emails", "Marketing campaigns", "Analytics"],
        status: "verified",
        logo: "/placeholder.svg?height=40&width=120&text=SendGrid",
      },
      {
        name: "MSG91",
        type: "SMS Gateway",
        description: "Cloud communication platform for India",
        features: ["Bulk SMS", "OTP services", "Voice calls"],
        status: "verified",
        logo: "/placeholder.svg?height=40&width=120&text=MSG91",
      },
      {
        name: "Firebase Cloud Messaging",
        type: "Push Notifications",
        description: "Cross-platform messaging solution",
        features: ["Push notifications", "In-app messaging", "Analytics"],
        status: "verified",
        logo: "/placeholder.svg?height=40&width=120&text=Firebase",
      },
      {
        name: "Mailchimp",
        type: "Email Marketing",
        description: "Email marketing and automation platform",
        features: ["Email campaigns", "Automation", "Audience segmentation"],
        status: "verified",
        logo: "/placeholder.svg?height=40&width=120&text=Mailchimp",
      },
    ],
  },
  {
    id: "productivity",
    title: "Productivity & Collaboration",
    icon: Cloud,
    description: "Integration with popular productivity and collaboration tools",
    integrations: [
      {
        name: "Google Workspace",
        type: "Productivity Suite",
        description: "Complete productivity and collaboration platform",
        features: ["SSO integration", "Calendar sync", "Drive storage"],
        status: "verified",
        logo: "/placeholder.svg?height=40&width=120&text=Google",
      },
      {
        name: "Microsoft 365",
        type: "Office Suite",
        description: "Microsoft's productivity and collaboration tools",
        features: ["Office apps", "Teams integration", "OneDrive sync"],
        status: "verified",
        logo: "/placeholder.svg?height=40&width=120&text=Microsoft",
      },
      {
        name: "Zoom",
        type: "Video Conferencing",
        description: "Video conferencing and webinar platform",
        features: ["Virtual classrooms", "Recording", "Breakout rooms"],
        status: "verified",
        logo: "/placeholder.svg?height=40&width=120&text=Zoom",
      },
      {
        name: "Google Meet",
        type: "Video Meetings",
        description: "Secure video conferencing solution",
        features: ["HD video calls", "Screen sharing", "Live captions"],
        status: "verified",
        logo: "/placeholder.svg?height=40&width=120&text=Meet",
      },
      {
        name: "Slack",
        type: "Team Communication",
        description: "Business communication platform",
        features: ["Channels", "File sharing", "App integrations"],
        status: "verified",
        logo: "/placeholder.svg?height=40&width=120&text=Slack",
      },
      {
        name: "Dropbox",
        type: "Cloud Storage",
        description: "Cloud storage and file synchronization",
        features: ["File sync", "Sharing", "Version history"],
        status: "verified",
        logo: "/placeholder.svg?height=40&width=120&text=Dropbox",
      },
    ],
  },
]

export default function IntegrationsPage() {
  return (
    <div className="min-h-screen bg-ivory-50">
      {/* Header */}
      <section className="py-24 ashoka-pattern bg-gradient-to-br from-ivory-50 to-sandstone-50">
        <div className="container mx-auto px-4 text-center">
          <Badge variant="outline" className="border-leaf-gold-500 text-leaf-gold-600 mb-4">
            30+ Integrations
          </Badge>
          <h1 className="font-plus-jakarta font-bold text-5xl lg:text-6xl gradient-text mb-6">
            Connect Everything Seamlessly
          </h1>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed mb-8">
            TaksilaSys integrates with your existing tools and systems. From biometric devices to payment gateways,
            create a unified ecosystem that works the way you do.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <Badge className="bg-ashoka-blue-100 text-ashoka-blue-700">Hardware Devices</Badge>
            <Badge className="bg-leaf-gold-100 text-leaf-gold-700">Payment Gateways</Badge>
            <Badge className="bg-royal-indigo-100 text-royal-indigo-700">Communication Tools</Badge>
            <Badge className="bg-sandstone-200 text-sandstone-800">Productivity Apps</Badge>
          </div>
        </div>
      </section>

      {/* Integration Categories */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <Tabs defaultValue="hardware" className="max-w-7xl mx-auto">
            <TabsList className="grid w-full grid-cols-4 mb-12 bg-white/50 backdrop-blur-sm">
              {integrationCategories.map((category) => (
                <TabsTrigger
                  key={category.id}
                  value={category.id}
                  className="flex items-center gap-2 data-[state=active]:bg-white data-[state=active]:shadow-sm"
                >
                  <category.icon className="w-4 h-4" />
                  <span className="hidden sm:inline">{category.title}</span>
                </TabsTrigger>
              ))}
            </TabsList>

            {integrationCategories.map((category) => (
              <TabsContent key={category.id} value={category.id} className="space-y-8">
                {/* Category Header */}
                <div className="text-center mb-12">
                  <div className="w-16 h-16 bg-ashoka-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <category.icon className="w-8 h-8 text-ashoka-blue-600" />
                  </div>
                  <h2 className="font-plus-jakarta font-bold text-3xl text-royal-indigo-800 mb-4">{category.title}</h2>
                  <p className="text-lg text-muted-foreground max-w-2xl mx-auto">{category.description}</p>
                </div>

                {/* Integrations Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {category.integrations.map((integration, index) => (
                    <Card
                      key={index}
                      className="group hover:shadow-xl transition-all duration-300 border-0 bg-white/80 backdrop-blur-sm"
                    >
                      <CardHeader className="pb-4">
                        <div className="flex items-center justify-between mb-4">
                          <img
                            src={integration.logo || "/placeholder.svg"}
                            alt={integration.name}
                            className="h-8 object-contain"
                          />
                          {integration.status === "verified" && (
                            <Badge className="bg-green-100 text-green-700 text-xs">
                              <CheckCircle className="w-3 h-3 mr-1" />
                              Verified
                            </Badge>
                          )}
                        </div>
                        <CardTitle className="text-xl font-plus-jakarta text-royal-indigo-800">
                          {integration.name}
                        </CardTitle>
                        <Badge variant="outline" className="w-fit text-xs">
                          {integration.type}
                        </Badge>
                      </CardHeader>

                      <CardContent className="space-y-4">
                        <p className="text-muted-foreground text-sm leading-relaxed">{integration.description}</p>

                        <div className="space-y-2">
                          <h4 className="font-semibold text-sm text-royal-indigo-700">Key Features:</h4>
                          <div className="space-y-1">
                            {integration.features.map((feature, featureIndex) => (
                              <div key={featureIndex} className="flex items-center gap-2">
                                <div className="w-1.5 h-1.5 bg-leaf-gold-500 rounded-full" />
                                <span className="text-xs text-muted-foreground">{feature}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <Button
                          variant="outline"
                          className="w-full group-hover:bg-ashoka-blue-50 group-hover:border-ashoka-blue-200 bg-transparent"
                        >
                          Learn More
                          <ExternalLink className="w-4 h-4 ml-2" />
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>

      {/* API & SDK Section */}
      <section className="py-20 bg-gradient-to-r from-sandstone-50 to-ivory-100">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="w-16 h-16 bg-royal-indigo-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Code className="w-8 h-8 text-royal-indigo-600" />
            </div>
            <h2 className="font-plus-jakarta font-bold text-4xl text-royal-indigo-800 mb-6">
              Developer-Friendly APIs & SDKs
            </h2>
            <p className="text-xl text-muted-foreground mb-12 leading-relaxed">
              Build custom integrations with our comprehensive APIs and SDKs. Complete documentation, webhooks, and
              developer tools to extend TaksilaSys functionality.
            </p>

            <div className="grid md:grid-cols-3 gap-8 mb-12">
              <Card className="bg-white/80 backdrop-blur-sm border-0">
                <CardContent className="p-6 text-center">
                  <Globe className="w-8 h-8 text-ashoka-blue-600 mx-auto mb-4" />
                  <h3 className="font-semibold text-royal-indigo-700 mb-2">REST APIs</h3>
                  <p className="text-sm text-muted-foreground">
                    Complete REST API coverage for all modules with rate limiting and authentication
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-white/80 backdrop-blur-sm border-0">
                <CardContent className="p-6 text-center">
                  <Zap className="w-8 h-8 text-leaf-gold-600 mx-auto mb-4" />
                  <h3 className="font-semibold text-royal-indigo-700 mb-2">Webhooks</h3>
                  <p className="text-sm text-muted-foreground">
                    Real-time event notifications for attendance, payments, and system updates
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-white/80 backdrop-blur-sm border-0">
                <CardContent className="p-6 text-center">
                  <Settings className="w-8 h-8 text-royal-indigo-600 mx-auto mb-4" />
                  <h3 className="font-semibold text-royal-indigo-700 mb-2">SDKs</h3>
                  <p className="text-sm text-muted-foreground">
                    JavaScript/TypeScript SDKs with comprehensive documentation and examples
                  </p>
                </CardContent>
              </Card>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="bg-royal-indigo-600 hover:bg-royal-indigo-700">View API Documentation</Button>
              <Button variant="outline" className="border-ashoka-blue-200 text-ashoka-blue-700 bg-transparent">
                Download SDK
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Custom Integration CTA */}
      <section className="py-20 bg-gradient-to-r from-royal-indigo-600 to-ashoka-blue-600">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-plus-jakarta font-bold text-4xl text-white mb-6">Need a Custom Integration?</h2>
          <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto">
            Our integration team can build custom connectors for your specific tools and systems. Enterprise customers
            get priority support for custom integrations.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-royal-indigo-600 hover:bg-ivory-100 px-8 py-6">
              Request Custom Integration
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-royal-indigo-600 px-8 py-6 bg-transparent"
            >
              Talk to Integration Team
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
