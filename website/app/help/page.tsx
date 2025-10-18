import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import {
  Search,
  MessageSquare,
  Phone,
  Mail,
  BookOpen,
  Video,
  Users,
  Clock,
  CheckCircle,
  ArrowRight,
  Headphones,
  FileText,
  Zap,
} from "lucide-react"

const supportChannels = [
  {
    icon: MessageSquare,
    title: "Live Chat",
    description: "Get instant help from our support team",
    availability: "24/7 for Enterprise, Business hours for others",
    responseTime: "< 2 minutes",
    action: "Start Chat",
  },
  {
    icon: Phone,
    title: "Phone Support",
    description: "Speak directly with our experts",
    availability: "Mon-Fri, 9 AM - 6 PM IST",
    responseTime: "Immediate",
    action: "Call Now",
  },
  {
    icon: Mail,
    title: "Email Support",
    description: "Detailed help via email",
    availability: "24/7",
    responseTime: "< 4 hours",
    action: "Send Email",
  },
  {
    icon: Users,
    title: "Community Forum",
    description: "Connect with other users and experts",
    availability: "24/7",
    responseTime: "Community driven",
    action: "Join Forum",
  },
]

const faqCategories = [
  {
    title: "Getting Started",
    faqs: [
      {
        question: "How do I set up my TaksilaSys account?",
        answer:
          "Setting up your TaksilaSys account is simple. After signing up, you'll receive a welcome email with login credentials. Follow our Getting Started guide to configure your institution settings, add users, and import student data. Our onboarding team will also schedule a call to help you get started.",
      },
      {
        question: "What information do I need to get started?",
        answer:
          "You'll need basic institution information (name, address, contact details), student data (names, classes, parent contacts), staff information, and fee structure details. We provide templates to help you organize this data for easy import.",
      },
      {
        question: "How long does implementation take?",
        answer:
          "Implementation typically takes 2-4 weeks depending on your institution size and complexity. This includes data migration, staff training, device setup (if applicable), and go-live support. Our dedicated implementation team ensures a smooth transition.",
      },
      {
        question: "Do you provide training for our staff?",
        answer:
          "Yes! We provide comprehensive training including live sessions, video tutorials, user manuals, and ongoing support. Training is customized based on user roles (administrators, teachers, front desk staff) to ensure everyone is comfortable using the system.",
      },
    ],
  },
  {
    title: "Features & Functionality",
    faqs: [
      {
        question: "Can TaksilaSys handle multiple campuses?",
        answer:
          "TaksilaSys is designed for multi-campus management. You can manage multiple locations from a single dashboard, with centralized reporting and campus-specific configurations. Each campus can have its own settings while maintaining unified oversight.",
      },
      {
        question: "What attendance methods are supported?",
        answer:
          "TaksilaSys supports multiple attendance methods: biometric devices (fingerprint, face recognition), RFID cards, QR codes, mobile app marking with GPS verification, and manual entry. You can use multiple methods simultaneously based on your needs.",
      },
      {
        question: "How does the fee management system work?",
        answer:
          "Our fee management system handles the complete fee lifecycle: structure setup, invoice generation, online payments, automated reminders, late fee calculations, discounts/scholarships, and financial reporting. It integrates with major payment gateways for seamless collection.",
      },
      {
        question: "Can parents track their child's progress?",
        answer:
          "Yes! Parents get access to a dedicated mobile app and web portal where they can view attendance, grades, assignments, fee status, transport tracking, and communicate with teachers. Real-time notifications keep them informed about important updates.",
      },
    ],
  },
  {
    title: "Technical Support",
    faqs: [
      {
        question: "What if I forget my password?",
        answer:
          "Click 'Forgot Password' on the login page and enter your email address. You'll receive a password reset link within minutes. If you don't receive the email, check your spam folder or contact support for assistance.",
      },
      {
        question: "Is my data secure and backed up?",
        answer:
          "Yes! We use enterprise-grade security with AES-256 encryption, regular automated backups, and comply with GDPR, FERPA, and other data protection standards. Your data is stored in secure, redundant data centers with 99.95% uptime guarantee.",
      },
      {
        question: "Can I integrate TaksilaSys with existing systems?",
        answer:
          "TaksilaSys offers 30+ pre-built integrations and a comprehensive API for custom integrations. We can connect with your existing accounting software, learning management systems, payment gateways, and other tools. Our technical team assists with integration setup.",
      },
      {
        question: "What happens if I need to export my data?",
        answer:
          "You can export your data anytime in standard formats (CSV, Excel, PDF). We provide comprehensive data export tools and will assist with data migration if you ever need to switch systems. There are no data lock-in restrictions.",
      },
    ],
  },
  {
    title: "Billing & Pricing",
    faqs: [
      {
        question: "How does TaksilaSys pricing work?",
        answer:
          "We offer transparent, tiered pricing based on student count and features needed. Plans start at ₹2,999/month for up to 500 students. Enterprise plans are customized based on requirements. All plans include core features, support, and regular updates.",
      },
      {
        question: "Is there a free trial available?",
        answer:
          "Yes! We offer a comprehensive 30-day free trial with full access to all features, up to 100 student records, and complete support. No credit card required to start. You can upgrade anytime during or after the trial period.",
      },
      {
        question: "What payment methods do you accept?",
        answer:
          "We accept all major payment methods including credit/debit cards, bank transfers, UPI, and digital wallets. For annual plans, we also offer invoice-based payments with NET 30 terms for qualified institutions.",
      },
      {
        question: "Can I change my plan later?",
        answer:
          "You can upgrade or downgrade your plan anytime. Upgrades take effect immediately, while downgrades apply at your next billing cycle. Our team will help you choose the right plan as your institution grows.",
      },
    ],
  },
]

