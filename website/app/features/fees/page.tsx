import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  CreditCard,
  DollarSign,
  Receipt,
  Bell,
  BarChart3,
  TrendingUp,
  CheckCircle,
  AlertCircle,
  Clock,
  Shield,
  Zap,
  ArrowRight,
} from "lucide-react"

const feeFeatures = [
  {
    icon: DollarSign,
    title: "Fee Structure Management",
    description: "Flexible fee structures for different student categories",
    features: [
      "Multiple fee heads and categories",
      "Class-wise and student-wise fee structures",
      "Scholarship and discount management",
      "Sibling discounts and bulk payments",
      "Late fee calculations",
      "Installment support",
    ],
    benefits: ["Reduced manual errors", "Flexible pricing", "Automated calculations", "Easy modifications"],
  },
  {
    icon: CreditCard,
    title: "Payment Gateway Integration",
    description: "Secure online payments through multiple gateways",
    features: [
      "Razorpay, Stripe, PayU integration",
      "UPI, cards, wallets support",
      "International payment support",
      "Recurring payment setup",
      "Payment link generation",
      "Mobile wallet integration",
    ],
    benefits: ["Faster collections", "Secure transactions", "Multiple options", "Real-time processing"],
  },
  {
    icon: Receipt,
    title: "Invoice & Receipt Management",
    description: "Professional invoicing with automated receipt generation",
    features: [
      "Customizable invoice templates",
      "Automated receipt generation",
      "Tax calculations (GST/VAT)",
      "Bulk invoice generation",
      "PDF downloads and email",
      "Receipt verification system",
    ],
    benefits: ["Professional appearance", "Tax compliance", "Time savings", "Easy tracking"],
  },
  {
    icon: Bell,
    title: "Smart Reminders",
    description: "Automated payment reminders via multiple channels",
    features: [
      "SMS and email reminders",
      "WhatsApp integration",
      "Customizable reminder templates",
      "Escalation workflows",
      "Parent portal notifications",
      "Due date alerts",
    ],
    benefits: ["Improved collection rates", "Reduced defaults", "Automated follow-ups", "Better communication"],
  },
]

const paymentGateways = [
  {
    name: "Razorpay",
    logo: "/placeholder.svg?height=40&width=120&text=Razorpay",
    features: ["UPI", "Cards", "Wallets", "Net Banking"],
    fees: "2.5% + GST",
    settlementTime: "T+1",
  },
  {
    name: "Stripe",
    logo: "/placeholder.svg?height=40&width=120&text=Stripe",
    features: ["International Cards", "Local Methods", "Subscriptions"],
    fees: "2.9% + 30¢",
    settlementTime: "T+2",
  },
  {
    name: "PayU",
    logo: "/placeholder.svg?height=40&width=120&text=PayU",
    features: ["All Payment Methods", "EMI Options", "Offers"],
    fees: "2.9% + GST",
    settlementTime: "T+1",
  },
  {
    name: "CCAvenue",
    logo: "/placeholder.svg?height=40&width=120&text=CCAvenue",
    features: ["200+ Options", "Multi-currency", "Mobile Payments"],
    fees: "2.5% + GST",
    settlementTime: "T+3",
  },
]

const analyticsFeatures = [
  {
    title: "Collection Analytics",
    metrics: [
      "Daily/Monthly collection reports",
      "Payment method wise analysis",
      "Outstanding dues tracking",
      "Collection efficiency metrics",
    ],
    icon: BarChart3,
  },
  {
    title: "Financial Forecasting",
    metrics: [
      "Revenue projections",
      "Cash flow forecasting",
      "Collection trend analysis",
      "Budget vs actual reporting",
    ],
    icon: TrendingUp,
  },
  {
    title: "Defaulter Management",
    metrics: [
      "Overdue payment identification",
      "Defaulter categorization",
      "Follow-up scheduling",
      "Recovery action tracking",
    ],
    icon: AlertCircle,
  },
]

