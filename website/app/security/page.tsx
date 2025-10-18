import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  Shield,
  Lock,
  Eye,
  Server,
  Globe,
  FileCheck,
  Users,
  AlertTriangle,
  CheckCircle,
  Download,
  ExternalLink,
  Key,
  Database,
  Cloud,
} from "lucide-react"

const securityFeatures = [
  {
    icon: Lock,
    title: "End-to-End Encryption",
    description: "AES-256 encryption for data at rest and TLS 1.3 for data in transit",
    details: [
      "AES-256 encryption for stored data",
      "TLS 1.3 for all data transmission",
      "Encrypted database backups",
      "Key rotation every 90 days",
    ],
  },
  {
    icon: Key,
    title: "Multi-Factor Authentication",
    description: "Advanced authentication with SSO, SAML, and OAuth2 support",
    details: [
      "SMS and email-based 2FA",
      "TOTP authenticator app support",
      "SSO with Google, Microsoft",
      "SAML 2.0 for enterprise",
    ],
  },
  {
    icon: Users,
    title: "Role-Based Access Control",
    description: "Granular permissions and access controls for different user roles",
    details: [
      "Hierarchical role management",
      "Custom permission sets",
      "Temporary access grants",
      "Access review workflows",
    ],
  },
  {
    icon: Eye,
    title: "Comprehensive Audit Logs",
    description: "Complete activity tracking and forensic audit capabilities",
    details: [
      "Real-time activity monitoring",
      "Immutable audit trails",
      "Compliance reporting",
      "Forensic investigation tools",
    ],
  },
  {
    icon: Database,
    title: "Data Backup & Recovery",
    description: "Automated backups with point-in-time recovery capabilities",
    details: [
      "Automated daily backups",
      "Point-in-time recovery",
      "Cross-region replication",
      "Disaster recovery testing",
    ],
  },
  {
    icon: Globe,
    title: "Data Residency Options",
    description: "Choose where your data is stored and processed",
    details: [
      "Multiple data center locations",
      "Country-specific storage",
      "Data sovereignty compliance",
      "Local processing options",
    ],
  },
]

const complianceStandards = [
  {
    name: "ISO 27001",
    description: "Information Security Management System certification",
    status: "certified",
    validUntil: "2025",
    icon: Shield,
    details: [
      "Annual third-party audits",
      "Continuous monitoring",
      "Risk management framework",
      "Security incident response",
    ],
  },
  {
    name: "SOC 2 Type II",
    description: "Security, availability, and confidentiality controls",
    status: "certified",
    validUntil: "2024",
    icon: FileCheck,
    details: [
      "Independent auditor verification",
      "Controls effectiveness testing",
      "Quarterly compliance reviews",
      "Customer audit reports available",
    ],
  },
  {
    name: "GDPR",
    description: "General Data Protection Regulation compliance",
    status: "compliant",
    validUntil: "ongoing",
    icon: Globe,
    details: [
      "Data protection by design",
      "Right to be forgotten",
      "Data portability support",
      "Privacy impact assessments",
    ],
  },
  {
    name: "FERPA",
    description: "Family Educational Rights and Privacy Act aligned",
    status: "aligned",
    validUntil: "ongoing",
    icon: Users,
    details: [
      "Student data protection",
      "Parental consent management",
      "Educational record security",
      "Directory information controls",
    ],
  },
  {
    name: "COPPA",
    description: "Children's Online Privacy Protection Act compliance",
    status: "compliant",
    validUntil: "ongoing",
    icon: Shield,
    details: [
      "Parental consent verification",
      "Age-appropriate data collection",
      "Child data deletion rights",
      "Safe communication channels",
    ],
  },
  {
    name: "PCI DSS",
    description: "Payment Card Industry Data Security Standard",
    status: "certified",
    validUntil: "2024",
    icon: Lock,
    details: [
      "Secure payment processing",
      "Cardholder data protection",
      "Regular security testing",
      "Compliance validation",
    ],
  },
]

