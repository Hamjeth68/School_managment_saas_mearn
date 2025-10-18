import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Check, X, Star, Zap, Crown } from "lucide-react"

const plans = [
  {
    name: "Lite Plan",
    icon: Star,
    price: "₹499",
    period: "/month",
    studentCount: "50 students",
    description: "Perfect for small schools and emerging institutions",
    features: [
      "Up to 50 students",
      "Basic attendance tracking",
      "Fee management system",
      "Parent communication portal",
      "Student information system",
      "Basic reports & analytics",
      "Email support",
      "Mobile app access",
      "Data backup & security",
    ],
    limitations: ["No biometric integration", "Limited SMS credits (100/month)", "No transport module"],
    popular: false,
    cta: "Start Free Trial",
  },
  {
    name: "Standard Plan",
    icon: Zap,
    price: "₹1,499",
    period: "/month",
    studentCount: "500 students",
    description: "Comprehensive solution for medium-sized institutions",
    features: [
      "Up to 500 students",
      "Advanced attendance tracking",
      "Complete fee management",
      "Learning Management System (LMS)",
      "Exam & result management",
      "Parent-teacher communication",
      "SMS integration (1000/month)",
      "Advanced reports & analytics",
      "Priority email support",
      "Mobile app with notifications",
    ],
    limitations: ["Limited biometric devices (5 max)", "No transport GPS tracking"],
    popular: true,
    cta: "Start Free Trial",
  },
  {
    name: "Premium Plan",
    icon: Crown,
    price: "₹3,499",
    period: "/month",
    studentCount: "1,000 students",
    description: "Advanced features for large educational institutions",
    features: [
      "Up to 1,000 students",
      "Biometric attendance system",
      "Complete fee & finance management",
      "Advanced LMS with online classes",
      "Transport management & GPS tracking",
      "WhatsApp & SMS integration",
      "Advanced analytics & AI insights",
      "Multi-location support",
      "Phone & email support",
      "Custom integrations",
      "Staff payroll management",
    ],
    limitations: [],
    popular: false,
    cta: "Start Free Trial",
  },
  {
    name: "Enterprise Plan",
    icon: Crown,
    price: "Custom",
    period: "Pricing",
    studentCount: "Unlimited",
    description: "Tailored solutions for educational districts & multi-campus institutions",
    features: [
      "Unlimited students & staff",
      "Multi-campus management",
      "All premium features included",
      "Custom module development",
      "Dedicated account manager",
      "24/7 phone support",
      "On-site training & setup",
      "White-label solutions",
      "Advanced security & compliance",
      "Custom SLA agreements",
      "On-premise deployment options",
      "API access & custom integrations",
    ],
    limitations: [],
    popular: false,
    cta: "Contact Sales",
  },
]