const caseStudy = {
  school: "Aakash Institute, Mumbai",
  students: "5000+",
  challenge:
    "Managing fee collection across 50+ centers with inconsistent processes, delayed collections, and manual reconciliation taking 40+ hours monthly.",
  solution:
    "Implemented TaksilaSys fee management with automated invoicing, payment gateway integration, and smart reminder system across all centers.",
  results: [
    { metric: "Collection Rate", value: "95%", description: "Up from 78%" },
    { metric: "Time Saved", value: "40hrs/mo", description: "Administrative time" },
    { metric: "Payment Processing", value: "Real-time", description: "Instant reconciliation" },
    { metric: "Defaulters", value: "60%", description: "Reduction in defaults" },
  ],
  testimonial:
    "The fee management module alone saved us 40 hours per month. Integration with payment gateways was seamless, and the support team is exceptional.",
  author: "Rajesh Kumar, Director",
}

const implementationSteps = [
  {
    step: "1",
    title: "Fee Structure Setup",
    description: "Configure fee heads, categories, and student-wise structures",
    time: "Day 1",
    tasks: ["Define fee categories", "Set up discounts", "Configure late fees", "Test calculations"],
  },
  {
    step: "2",
    title: "Payment Gateway Integration",
    description: "Connect and test payment gateways",
    time: "Day 2",
    tasks: ["Gateway registration", "API configuration", "Test transactions", "Webhook setup"],
  },
  {
    step: "3",
    title: "Data Migration",
    description: "Import existing fee and payment data",
    time: "Day 3",
    tasks: ["Data export/import", "Validation checks", "Balance reconciliation", "Historical data"],
  },
  {
    step: "4",
    title: "Go Live",
    description: "Start collecting payments and monitoring",
    time: "Day 4",
    tasks: ["Live transactions", "Monitor payments", "Generate reports", "User training"],
  },
]

