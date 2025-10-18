import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Shield, Eye, Lock, Users, Globe, FileText, Clock, Mail } from "lucide-react"

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-ivory-50">
      {/* Header */}
      <section className="py-24 ashoka-pattern bg-gradient-to-br from-ivory-50 to-sandstone-50">
        <div className="container mx-auto px-4 text-center">
          <Badge variant="outline" className="border-leaf-gold-500 text-leaf-gold-600 mb-4">
            Privacy Policy
          </Badge>
          <h1 className="font-plus-jakarta font-bold text-5xl lg:text-6xl gradient-text mb-6">Your Privacy Matters</h1>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed mb-8">
            At TaksilaSys, we are committed to protecting your privacy and ensuring the security of your personal and
            institutional data. This policy explains how we collect, use, and protect your information.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Badge className="bg-green-100 text-green-700">
              <Shield className="w-4 h-4 mr-1" />
              GDPR Compliant
            </Badge>
            <Badge className="bg-blue-100 text-blue-700">
              <FileText className="w-4 h-4 mr-1" />
              FERPA Aligned
            </Badge>
            <Badge className="bg-purple-100 text-purple-700">
              <Lock className="w-4 h-4 mr-1" />
              ISO 27001 Certified
            </Badge>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-20 max-w-4xl">
        {/* Last Updated */}
        <Card className="border-0 bg-white/80 backdrop-blur-sm mb-12">
          <CardContent className="p-8">
            <div className="flex items-center gap-4 mb-4">
              <Clock className="w-6 h-6 text-ashoka-blue-600" />
              <div>
                <h3 className="font-semibold text-royal-indigo-800">Last Updated</h3>
                <p className="text-muted-foreground">January 15, 2024</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">
              This Privacy Policy was last updated on January 15, 2024. We may update this policy from time to time.
              When we do, we will notify you via email and update the date above.
            </p>
          </CardContent>
        </Card>

        {/* Privacy Principles */}
        <section className="mb-16">
          <h2 className="font-plus-jakarta font-bold text-3xl text-royal-indigo-800 mb-8">Our Privacy Principles</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="border-0 bg-white/80 backdrop-blur-sm">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Shield className="w-6 h-6 text-ashoka-blue-600" />
                  <h3 className="font-semibold text-royal-indigo-800">Data Protection</h3>
                </div>
                <p className="text-sm text-muted-foreground">
                  We implement industry-leading security measures to protect your data from unauthorized access,
                  alteration, or disclosure.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 bg-white/80 backdrop-blur-sm">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Eye className="w-6 h-6 text-leaf-gold-600" />
                  <h3 className="font-semibold text-royal-indigo-800">Transparency</h3>
                </div>
                <p className="text-sm text-muted-foreground">
                  We are transparent about what data we collect, how we use it, and who we share it with. No hidden
                  practices.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 bg-white/80 backdrop-blur-sm">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Users className="w-6 h-6 text-royal-indigo-600" />
                  <h3 className="font-semibent text-royal-indigo-800">User Control</h3>
                </div>
                <p className="text-sm text-muted-foreground">
                  You have control over your data. You can access, update, delete, or export your information at any
                  time.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 bg-white/80 backdrop-blur-sm">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Globe className="w-6 h-6 text-sandstone-600" />
                  <h3 className="font-semibold text-royal-indigo-800">Global Compliance</h3>
                </div>
                <p className="text-sm text-muted-foreground">
                  We comply with international privacy laws including GDPR, FERPA, COPPA, and other regional
                  regulations.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Information We Collect */}
        <section className="mb-16">
          <h2 className="font-plus-jakarta font-bold text-3xl text-royal-indigo-800 mb-8">Information We Collect</h2>
          <Card className="border-0 bg-white/80 backdrop-blur-sm">
            <CardContent className="p-8 space-y-8">
              <div>
                <h3 className="font-semibold text-xl text-royal-indigo-800 mb-4">1. Information You Provide</h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium text-royal-indigo-700 mb-2">Account Information</h4>
                    <p className="text-sm text-muted-foreground mb-2">When you create an account, we collect:</p>
                    <ul className="text-sm text-muted-foreground space-y-1 ml-4">
                      <li>• Name, email address, phone number</li>
                      <li>• Institution name and address</li>
                      <li>• Role and job title</li>
                      <li>• Password (encrypted)</li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-medium text-royal-indigo-700 mb-2">Student and Staff Data</h4>
                    <p className="text-sm text-muted-foreground mb-2">As part of our service, you may provide:</p>
                    <ul className="text-sm text-muted-foreground space-y-1 ml-4">
                      <li>• Student names, classes, and academic records</li>
                      <li>• Parent/guardian contact information</li>
                      <li>• Staff information and roles</li>
                      <li>• Attendance and performance data</li>
                      <li>• Fee and payment information</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-xl text-royal-indigo-800 mb-4">
                  2. Information We Collect Automatically
                </h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium text-royal-indigo-700 mb-2">Usage Information</h4>
                    <ul className="text-sm text-muted-foreground space-y-1 ml-4">
                      <li>• How you use our platform and features</li>
                      <li>• Pages visited and time spent</li>
                      <li>• Device information and browser type</li>
                      <li>• IP address and location data</li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-medium text-royal-indigo-700 mb-2">Technical Information</h4>
                    <ul className="text-sm text-muted-foreground space-y-1 ml-4">
                      <li>• Log files and error reports</li>
                      <li>• Performance and analytics data</li>
                      <li>• Cookies and similar technologies</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-xl text-royal-indigo-800 mb-4">3. Information from Third Parties</h3>
                <p className="text-sm text-muted-foreground mb-2">We may receive information from:</p>
                <ul className="text-sm text-muted-foreground space-y-1 ml-4">
                  <li>• Payment processors for transaction data</li>
                  <li>• Integration partners (with your consent)</li>
                  <li>• Public databases for verification purposes</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* How We Use Information */}
        <section className="mb-16">
          <h2 className="font-plus-jakarta font-bold text-3xl text-royal-indigo-800 mb-8">
            How We Use Your Information
          </h2>
          <Card className="border-0 bg-white/80 backdrop-blur-sm">
            <CardContent className="p-8 space-y-6">
              <div>
                <h3 className="font-semibold text-lg text-royal-indigo-800 mb-3">Service Provision</h3>
                <ul className="text-sm text-muted-foreground space-y-1 ml-4">
                  <li>• Provide and maintain TaksilaSys platform</li>
                  <li>• Process transactions and manage accounts</li>
                  <li>• Enable communication between users</li>
                  <li>• Generate reports and analytics</li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold text-lg text-royal-indigo-800 mb-3">Communication</h3>
                <ul className="text-sm text-muted-foreground space-y-1 ml-4">
                  <li>• Send service-related notifications</li>
                  <li>• Provide customer support</li>
                  <li>• Share product updates and improvements</li>
                  <li>• Send marketing communications (with consent)</li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold text-lg text-royal-indigo-800 mb-3">Improvement and Security</h3>
                <ul className="text-sm text-muted-foreground space-y-1 ml-4">
                  <li>• Improve our platform and develop new features</li>
                  <li>• Ensure security and prevent fraud</li>
                  <li>• Comply with legal obligations</li>
                  <li>• Conduct research and analytics</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Information Sharing */}
        <section className="mb-16">
          <h2 className="font-plus-jakarta font-bold text-3xl text-royal-indigo-800 mb-8">Information Sharing</h2>
          <Card className="border-0 bg-white/80 backdrop-blur-sm">
            <CardContent className="p-8 space-y-6">
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <h3 className="font-semibold text-green-800 mb-2">We Do NOT Sell Your Data</h3>
                <p className="text-sm text-green-700">
                  TaksilaSys never sells, rents, or trades your personal information to third parties for marketing
                  purposes.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-lg text-royal-indigo-800 mb-3">We May Share Information With:</h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium text-royal-indigo-700 mb-2">Service Providers</h4>
                    <p className="text-sm text-muted-foreground">
                      Trusted third-party vendors who help us provide our services (hosting, payment processing,
                      customer support) under strict confidentiality agreements.
                    </p>
                  </div>

                  <div>
                    <h4 className="font-medium text-royal-indigo-700 mb-2">Legal Requirements</h4>
                    <p className="text-sm text-muted-foreground">
                      When required by law, court order, or government request, or to protect our rights and safety.
                    </p>
                  </div>

                  <div>
                    <h4 className="font-medium text-royal-indigo-700 mb-2">Business Transfers</h4>
                    <p className="text-sm text-muted-foreground">
                      In the event of a merger, acquisition, or sale of assets, with appropriate notice to users.
                    </p>
                  </div>

                  <div>
                    <h4 className="font-medium text-royal-indigo-700 mb-2">With Your Consent</h4>
                    <p className="text-sm text-muted-foreground">
                      Any other sharing will only occur with your explicit consent.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Your Rights */}
        <section className="mb-16">
          <h2 className="font-plus-jakarta font-bold text-3xl text-royal-indigo-800 mb-8">Your Rights and Choices</h2>
          <Card className="border-0 bg-white/80 backdrop-blur-sm">
            <CardContent className="p-8 space-y-6">
              <div>
                <h3 className="font-semibold text-lg text-royal-indigo-800 mb-3">Data Access and Control</h3>
                <ul className="text-sm text-muted-foreground space-y-2 ml-4">
                  <li>
                    • <strong>Access:</strong> Request a copy of your personal data
                  </li>
                  <li>
                    • <strong>Update:</strong> Correct or update your information
                  </li>
                  <li>
                    • <strong>Delete:</strong> Request deletion of your data (subject to legal requirements)
                  </li>
                  <li>
                    • <strong>Export:</strong> Download your data in a portable format
                  </li>
                  <li>
                    • <strong>Restrict:</strong> Limit how we process your data
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold text-lg text-royal-indigo-800 mb-3">Communication Preferences</h3>
                <ul className="text-sm text-muted-foreground space-y-2 ml-4">
                  <li>• Opt out of marketing communications</li>
                  <li>• Choose notification preferences</li>
                  <li>• Manage cookie settings</li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold text-lg text-royal-indigo-800 mb-3">How to Exercise Your Rights</h3>
                <p className="text-sm text-muted-foreground mb-2">To exercise any of these rights, contact us at:</p>
                <div className="bg-ashoka-blue-50 border border-ashoka-blue-200 rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Mail className="w-4 h-4 text-ashoka-blue-600" />
                    <span className="font-medium text-ashoka-blue-800">privacy@taksilasys.com</span>
                  </div>
                  <p className="text-sm text-ashoka-blue-700">We will respond to your request within 30 days.</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Data Security */}
        <section className="mb-16">
          <h2 className="font-plus-jakarta font-bold text-3xl text-royal-indigo-800 mb-8">Data Security</h2>
          <Card className="border-0 bg-white/80 backdrop-blur-sm">
            <CardContent className="p-8 space-y-6">
              <div>
                <h3 className="font-semibold text-lg text-royal-indigo-800 mb-3">Security Measures</h3>
                <ul className="text-sm text-muted-foreground space-y-2 ml-4">
                  <li>• AES-256 encryption for data at rest</li>
                  <li>• TLS 1.3 encryption for data in transit</li>
                  <li>• Multi-factor authentication</li>
                  <li>• Regular security audits and penetration testing</li>
                  <li>• ISO 27001 certified security management</li>
                  <li>• SOC 2 Type II compliance</li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold text-lg text-royal-indigo-800 mb-3">Data Retention</h3>
                <p className="text-sm text-muted-foreground mb-2">We retain your data only as long as necessary for:</p>
                <ul className="text-sm text-muted-foreground space-y-1 ml-4">
                  <li>• Providing our services</li>
                  <li>• Complying with legal obligations</li>
                  <li>• Resolving disputes</li>
                  <li>• Enforcing our agreements</li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold text-lg text-royal-indigo-800 mb-3">International Transfers</h3>
                <p className="text-sm text-muted-foreground">
                  Your data may be transferred to and processed in countries other than your own. We ensure appropriate
                  safeguards are in place, including standard contractual clauses and adequacy decisions.
                </p>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Children's Privacy */}
        <section className="mb-16">
          <h2 className="font-plus-jakarta font-bold text-3xl text-royal-indigo-800 mb-8">Children's Privacy</h2>
          <Card className="border-0 bg-white/80 backdrop-blur-sm">
            <CardContent className="p-8">
              <p className="text-sm text-muted-foreground mb-4">
                TaksilaSys is designed for educational institutions and may process information about students under 18.
                We comply with COPPA and other children's privacy laws:
              </p>
              <ul className="text-sm text-muted-foreground space-y-2 ml-4">
                <li>• We only collect student data necessary for educational purposes</li>
                <li>• Parental consent is obtained when required</li>
                <li>• Parents can access and request deletion of their child's data</li>
                <li>• We do not use student data for advertising or marketing</li>
                <li>• Student data is not shared with third parties except as necessary for educational services</li>
              </ul>
            </CardContent>
          </Card>
        </section>

        {/* Contact Information */}
        <section className="mb-16">
          <h2 className="font-plus-jakarta font-bold text-3xl text-royal-indigo-800 mb-8">Contact Us</h2>
          <Card className="border-0 bg-white/80 backdrop-blur-sm">
            <CardContent className="p-8">
              <p className="text-sm text-muted-foreground mb-6">
                If you have questions about this Privacy Policy or our privacy practices, please contact us:
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-ashoka-blue-600" />
                  <div>
                    <div className="font-medium text-royal-indigo-800">Email</div>
                    <div className="text-sm text-muted-foreground">privacy@taksilasys.com</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Globe className="w-5 h-5 text-ashoka-blue-600 mt-0.5" />
                  <div>
                    <div className="font-medium text-royal-indigo-800">Address</div>
                    <div className="text-sm text-muted-foreground">
                      TaksilaSys Privacy Team
                      <br />
                      Koramangala, Bangalore 560034
                      <br />
                      Karnataka, India
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Changes to Policy */}
        <section>
          <h2 className="font-plus-jakarta font-bold text-3xl text-royal-indigo-800 mb-8">Changes to This Policy</h2>
          <Card className="border-0 bg-white/80 backdrop-blur-sm">
            <CardContent className="p-8">
              <p className="text-sm text-muted-foreground mb-4">
                We may update this Privacy Policy from time to time to reflect changes in our practices or for legal
                reasons. When we make changes:
              </p>
              <ul className="text-sm text-muted-foreground space-y-2 ml-4">
                <li>• We will update the "Last Updated" date at the top of this policy</li>
                <li>• We will notify you via email if the changes are significant</li>
                <li>• We will post a notice on our website</li>
                <li>• Your continued use of our services constitutes acceptance of the updated policy</li>
              </ul>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  )
}