const addOns = [
  { name: "Additional SMS Credits (1000)", price: "₹499/month" },
  { name: "Biometric Device Setup", price: "₹8,000/device" },
  { name: "Custom Mobile App Branding", price: "₹25,000 one-time" },
  { name: "Advanced Analytics Dashboard", price: "₹999/month" },
  { name: "WhatsApp Business Integration", price: "₹799/month" },
  { name: "Online Payment Gateway Setup", price: "₹5,000 one-time" },
]

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-ivory">
      {/* Header */}
      <section className="py-24 ashoka-pattern">
        <div className="container mx-auto px-4 text-center">
          <Badge variant="outline" className="border-leaf-gold text-leaf-gold mb-4">
            Transparent Pricing
          </Badge>
          <h1 className="font-plus-jakarta font-bold text-5xl text-royal-indigo mb-6">Affordable Pricing Plans</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            Flexible pricing designed for educational institutions of all sizes. From small schools to large districts, 
            find the perfect plan that fits your needs and budget. Start with a 30-day free trial.
          </p>

          {/* Special Offers */}
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <Badge className="bg-leaf-gold text-royal-indigo">🎓 20% off for Educational NGOs</Badge>
            <Badge className="bg-ashoka-blue text-white">💰 Save 25% with Annual Billing</Badge>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
            {plans.map((plan, index) => (
              <Card
                key={index}
                className={`relative ${
                  plan.popular ? "border-leaf-gold shadow-xl scale-105" : "border-sandstone/20"
                } hover:shadow-lg transition-all duration-300`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <Badge className="bg-leaf-gold text-royal-indigo px-4 py-1">Most Popular</Badge>
                  </div>
                )}

                <CardHeader className="text-center pb-8">
                  <div className="w-12 h-12 bg-ashoka-blue/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <plan.icon className="w-6 h-6 text-ashoka-blue" />
                  </div>
                  <CardTitle className="text-2xl font-plus-jakarta text-royal-indigo">{plan.name}</CardTitle>
                  <p className="text-muted-foreground mb-2">{plan.description}</p>
                  
                  {/* Student Count Badge */}
                  <div className="mb-4">
                    <Badge variant="outline" className="border-leaf-gold text-leaf-gold bg-leaf-gold/5">
                      For {plan.studentCount}
                    </Badge>
                  </div>

                  <div className="mt-6">
                    <div className="flex items-baseline justify-center gap-1">
                      <span className="text-4xl font-bold text-royal-indigo">{plan.price}</span>
                      <span className="text-muted-foreground">{plan.period}</span>
                    </div>
                    {plan.name !== "Enterprise Plan" && (
                      <p className="text-sm text-muted-foreground mt-2">Billed monthly • Cancel anytime</p>
                    )}
                  </div>
                </CardHeader>

                <CardContent className="space-y-6">
                  {/* Features */}
                  <div className="space-y-3">
                    {plan.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center gap-3">
                        <Check className="w-4 h-4 text-leaf-gold flex-shrink-0" />
                        <span className="text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* Limitations */}
                  {plan.limitations.length > 0 && (
                    <div className="space-y-3 pt-4 border-t border-sandstone/20">
                      {plan.limitations.map((limitation, limitIndex) => (
                        <div key={limitIndex} className="flex items-center gap-3">
                          <X className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                          <span className="text-sm text-muted-foreground">{limitation}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* CTA */}
                  <Button
                    className={`w-full mt-8 ${
                      plan.popular
                        ? "bg-ashoka-blue hover:bg-ashoka-blue/90"
                        : "bg-royal-indigo hover:bg-royal-indigo/90"
                    }`}
                  >
                    {plan.cta}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Add-ons */}
      <section className="py-16 bg-sandstone/5">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-plus-jakarta font-bold text-3xl text-royal-indigo mb-4">Add-ons & Extensions</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Enhance your TaksilaSys experience with additional modules and integrations.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <Card>
              <CardContent className="p-8">
                <div className="grid md:grid-cols-2 gap-6">
                  {addOns.map((addon, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-4 bg-white rounded-lg border border-sandstone/20"
                    >
                      <span className="font-medium">{addon.name}</span>
                      <span className="text-ashoka-blue font-semibold">{addon.price}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-plus-jakarta font-bold text-3xl text-royal-indigo mb-4">Frequently Asked Questions</h2>
          </div>

          <div className="max-w-3xl mx-auto space-y-6">
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold text-royal-indigo mb-2">What's included in the free trial?</h3>
                <p className="text-muted-foreground">
                  Full access to Standard plan features for 30 days, including up to 100 student records, all core modules,
                  and email support. No credit card required to get started.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold text-royal-indigo mb-2">How secure is our data?</h3>
                <p className="text-muted-foreground">
                  Enterprise-grade security with ISO 27001 certification, end-to-end encryption, regular backups, and
                  compliance with GDPR and FERPA standards.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold text-royal-indigo mb-2">Can we integrate with existing systems?</h3>
                <p className="text-muted-foreground">
                  Yes, we support 30+ integrations including Google Workspace, Microsoft 365, payment gateways, and
                  biometric devices. Custom integrations available for Enterprise plans.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold text-royal-indigo mb-2">What's the onboarding process?</h3>
                <p className="text-muted-foreground">
                  Typically 2-4 weeks including data migration, staff training, and device setup. Our dedicated
                  onboarding team ensures smooth transition with minimal disruption.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold text-royal-indigo mb-2">Do you offer discounts for annual payments?</h3>
                <p className="text-muted-foreground">
                  Yes! Save 25% when you pay annually. We also offer special pricing for educational NGOs, government schools,
                  and bulk deployments across multiple institutions.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 bg-gradient-to-r from-royal-indigo to-ashoka-blue">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-plus-jakarta font-bold text-3xl text-white mb-4">Ready to Transform Your Institution?</h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Join 500+ schools and coaching centers that trust TaksilaSys. Start your free trial today, no commitment
            required.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-royal-indigo hover:bg-sandstone px-8 py-6">
              Start 30-Day Free Trial
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-royal-indigo px-8 py-6 bg-transparent"
            >
              Schedule Demo Call
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
