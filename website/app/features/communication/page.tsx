import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  MessageSquare,
  Mail,
  Smartphone,
  Bell,
  Send,
  FileText,
  Globe,
  Zap,
  CheckCircle,
  TrendingUp,
  Target,
  Phone,
} from "lucide-react"

const communicationChannels = [
  {
    icon: Smartphone,
    title: "SMS Integration",
    description: "Instant messaging with high delivery rates and global reach",
    features: [
      "Bulk SMS campaigns with scheduling",
      "Personalized message templates",
      "Delivery reports and analytics",
      "Two-way SMS communication",
      "Unicode support for regional languages",
      "Automated triggers and workflows",
    ],
    providers: ["Twilio", "MSG91", "TextLocal", "AWS SNS"],
    deliveryRate: "98.5%",
    responseTime: "< 5 seconds",
    languages: "12+ Languages",
  },
  {
    icon: Mail,
    title: "Email Campaigns",
    description: "Professional email communication with rich formatting and tracking",
    features: [
      "Rich HTML email templates",
      "Bulk email campaigns",
      "Email automation workflows",
      "Open and click tracking",
      "Unsubscribe management",
      "A/B testing capabilities",
    ],
    providers: ["SendGrid", "Mailgun", "Amazon SES", "Mailchimp"],
    deliveryRate: "99.2%",
    responseTime: "< 30 seconds",
    languages: "15+ Languages",
  },
  {
    icon: MessageSquare,
    title: "WhatsApp Business",
    description: "Direct messaging through WhatsApp Business API with rich media support",
    features: [
      "WhatsApp Business API integration",
      "Rich media messages (images, documents)",
      "Template messages and broadcasts",
      "Interactive buttons and lists",
      "Message status tracking",
      "Chatbot integration",
    ],
    providers: ["WhatsApp Business API", "Twilio", "360Dialog"],
    deliveryRate: "99.8%",
    responseTime: "Real-time",
    languages: "Multi-language",
  },
  {
    icon: Bell,
    title: "Push Notifications",
    description: "Instant mobile app notifications for important updates and alerts",
    features: [
      "Cross-platform push notifications",
      "Rich notification content",
      "Scheduled and triggered notifications",
      "Deep linking to app sections",
      "Notification analytics",
      "User preference management",
    ],
    providers: ["Firebase", "OneSignal", "AWS SNS", "Pusher"],
    deliveryRate: "95.5%",
    responseTime: "Instant",
    languages: "Native support",
  },
]

const automationFeatures = [
  {
    title: "Smart Triggers",
    description: "Automated communication based on events and conditions",
    triggers: [
      "Attendance below threshold",
      "Fee payment due/overdue",
      "Exam results published",
      "Assignment submissions",
      "Emergency situations",
      "Event reminders",
    ],
    icon: Zap,
  },
  {
    title: "Template Management",
    description: "Pre-built and customizable message templates",
    features: [
      "Role-based templates",
      "Multilingual support",
      "Variable substitution",
      "Brand customization",
      "Approval workflows",
      "Template analytics",
    ],
    icon: FileText,
  },
  {
    title: "Audience Segmentation",
    description: "Targeted communication to specific groups",
    segments: [
      "Class/Grade wise",
      "Subject specific",
      "Parent categories",
      "Staff departments",
      "Custom groups",
      "Behavioral segments",
    ],
    icon: Target,
  },
]

const analyticsData = {
  title: "Communication Analytics & Insights",
  metrics: [
    {
      title: "Delivery Analytics",
      data: [
        { channel: "SMS", delivered: 98.5, opened: 95.2, clicked: 12.3 },
        { channel: "Email", delivered: 99.2, opened: 82.1, clicked: 15.7 },
        { channel: "WhatsApp", delivered: 99.8, opened: 98.5, clicked: 25.4 },
        { channel: "Push", delivered: 95.5, opened: 78.9, clicked: 8.9 },
      ],
    },
    {
      title: "Engagement Trends",
      insights: [
        "90% parents prefer WhatsApp for urgent notifications",
        "Email works best for detailed academic updates",
        "SMS has highest reach across all demographics",
        "Push notifications drive highest app engagement",
      ],
    },
  ],
}