const resources = [
  {
    icon: Video,
    title: "Video Tutorials",
    description: "Step-by-step video guides for all features",
    count: "50+ videos",
    link: "/docs/videos",
  },
  {
    icon: BookOpen,
    title: "User Guides",
    description: "Comprehensive documentation and manuals",
    count: "100+ articles",
    link: "/docs",
  },
  {
    icon: FileText,
    title: "Knowledge Base",
    description: "Searchable database of solutions",
    count: "500+ articles",
    link: "/help/kb",
  },
  {
    icon: Users,
    title: "Community Forum",
    description: "Connect with other TaksilaSys users",
    count: "5000+ members",
    link: "/community",
  },
]

export default function HelpPage() {
  return (
    <div className="min-h-screen bg-ivory-50">
      {/* Header */}
      <section className="py-24 ashoka-pattern bg-gradient-to-br from-ivory-50 to-sandstone-50">
        <div className="container mx-auto px-4 text-center">
          <Badge variant="outline" className="border-leaf-gold-500 text-leaf-gold-600 mb-4">
            Help Center
          </Badge>
          <h1 className="font-plus-jakarta font-bold text-5xl lg:text-6xl gradient-text mb-6">How Can We Help You?</h1>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed mb-8">
            Find answers to your questions, get support from our team, and learn how to make the most of TaksilaSys for
            your institution.
          </p>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto relative mb-8">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
            <Input
              placeholder="Search for help articles, guides, or FAQs..."
              className="pl-12 pr-4 py-4 text-lg bg-white/80 backdrop-blur-sm border-sandstone-200 rounded-2xl"
            />
            <Button className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-ashoka-blue-600 hover:bg-ashoka-blue-700">
              Search
            </Button>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            <Badge className="bg-green-100 text-green-700">
              <CheckCircle className="w-4 h-4 mr-1" />
              24/7 Support Available
            </Badge>
            <Badge className="bg-blue-100 text-blue-700">
              <Clock className="w-4 h-4 mr-1" />
              Average Response: 2 hours
            </Badge>
            <Badge className="bg-purple-100 text-purple-700">
              <Users className="w-4 h-4 mr-1" />
              Expert Support Team
            </Badge>
          </div>
        </div>
      </section>

      {/* Support Channels */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-plus-jakarta font-bold text-4xl text-royal-indigo-800 mb-6">Get Support</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Choose the support channel that works best for you
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
            {supportChannels.map((channel, index) => (
              <Card
                key={index}
                className="group border-0 bg-white/80 backdrop-blur-sm hover:shadow-xl transition-all duration-300 text-center"
              >
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-ashoka-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-ashoka-blue-200 transition-colors">
                    <channel.icon className="w-8 h-8 text-ashoka-blue-600" />
                  </div>
                  <h3 className="font-plus-jakarta font-bold text-xl text-royal-indigo-800 mb-3">{channel.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{channel.description}</p>
                  <div className="space-y-2 mb-6">
                    <div className="text-xs text-muted-foreground">
                      <strong>Available:</strong> {channel.availability}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      <strong>Response:</strong> {channel.responseTime}
                    </div>
                  </div>
                  <Button className="w-full bg-ashoka-blue-600 hover:bg-ashoka-blue-700 group">
                    {channel.action}
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gradient-to-r from-sandstone-50 to-ivory-100">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-plus-jakarta font-bold text-4xl text-royal-indigo-800 mb-6">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Find quick answers to the most common questions about TaksilaSys
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <Tabs defaultValue="getting-started" className="w-full">
              <TabsList className="grid w-full grid-cols-4 mb-8 bg-white/50 backdrop-blur-sm">
                <TabsTrigger value="getting-started">Getting Started</TabsTrigger>
                <TabsTrigger value="features">Features</TabsTrigger>
                <TabsTrigger value="technical">Technical</TabsTrigger>
                <TabsTrigger value="billing">Billing</TabsTrigger>
              </TabsList>

              {faqCategories.map((category, categoryIndex) => (
                <TabsContent
                  key={categoryIndex}
                  value={category.title.toLowerCase().replace(" ", "-").replace("&", "")}
                >
                  <Accordion type="single" collapsible className="space-y-4">
                    {category.faqs.map((faq, faqIndex) => (
                      <AccordionItem
                        key={faqIndex}
                        value={`item-${categoryIndex}-${faqIndex}`}
                        className="border-0 bg-white/80 backdrop-blur-sm rounded-xl px-6"
                      >
                        <AccordionTrigger className="text-left font-semibold text-royal-indigo-800 hover:text-ashoka-blue-600 hover:no-underline">
                          {faq.question}
                        </AccordionTrigger>
                        <AccordionContent className="text-muted-foreground leading-relaxed pt-4">
                          {faq.answer}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </TabsContent>
              ))}
            </Tabs>
          </div>
        </div>
      </section>

      {/* Resources */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-plus-jakarta font-bold text-4xl text-royal-indigo-800 mb-6">Self-Help Resources</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Explore our comprehensive library of resources to learn and troubleshoot
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {resources.map((resource, index) => (
              <Card
                key={index}
                className="group border-0 bg-white/80 backdrop-blur-sm hover:shadow-xl transition-all duration-300 text-center cursor-pointer"
              >
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-leaf-gold-100 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-leaf-gold-200 transition-colors">
                    <resource.icon className="w-8 h-8 text-leaf-gold-600" />
                  </div>
                  <h3 className="font-plus-jakarta font-bold text-xl text-royal-indigo-800 mb-3 group-hover:text-ashoka-blue-600 transition-colors">
                    {resource.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{resource.description}</p>
                  <Badge variant="outline" className="mb-6">
                    {resource.count}
                  </Badge>
                  <Button
                    variant="outline"
                    className="w-full group-hover:bg-ashoka-blue-50 group-hover:border-ashoka-blue-200 group-hover:text-ashoka-blue-700 bg-transparent"
                  >
                    Explore
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Status & Updates */}
      <section className="py-20 bg-gradient-to-r from-sandstone-50 to-ivory-100">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="font-plus-jakarta font-bold text-4xl text-royal-indigo-800 mb-6">System Status</h2>
              <p className="text-xl text-muted-foreground">
                Check the current status of TaksilaSys services and recent updates
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <Card className="border-0 bg-white/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3 text-royal-indigo-800">
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                    All Systems Operational
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Platform Uptime</span>
                    <span className="text-sm font-semibold text-green-600">99.95%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">API Response Time</span>
                    <span className="text-sm font-semibold text-green-600">&lt; 200ms</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Last Incident</span>
                    <span className="text-sm text-muted-foreground">None in 30 days</span>
                  </div>
                  <Button variant="outline" className="w-full bg-transparent">
                    View Detailed Status
                  </Button>
                </CardContent>
              </Card>

              <Card className="border-0 bg-white/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3 text-royal-indigo-800">
                    <Zap className="w-5 h-5" />
                    Recent Updates
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-ashoka-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                      <div>
                        <div className="text-sm font-medium text-royal-indigo-800">Mobile App Update v2.1</div>
                        <div className="text-xs text-muted-foreground">Enhanced parent portal features</div>
                        <div className="text-xs text-muted-foreground">2 days ago</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-leaf-gold-500 rounded-full mt-2 flex-shrink-0"></div>
                      <div>
                        <div className="text-sm font-medium text-royal-indigo-800">
                          New Integration: WhatsApp Business
                        </div>
                        <div className="text-xs text-muted-foreground">Direct messaging capabilities</div>
                        <div className="text-xs text-muted-foreground">1 week ago</div>
                      </div>
                    </div>
                  </div>
                  <Button variant="outline" className="w-full bg-transparent">
                    View All Updates
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Emergency Support */}
      <section className="py-20 bg-gradient-to-r from-royal-indigo-600 to-ashoka-blue-600">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto">
            <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Headphones className="w-8 h-8 text-white" />
            </div>
            <h2 className="font-plus-jakarta font-bold text-4xl text-white mb-6">Still Need Help?</h2>
            <p className="text-xl text-white/90 mb-8 leading-relaxed">
              Our expert support team is here to help you succeed. For urgent issues, our emergency support is available
              24/7 for Enterprise customers.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-royal-indigo-600 hover:bg-ivory-100 px-8 py-6">
                <MessageSquare className="w-5 h-5 mr-2" />
                Start Live Chat
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-royal-indigo-600 px-8 py-6 bg-transparent"
              >
                <Phone className="w-5 h-5 mr-2" />
                Call Support
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