const securityPolicies = [
  {
    title: "Data Retention Policy",
    description: "Clear guidelines on how long different types of data are retained",
    lastUpdated: "2024-01-15",
  },
  {
    title: "Incident Response Plan",
    description: "Comprehensive plan for handling security incidents and breaches",
    lastUpdated: "2024-02-01",
  },
  {
    title: "Privacy Policy",
    description: "Detailed privacy policy explaining data collection and usage",
    lastUpdated: "2024-01-10",
  },
  {
    title: "Acceptable Use Policy",
    description: "Guidelines for appropriate use of the TaksilaSys platform",
    lastUpdated: "2024-01-20",
  },
  {
    title: "Vendor Security Assessment",
    description: "Security requirements for third-party vendors and integrations",
    lastUpdated: "2024-02-05",
  },
]

export default function SecurityPage() {
  return (
    <div className="min-h-screen bg-ivory-50">
      {/* Header */}
      <section className="py-24 ashoka-pattern bg-gradient-to-br from-ivory-50 to-sandstone-50">
        <div className="container mx-auto px-4 text-center">
          <Badge variant="outline" className="border-leaf-gold-500 text-leaf-gold-600 mb-4">
            Enterprise-Grade Security
          </Badge>
          <h1 className="font-plus-jakarta font-bold text-5xl lg:text-6xl gradient-text mb-6">
            Security & Compliance First
          </h1>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed mb-8">
            TaksilaSys is built with security at its core. We maintain the highest standards of data protection,
            privacy, and compliance to keep your educational data safe and secure.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <Badge className="bg-green-100 text-green-700">
              <CheckCircle className="w-4 h-4 mr-1" />
              ISO 27001 Certified
            </Badge>
            <Badge className="bg-blue-100 text-blue-700">
              <Shield className="w-4 h-4 mr-1" />
              SOC 2 Type II
            </Badge>
            <Badge className="bg-purple-100 text-purple-700">
              <Globe className="w-4 h-4 mr-1" />
              GDPR Compliant
            </Badge>
            <Badge className="bg-orange-100 text-orange-700">
              <FileCheck className="w-4 h-4 mr-1" />
              FERPA Aligned
            </Badge>
          </div>
        </div>
      </section>

      {/* Security Features */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-plus-jakarta font-bold text-4xl text-royal-indigo-800 mb-6">
              Comprehensive Security Features
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Multi-layered security architecture designed to protect your data at every level
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {securityFeatures.map((feature, index) => (
              <Card
                key={index}
                className="group hover:shadow-xl transition-all duration-300 border-0 bg-white/80 backdrop-blur-sm"
              >
                <CardHeader className="pb-4">
                  <div className="w-12 h-12 bg-royal-indigo-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-royal-indigo-200 transition-colors">
                    <feature.icon className="w-6 h-6 text-royal-indigo-600" />
                  </div>
                  <CardTitle className="text-xl font-plus-jakarta text-royal-indigo-800">{feature.title}</CardTitle>
                </CardHeader>

                <CardContent className="space-y-4">
                  <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>

                  <div className="space-y-2">
                    {feature.details.map((detail, detailIndex) => (
                      <div key={detailIndex} className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                        <span className="text-xs text-muted-foreground">{detail}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Compliance Standards */}
      <section className="py-20 bg-gradient-to-r from-sandstone-50 to-ivory-100">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-plus-jakarta font-bold text-4xl text-royal-indigo-800 mb-6">
              Compliance & Certifications
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              We maintain compliance with international standards and regulations for educational data protection
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {complianceStandards.map((standard, index) => (
              <Card
                key={index}
                className="group hover:shadow-xl transition-all duration-300 border-0 bg-white/80 backdrop-blur-sm"
              >
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                      <standard.icon className="w-6 h-6 text-green-600" />
                    </div>
                    <Badge
                      className={`${
                        standard.status === "certified"
                          ? "bg-green-100 text-green-700"
                          : standard.status === "compliant"
                            ? "bg-blue-100 text-blue-700"
                            : "bg-purple-100 text-purple-700"
                      } text-xs`}
                    >
                      {standard.status}
                    </Badge>
                  </div>
                  <CardTitle className="text-xl font-plus-jakarta text-royal-indigo-800">{standard.name}</CardTitle>
                  <p className="text-sm text-muted-foreground">Valid until: {standard.validUntil}</p>
                </CardHeader>

                <CardContent className="space-y-4">
                  <p className="text-muted-foreground text-sm leading-relaxed">{standard.description}</p>

                  <div className="space-y-2">
                    {standard.details.map((detail, detailIndex) => (
                      <div key={detailIndex} className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 bg-leaf-gold-500 rounded-full flex-shrink-0 mt-2" />
                        <span className="text-xs text-muted-foreground">{detail}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Security Policies */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="font-plus-jakarta font-bold text-4xl text-royal-indigo-800 mb-6">
                Security Policies & Documentation
              </h2>
              <p className="text-xl text-muted-foreground">
                Transparent policies and comprehensive documentation for our security practices
              </p>
            </div>

            <div className="space-y-4">
              {securityPolicies.map((policy, index) => (
                <Card
                  key={index}
                  className="group hover:shadow-lg transition-all duration-300 border-0 bg-white/80 backdrop-blur-sm"
                >
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <h3 className="font-semibold text-royal-indigo-800 mb-2">{policy.title}</h3>
                        <p className="text-sm text-muted-foreground mb-2">{policy.description}</p>
                        <p className="text-xs text-muted-foreground">
                          Last updated: {new Date(policy.lastUpdated).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 ml-4">
                        <Button variant="outline" size="sm">
                          <Download className="w-4 h-4 mr-2" />
                          Download
                        </Button>
                        <Button variant="ghost" size="sm">
                          <ExternalLink className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Security Monitoring */}
      <section className="py-20 bg-gradient-to-r from-royal-indigo-600 to-ashoka-blue-600">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-plus-jakarta font-bold text-4xl text-white mb-6">24/7 Security Monitoring</h2>
            <p className="text-xl text-white/90 mb-12 leading-relaxed">
              Our security operations center monitors your data around the clock with advanced threat detection and
              automated incident response capabilities.
            </p>

            <div className="grid md:grid-cols-3 gap-8 mb-12">
              <Card className="bg-white/10 backdrop-blur-md border-white/20 text-white">
                <CardContent className="p-6 text-center">
                  <AlertTriangle className="w-8 h-8 text-leaf-gold-400 mx-auto mb-4" />
                  <h3 className="font-semibold text-lg mb-2">Threat Detection</h3>
                  <p className="text-sm text-white/80">
                    AI-powered threat detection with real-time alerts and automated response
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-white/10 backdrop-blur-md border-white/20 text-white">
                <CardContent className="p-6 text-center">
                  <Server className="w-8 h-8 text-leaf-gold-400 mx-auto mb-4" />
                  <h3 className="font-semibold text-lg mb-2">Infrastructure Security</h3>
                  <p className="text-sm text-white/80">
                    Secure cloud infrastructure with redundancy and failover capabilities
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-white/10 backdrop-blur-md border-white/20 text-white">
                <CardContent className="p-6 text-center">
                  <Cloud className="w-8 h-8 text-leaf-gold-400 mx-auto mb-4" />
                  <h3 className="font-semibold text-lg mb-2">Backup & Recovery</h3>
                  <p className="text-sm text-white/80">
                    Automated backups with 99.9% recovery guarantee and disaster recovery testing
                  </p>
                </CardContent>
              </Card>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-royal-indigo-600 hover:bg-ivory-100 px-8 py-6">
                Security Whitepaper
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-royal-indigo-600 px-8 py-6 bg-transparent"
              >
                Schedule Security Review
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