const caseStudy = {
  school: "Delhi Public School, Gurgaon",
  challenge:
    "Poor communication with 2000+ parents, delayed information sharing, and low engagement in school activities.",
  solution:
    "Implemented TaksilaSys multi-channel communication system with automated workflows, WhatsApp integration, and personalized messaging.",
  results: [
    { metric: "Parent Engagement", value: "95%", description: "Up from 45%" },
    { metric: "Message Delivery", value: "99.2%", description: "Across all channels" },
    { metric: "Response Time", value: "85%", description: "Response within 2 hours" },
    { metric: "Event Participation", value: "3x", description: "Increase in attendance" },
  ],
  testimonial:
    "TaksilaSys transformed our parent communication. Real-time updates and multi-channel messaging have significantly improved engagement.",
  author: "Dr. Priya Sharma, Principal",
}

const useCases = [
  {
    title: "Daily Operations",
    scenarios: [
      "Attendance alerts to parents",
      "Fee payment reminders",
      "Homework and assignment notifications",
      "Schedule changes and updates",
      "Transport delays and route changes",
    ],
    automation: "Fully automated",
    frequency: "Real-time",
  },
  {
    title: "Academic Updates",
    scenarios: [
      "Exam schedules and results",
      "Parent-teacher meeting invites",
      "Academic performance reports",
      "Course material updates",
      "Extracurricular activity announcements",
    ],
    automation: "Template-based",
    frequency: "Scheduled",
  },
  {
    title: "Emergency Communication",
    scenarios: [
      "Weather-related school closures",
      "Health and safety alerts",
      "Emergency contact protocols",
      "Evacuation procedures",
      "Security updates",
    ],
    automation: "Priority delivery",
    frequency: "Immediate",
  },
]

