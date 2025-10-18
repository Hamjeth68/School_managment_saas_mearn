import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Clock, Mail, Globe } from "lucide-react"

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-ivory-50">
      {/* Header */}
      <section className="py-24 ashoka-pattern bg-gradient-to-br from-ivory-50 to-sandstone-50">
        <div className="container mx-auto px-4 text-center">
          <Badge variant="outline" className="border-leaf-gold-500 text-leaf-gold-600 mb-4">
            Terms of Service
          </Badge>
          <h1 className="font-plus-jakarta font-bold text-5xl lg:text-6xl gradient-text mb-6">Terms of Service</h1>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            Please read these Terms of Service carefully before using TaksilaSys. These terms govern your use of our
            platform and services.
          </p>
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
              These Terms of Service were last updated on January 15, 2024. We may update these terms from time to time.
              When we do, we will notify you via email and update the date above.
            </p>
          </CardContent>
        </Card>

        {/* Terms Content */}
        <section className="mb-16">
          <h2 className="font-plus-jakarta font-bold text-3xl text-royal-indigo-800 mb-8">1. Acceptance of Terms</h2>
          <Card className="border-0 bg-white/80 backdrop-blur-sm">
            <CardContent className="p-8 space-y-4">
              <p className="text-muted-foreground">
                By accessing and using TaksilaSys ("the Service"), you accept and agree to be bound by the terms and
                provision of this agreement. If you do not agree to abide by the above, please do not use this service.
              </p>
              <p className="text-muted-foreground">
                These Terms of Service apply to all users of the Service, including without limitation users who are
                browsers, vendors, customers, merchants, and/or contributors of content.
              </p>
            </CardContent>
          </Card>
        </section>

        <section className="mb-16">
          <h2 className="font-plus-jakarta font-bold text-3xl text-royal-indigo-800 mb-8">2. Use License</h2>
          <Card className="border-0 bg-white/80 backdrop-blur-sm">
            <CardContent className="p-8 space-y-4">
              <p className="text-muted-foreground">
                Permission is granted to temporarily download one copy of TaksilaSys materials for personal,
                non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and
                under this license you may not:
              </p>
              <ul className="text-muted-foreground space-y-2 ml-6">
                <li>• modify or copy the materials</li>
                <li>• use the materials for any commercial purpose or for any public display</li>
                <li>• attempt to reverse engineer any software contained in TaksilaSys</li>
                <li>• remove any copyright or other proprietary notations from the materials</li>
              </ul>
            </CardContent>
          </Card>
        </section>

        <section className="mb-16">
          <h2 className="font-plus-jakarta font-bold text-3xl text-royal-indigo-800 mb-8">3. User Accounts</h2>
          <Card className="border-0 bg-white/80 backdrop-blur-sm">
            <CardContent className="p-8 space-y-4">
              <p className="text-muted-foreground">
                When you create an account with us, you must provide information that is accurate, complete, and current
                at all times. You are responsible for safeguarding the password and for all activities that occur under
                your account.
              </p>
              <p className="text-muted-foreground">
                You agree not to disclose your password to any third party. You must notify us immediately upon becoming
                aware of any breach of security or unauthorized use of your account.
              </p>
            </CardContent>
          </Card>
        </section>

        <section className="mb-16">
          <h2 className="font-plus-jakarta font-bold text-3xl text-royal-indigo-800 mb-8">4. Payment Terms</h2>
          <Card className="border-0 bg-white/80 backdrop-blur-sm">
            <CardContent className="p-8 space-y-4">
              <p className="text-muted-foreground">
                Paid services are billed in advance on a monthly or annual basis and are non-refundable. There will be
                no refunds or credits for partial months of service, upgrade/downgrade refunds, or refunds for months
                unused with an open account.
              </p>
              <p className="text-muted-foreground">
                All fees are exclusive of all taxes, levies, or duties imposed by taxing authorities, and you shall be
                responsible for payment of all such taxes, levies, or duties.
              </p>
            </CardContent>
          </Card>
        </section>

        <section className="mb-16">
          <h2 className="font-plus-jakarta font-bold text-3xl text-royal-indigo-800 mb-8">5. Data Protection</h2>
          <Card className="border-0 bg-white/80 backdrop-blur-sm">
            <CardContent className="p-8 space-y-4">
              <p className="text-muted-foreground">
                We are committed to protecting your data and privacy. All data is encrypted in transit and at rest. We
                comply with GDPR, FERPA, and other applicable data protection regulations.
              </p>
              <p className="text-muted-foreground">
                You retain all rights to your data. We will never sell, rent, or share your data with third parties
                without your explicit consent, except as required by law.
              </p>
            </CardContent>
          </Card>
        </section>

        <section className="mb-16">
          <h2 className="font-plus-jakarta font-bold text-3xl text-royal-indigo-800 mb-8">6. Service Availability</h2>
          <Card className="border-0 bg-white/80 backdrop-blur-sm">
            <CardContent className="p-8 space-y-4">
              <p className="text-muted-foreground">
                We strive to maintain 99.95% uptime for our services. However, we do not guarantee uninterrupted access
                to the Service. We may suspend the Service for maintenance, updates, or other operational reasons.
              </p>
              <p className="text-muted-foreground">
                We will provide advance notice of planned maintenance whenever possible. Emergency maintenance may be
                performed without prior notice.
              </p>
            </CardContent>
          </Card>
        </section>

        <section className="mb-16">
          <h2 className="font-plus-jakarta font-bold text-3xl text-royal-indigo-800 mb-8">7. Termination</h2>
          <Card className="border-0 bg-white/80 backdrop-blur-sm">
            <CardContent className="p-8 space-y-4">
              <p className="text-muted-foreground">
                Either party may terminate this agreement at any time with 30 days written notice. Upon termination,
                your right to use the Service will cease immediately.
              </p>
              <p className="text-muted-foreground">
                We may terminate your account immediately if you violate these terms or engage in fraudulent, illegal,
                or harmful activities.
              </p>
            </CardContent>
          </Card>
        </section>

        <section className="mb-16">
          <h2 className="font-plus-jakarta font-bold text-3xl text-royal-indigo-800 mb-8">
            8. Limitation of Liability
          </h2>
          <Card className="border-0 bg-white/80 backdrop-blur-sm">
            <CardContent className="p-8 space-y-4">
              <p className="text-muted-foreground">
                In no event shall TaksilaSys or its suppliers be liable for any damages (including, without limitation,
                damages for loss of data or profit, or due to business interruption) arising out of the use or inability
                to use TaksilaSys materials.
              </p>
              <p className="text-muted-foreground">
                Our total liability to you for any claim arising out of or relating to these terms or the Service shall
                not exceed the amount you paid us in the twelve months preceding the claim.
              </p>
            </CardContent>
          </Card>
        </section>

        {/* Contact Information */}
        <section>
          <h2 className="font-plus-jakarta font-bold text-3xl text-royal-indigo-800 mb-8">Contact Information</h2>
          <Card className="border-0 bg-white/80 backdrop-blur-sm">
            <CardContent className="p-8">
              <p className="text-muted-foreground mb-6">
                If you have any questions about these Terms of Service, please contact us:
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-ashoka-blue-600" />
                  <div>
                    <div className="font-medium text-royal-indigo-800">Email</div>
                    <div className="text-sm text-muted-foreground">legal@taksilasys.com</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Globe className="w-5 h-5 text-ashoka-blue-600 mt-0.5" />
                  <div>
                    <div className="font-medium text-royal-indigo-800">Address</div>
                    <div className="text-sm text-muted-foreground">
                      TaksilaSys Legal Team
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
      </div>
    </div>
  )
}