export default function FeesPage() {
  return (
    <div className="min-h-screen bg-ivory-50">
      {/* Header */}
      <section className="py-24 ashoka-pattern bg-gradient-to-br from-ivory-50 to-sandstone-50">
        <div className="container mx-auto px-4 text-center">
          <Badge variant="outline" className="border-leaf-gold-500 text-leaf-gold-600 mb-4">
            Fee Management
          </Badge>
          <h1 className="font-plus-jakarta font-bold text-5xl lg:text-6xl gradient-text mb-6">
            Revenue Collection with Royal Precision
          </h1>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed mb-8">
            Complete fee lifecycle management from structure setup to collection and reconciliation. Automate invoicing,
            enable online payments, and maximize collection efficiency with intelligent reminders.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <Badge className="bg-green-100 text-green-700">
              <CheckCircle className="w-4 h-4 mr-1" />
              95% Collection Rate
            </Badge>
            <Badge className="bg-blue-100 text-blue-700">
              <Clock className="w-4 h-4 mr-1" />
              Real-time Processing
            </Badge>
            <Badge className="bg-purple-100 text-purple-700">
              <Shield className="w-4 h-4 mr-1" />
              Secure Payments
            </Badge>
          </div>
        </div>
      </section>

      {/* Core Features */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-plus-jakarta font-bold text-4xl text-royal-indigo-800 mb-6">
              Complete Fee Management Suite
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Everything you need to manage fees efficiently, from setup to collection and analysis
            </p>
          </div>

          <Tabs defaultValue="structure" className="max-w-7xl mx-auto">
            <TabsList className="grid w-full grid-cols-4 mb-12 bg-white/50 backdrop-blur-sm">
              <TabsTrigger value="structure">Fee Structure</TabsTrigger>
              <TabsTrigger value="payments">Payments</TabsTrigger>
              <TabsTrigger value="invoices">Invoices</TabsTrigger>
              <TabsTrigger value="reminders">Reminders</TabsTrigger>
            </TabsList>

            {feeFeatures.map((feature, index) => (
              <TabsContent key={index} value={feature.title.toLowerCase().split(" ")[0]} className="space-y-8">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                  <div>
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-16 h-16 bg-leaf-gold-100 rounded-2xl flex items-center justify-center">
                        <feature.icon className="w-8 h-8 text-leaf-gold-600" />
                      </div>
                      <div>
                        <h3 className="font-plus-jakarta font-bold text-3xl text-royal-indigo-800">{feature.title}</h3>
                        <p className="text-lg text-muted-foreground">{feature.description}</p>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8">
                      <div>
                        <h4 className="font-semibold text-royal-indigo-800 mb-4">Features</h4>
                        <div className="space-y-2">
                          {feature.features.map((item, itemIndex) => (
                            <div key={itemIndex} className="flex items-center gap-3">
                              <div className="w-1.5 h-1.5 bg-ashoka-blue-500 rounded-full" />
                              <span className="text-sm text-muted-foreground">{item}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h4 className="font-semibold text-royal-indigo-800 mb-4">Benefits</h4>
                        <div className="space-y-2">
                          {feature.benefits.map((benefit, benefitIndex) => (
                            <div key={benefitIndex} className="flex items-center gap-3">
                              <CheckCircle className="w-4 h-4 text-green-500" />
                              <span className="text-sm text-muted-foreground">{benefit}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="relative">
                    <div className="bg-white/90 backdrop-blur-md rounded-3xl shadow-2xl border border-white/20 p-8">
                      <div className="text-center mb-6">
                        <h4 className="font-semibold text-royal-indigo-800 mb-2">{feature.title} Demo</h4>
                        <p className="text-sm text-muted-foreground">See how it works in practice</p>
                      </div>
                      <div className="bg-gradient-to-br from-leaf-gold-50 to-leaf-gold-100 rounded-2xl p-6">
                        <div className="flex items-center justify-between mb-4">
                          <span className="text-sm font-medium text-leaf-gold-700">Today's Collections</span>
                          <TrendingUp className="w-5 h-5 text-leaf-gold-600" />
                        </div>
                        <div className="text-3xl font-bold text-leaf-gold-700 mb-2">₹2,45,000</div>
                        <div className="text-sm text-leaf-gold-600">+15% from yesterday</div>
                      </div>
                    </div>
                  </div>
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>

      {/* Payment Gateways */}
      <section className="py-20 bg-gradient-to-r from-sandstone-50 to-ivory-100">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-plus-jakarta font-bold text-4xl text-royal-indigo-800 mb-6">
              Integrated Payment Gateways
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Secure, reliable payment processing with leading payment gateway partners
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {paymentGateways.map((gateway, index) => (
              <Card key={index} className="border-0 bg-white/80 backdrop-blur-sm hover:shadow-lg transition-shadow">
                <CardHeader className="text-center">
                  <div className="h-12 flex items-center justify-center mb-4">
                    <img src={gateway.logo || "/placeholder.svg"} alt={gateway.name} className="h-8 object-contain" />
                  </div>
                  <CardTitle className="text-lg font-plus-jakarta text-royal-indigo-800">{gateway.name}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="text-sm font-medium text-royal-indigo-700 mb-2">Supported Methods</h4>
                    <div className="flex flex-wrap gap-1">
                      {gateway.features.map((feature, featureIndex) => (
                        <Badge key={featureIndex} variant="outline" className="text-xs">
                          {feature}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div>
                      <div className="text-lg font-bold text-ashoka-blue-600">{gateway.fees}</div>
                      <div className="text-xs text-muted-foreground">Transaction Fee</div>
                    </div>
                    <div>
                      <div className="text-lg font-bold text-leaf-gold-600">{gateway.settlementTime}</div>
                      <div className="text-xs text-muted-foreground">Settlement</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Analytics Dashboard */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-plus-jakarta font-bold text-4xl text-royal-indigo-800 mb-6">
              Financial Analytics & Insights
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Make data-driven decisions with comprehensive financial analytics and reporting
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {analyticsFeatures.map((analytics, index) => (
              <Card key={index} className="border-0 bg-white/80 backdrop-blur-sm hover:shadow-xl transition-shadow">
                <CardHeader>
                  <div className="w-12 h-12 bg-royal-indigo-100 rounded-xl flex items-center justify-center mb-4">
                    <analytics.icon className="w-6 h-6 text-royal-indigo-600" />
                  </div>
                  <CardTitle className="text-xl font-plus-jakarta text-royal-indigo-800">{analytics.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {analytics.metrics.map((metric, metricIndex) => (
                    <div key={metricIndex} className="flex items-start gap-3">
                      <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-muted-foreground">{metric}</span>
                    </div>
                  ))}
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
              How {caseStudy.school} transformed their fee collection process
            </p>
          </div>

          <Card className="max-w-6xl mx-auto border-0 bg-white/80 backdrop-blur-sm">
            <CardContent className="p-12">
              <div className="grid lg:grid-cols-2 gap-12">
                <div className="space-y-8">
                  <div>
                    <h3 className="font-plus-jakarta font-bold text-2xl text-royal-indigo-800 mb-2">
                      {caseStudy.school}
                    </h3>
                    <p className="text-muted-foreground mb-6">{caseStudy.students} students across 50+ centers</p>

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

                  <div className="bg-leaf-gold-50 rounded-xl p-6">
                    <p className="text-leaf-gold-700 italic mb-4">"{caseStudy.testimonial}"</p>
                    <div className="text-sm font-medium text-leaf-gold-800">{caseStudy.author}</div>
                  </div>
                </div>

                <div className="space-y-6">
                  <h4 className="font-semibold text-royal-indigo-700 text-center">Transformation Results</h4>
                  <div className="grid grid-cols-2 gap-6">
                    {caseStudy.results.map((result, index) => (
                      <div key={index} className="text-center">
                        <div className="text-3xl font-bold text-leaf-gold-600 mb-2">{result.value}</div>
                        <div className="font-medium text-royal-indigo-800 mb-1">{result.metric}</div>
                        <div className="text-xs text-muted-foreground">{result.description}</div>
                      </div>
                    ))}
                  </div>

                  <div className="bg-gradient-to-r from-royal-indigo-50 to-ashoka-blue-50 rounded-xl p-6 text-center">
                    <div className="text-lg font-bold text-royal-indigo-800 mb-2">ROI Achieved</div>
                    <div className="text-3xl font-bold text-ashoka-blue-600">400%</div>
                    <div className="text-sm text-muted-foreground">within 6 months</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Implementation Timeline */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-plus-jakarta font-bold text-4xl text-royal-indigo-800 mb-6">
              Quick Implementation Process
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Get your fee management system operational in just 4 days
            </p>
          </div>

          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-4 gap-8">
              {implementationSteps.map((step, index) => (
                <div key={index} className="relative">
                  <Card className="border-0 bg-white/80 backdrop-blur-sm hover:shadow-lg transition-shadow">
                    <CardContent className="p-6 text-center">
                      <div className="w-16 h-16 bg-leaf-gold-600 text-white rounded-2xl flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                        {step.step}
                      </div>
                      <h3 className="font-plus-jakarta font-bold text-lg text-royal-indigo-800 mb-2">{step.title}</h3>
                      <p className="text-sm text-muted-foreground mb-4">{step.description}</p>
                      <Badge variant="outline" className="mb-4">
                        {step.time}
                      </Badge>
                      <div className="space-y-1">
                        {step.tasks.map((task, taskIndex) => (
                          <div key={taskIndex} className="text-xs text-muted-foreground">
                            • {task}
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                  {index < implementationSteps.length - 1 && (
                    <ArrowRight className="hidden md:block absolute top-8 -right-4 w-6 h-6 text-muted-foreground" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-royal-indigo-600 to-ashoka-blue-600">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-plus-jakarta font-bold text-4xl text-white mb-6">Transform Your Fee Collection Today</h2>
          <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto">
            Join institutions that have improved their collection rates by 40% with TaksilaSys fee management. Start
            your free trial and experience the difference.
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
              See Payment Demo
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