export default function CommunicationPage() {
  return (
    <div className="min-h-screen bg-ivory-50">
      {/* Header */}
      <section className="py-24 ashoka-pattern bg-gradient-to-br from-ivory-50 to-sandstone-50">
        <div className="container mx-auto px-4 text-center">
          <Badge variant="outline" className="border-leaf-gold-500 text-leaf-gold-600 mb-4">
            Communication Platform
          </Badge>
          <h1 className="font-plus-jakarta font-bold text-5xl lg:text-6xl gradient-text mb-6">
            Connect Every Stakeholder Seamlessly
          </h1>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed mb-8">
            Multi-channel communication platform that keeps parents, students, and staff connected through SMS, email,
            WhatsApp, and push notifications. Automate updates and boost engagement with intelligent messaging.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <Badge className="bg-green-100 text-green-700">
              <CheckCircle className="w-4 h-4 mr-1" />
              99% Delivery Rate
            </Badge>
            <Badge className="bg-blue-100 text-blue-700">
              <Globe className="w-4 h-4 mr-1" />
              Multi-channel Support
            </Badge>
            <Badge className="bg-purple-100 text-purple-700">
              <Zap className="w-4 h-4 mr-1" />
              Smart Automation
            </Badge>
          </div>
        </div>
      </section>

      {/* Communication Channels */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-plus-jakarta font-bold text-4xl text-royal-indigo-800 mb-6">
              Multi-Channel Communication
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Reach your audience through their preferred communication channels with high delivery rates and rich
              messaging features
            </p>
          </div>

          <Tabs defaultValue="sms" className="max-w-7xl mx-auto">
            <TabsList className="grid w-full grid-cols-4 mb-12 bg-white/50 backdrop-blur-sm">
              <TabsTrigger value="sms">SMS</TabsTrigger>
              <TabsTrigger value="email">Email</TabsTrigger>
              <TabsTrigger value="whatsapp">WhatsApp</TabsTrigger>
              <TabsTrigger value="push">Push</TabsTrigger>
            </TabsList>

            {communicationChannels.map((channel, index) => (
              <TabsContent key={index} value={channel.title.toLowerCase().split(" ")[0]} className="space-y-8">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                  <div>
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-16 h-16 bg-ashoka-blue-100 rounded-2xl flex items-center justify-center">
                        <channel.icon className="w-8 h-8 text-ashoka-blue-600" />
                      </div>
                      <div>
                        <h3 className="font-plus-jakarta font-bold text-3xl text-royal-indigo-800">{channel.title}</h3>
                        <p className="text-lg text-muted-foreground">{channel.description}</p>
                      </div>
                    </div>

                    <div className="space-y-4 mb-8">
                      <h4 className="font-semibold text-royal-indigo-800">Key Features</h4>
                      <div className="grid gap-2">
                        {channel.features.map((feature, featureIndex) => (
                          <div key={featureIndex} className="flex items-start gap-3">
                            <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                            <span className="text-sm text-muted-foreground">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="bg-gradient-to-r from-sandstone-50 to-ivory-100 rounded-xl p-6">
                      <h4 className="font-semibold text-royal-indigo-700 mb-4">Performance Metrics</h4>
                      <div className="grid grid-cols-3 gap-4">
                        <div className="text-center">
                          <div className="text-2xl font-bold text-green-600 mb-1">{channel.deliveryRate}</div>
                          <div className="text-xs text-muted-foreground">Delivery Rate</div>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl font-bold text-ashoka-blue-600 mb-1">{channel.responseTime}</div>
                          <div className="text-xs text-muted-foreground">Response Time</div>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl font-bold text-leaf-gold-600 mb-1">{channel.languages}</div>
                          <div className="text-xs text-muted-foreground">Language Support</div>
                        </div>
                      </div>
                    </div>

                    <div className="mt-6">
                      <h4 className="font-semibold text-royal-indigo-800 mb-3">Supported Providers</h4>
                      <div className="flex flex-wrap gap-2">
                        {channel.providers.map((provider, providerIndex) => (
                          <Badge key={providerIndex} variant="outline" className="border-leaf-gold-200">
                            {provider}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="relative">
                    <div className="bg-white/90 backdrop-blur-md rounded-3xl shadow-2xl border border-white/20 p-8">
                      <div className="text-center mb-6">
                        <h4 className="font-semibold text-royal-indigo-800 mb-2">Live {channel.title} Stats</h4>
                        <p className="text-sm text-muted-foreground">Real-time delivery performance</p>
                      </div>

                      <div className="space-y-4">
                        <div className="bg-gradient-to-r from-green-50 to-green-100 rounded-lg p-4">
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-medium text-green-700">Messages Delivered Today</span>
                            <Send className="w-5 h-5 text-green-600" />
                          </div>
                          <div className="text-2xl font-bold text-green-700 mt-2">12,847</div>
                          <div className="text-sm text-green-600">+15% from yesterday</div>
                        </div>

                        <div className="bg-gradient-to-r from-ashoka-blue-50 to-ashoka-blue-100 rounded-lg p-4">
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-medium text-ashoka-blue-700">Open Rate</span>
                            <TrendingUp className="w-5 h-5 text-ashoka-blue-600" />
                          </div>
                          <div className="text-2xl font-bold text-ashoka-blue-700 mt-2">94.2%</div>
                          <div className="text-sm text-ashoka-blue-600">Above industry average</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>

      {/* Automation Features */}
      <section className="py-20 bg-gradient-to-r from-sandstone-50 to-ivory-100">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-plus-jakarta font-bold text-4xl text-royal-indigo-800 mb-6">
              Smart Communication Automation
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Intelligent automation that sends the right message to the right person at the right time
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {automationFeatures.map((feature, index) => (
              <Card key={index} className="border-0 bg-white/80 backdrop-blur-sm hover:shadow-xl transition-shadow">
                <CardHeader>
                  <div className="w-12 h-12 bg-leaf-gold-100 rounded-xl flex items-center justify-center mb-4">
                    <feature.icon className="w-6 h-6 text-leaf-gold-600" />
                  </div>
                  <CardTitle className="text-xl font-plus-jakarta text-royal-indigo-800">{feature.title}</CardTitle>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardHeader>
                <CardContent className="space-y-3">
                  {(feature.triggers || feature.features || feature.segments).map((item, itemIndex) => (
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

      {/* Use Cases */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-plus-jakarta font-bold text-4xl text-royal-indigo-800 mb-6">Communication Use Cases</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Real-world scenarios where effective communication makes a difference
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {useCases.map((useCase, index) => (
              <Card key={index} className="border-0 bg-white/80 backdrop-blur-sm hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="text-xl font-plus-jakarta text-royal-indigo-800">{useCase.title}</CardTitle>
                  <div className="flex items-center gap-4">
                    <Badge className="bg-ashoka-blue-100 text-ashoka-blue-700">{useCase.automation}</Badge>
                    <Badge className="bg-leaf-gold-100 text-leaf-gold-700">{useCase.frequency}</Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  {useCase.scenarios.map((scenario, scenarioIndex) => (
                    <div key={scenarioIndex} className="flex items-start gap-3">
                      <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-muted-foreground">{scenario}</span>
                    </div>
                  ))}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Analytics Dashboard */}
      <section className="py-20 bg-gradient-to-r from-sandstone-50 to-ivory-100">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-plus-jakarta font-bold text-4xl text-royal-indigo-800 mb-6">{analyticsData.title}</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Comprehensive analytics to measure and optimize communication effectiveness
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 max-w-7xl mx-auto">
            <Card className="border-0 bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-xl font-plus-jakarta text-royal-indigo-800">Channel Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {analyticsData.metrics[0].data.map((channel, index) => (
                    <div key={index} className="bg-gradient-to-r from-royal-indigo-50 to-ashoka-blue-50 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-3">
                        <span className="font-medium text-royal-indigo-800">{channel.channel}</span>
                        <div className="flex items-center gap-2">
                          <span className="text-sm text-green-600">Delivered: {channel.delivered}%</span>
                          <span className="text-sm text-ashoka-blue-600">Opened: {channel.opened}%</span>
                        </div>
                      </div>
                      <div className="grid grid-cols-3 gap-4">
                        <div className="text-center">
                          <div className="text-lg font-bold text-green-600">{channel.delivered}%</div>
                          <div className="text-xs text-muted-foreground">Delivered</div>
                        </div>
                        <div className="text-center">
                          <div className="text-lg font-bold text-ashoka-blue-600">{channel.opened}%</div>
                          <div className="text-xs text-muted-foreground">Opened</div>
                        </div>
                        <div className="text-center">
                          <div className="text-lg font-bold text-leaf-gold-600">{channel.clicked}%</div>
                          <div className="text-xs text-muted-foreground">Clicked</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-xl font-plus-jakarta text-royal-indigo-800">Key Insights</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {analyticsData.metrics[1].insights.map((insight, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <div className="w-8 h-8 bg-leaf-gold-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <TrendingUp className="w-4 h-4 text-leaf-gold-600" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground leading-relaxed">{insight}</p>
                      </div>
                    </div>
                  ))}

                  <div className="bg-gradient-to-r from-leaf-gold-50 to-sandstone-50 rounded-xl p-6 text-center mt-8">
                    <div className="text-lg font-bold text-royal-indigo-800 mb-2">Overall Engagement</div>
                    <div className="text-4xl font-bold text-leaf-gold-600">92.3%</div>
                    <div className="text-sm text-muted-foreground">Average across all channels</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Case Study */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-plus-jakarta font-bold text-4xl text-royal-indigo-800 mb-6">
              Communication Success Story
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              How {caseStudy.school} revolutionized parent engagement with multi-channel communication
            </p>
          </div>

          <Card className="max-w-6xl mx-auto border-0 bg-white/80 backdrop-blur-sm">
            <CardContent className="p-12">
              <div className="grid lg:grid-cols-2 gap-12">
                <div className="space-y-8">
                  <div>
                    <h3 className="font-plus-jakarta font-bold text-2xl text-royal-indigo-800 mb-6">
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

                  <div className="bg-ashoka-blue-50 rounded-xl p-6">
                    <p className="text-ashoka-blue-700 italic mb-4">"{caseStudy.testimonial}"</p>
                    <div className="text-sm font-medium text-ashoka-blue-800">{caseStudy.author}</div>
                  </div>
                </div>

                <div className="space-y-6">
                  <h4 className="font-semibold text-royal-indigo-700 text-center">Communication Transformation</h4>
                  <div className="grid grid-cols-2 gap-6">
                    {caseStudy.results.map((result, index) => (
                      <div key={index} className="text-center">
                        <div className="text-3xl font-bold text-ashoka-blue-600 mb-2">{result.value}</div>
                        <div className="font-medium text-royal-indigo-800 mb-1">{result.metric}</div>
                        <div className="text-xs text-muted-foreground">{result.description}</div>
                      </div>
                    ))}
                  </div>

                  <div className="bg-gradient-to-r from-leaf-gold-50 to-sandstone-50 rounded-xl p-6 text-center">
                    <div className="text-lg font-bold text-royal-indigo-800 mb-2">Communication Efficiency</div>
                    <div className="text-3xl font-bold text-leaf-gold-600">400%</div>
                    <div className="text-sm text-muted-foreground">improvement in reach and engagement</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-royal-indigo-600 to-ashoka-blue-600">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-plus-jakarta font-bold text-4xl text-white mb-6">Connect Better with Your Community</h2>
          <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto">
            Transform how you communicate with parents, students, and staff. Experience the power of multi-channel
            messaging with intelligent automation and comprehensive analytics.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-royal-indigo-600 hover:bg-ivory-100 px-8 py-6">
              <MessageSquare className="w-5 h-5 mr-2" />
              Start Free Trial
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-royal-indigo-600 px-8 py-6 bg-transparent"
            >
              <Phone className="w-5 h-5 mr-2" />
              See Communication Demo
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
