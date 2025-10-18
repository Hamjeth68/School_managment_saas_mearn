import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  BookOpen,
  GraduationCap,
  FileText,
  Video,
  Users,
  BarChart3,
  Trophy,
  Clock,
  CheckCircle,
  Calendar,
  Target,
  TrendingUp,
} from "lucide-react"

const lmsFeatures = [
  {
    icon: BookOpen,
    title: "Content Management",
    description: "Comprehensive digital library and content delivery system",
    features: [
      "Multi-format content support (PDF, Video, Audio, Interactive)",
      "Organized subject-wise content libraries",
      "Version control and content updates",
      "Content scheduling and drip release",
      "Interactive multimedia lessons",
      "Offline content synchronization",
    ],
    benefits: ["Centralized content", "Easy access", "Version control", "Scheduled delivery"],
    metrics: { engagement: "85%", completion: "92%", satisfaction: "4.8/5" },
  },
  {
    icon: GraduationCap,
    title: "Assessment & Exams",
    description: "Comprehensive online examination and assessment platform",
    features: [
      "Multiple question types (MCQ, Essay, Fill-ups, Match)",
      "Randomized question papers",
      "Timed examinations with auto-submit",
      "Proctoring and anti-cheating measures",
      "Instant grading and feedback",
      "Detailed performance analytics",
    ],
    benefits: ["Secure examinations", "Instant results", "Anti-cheating", "Detailed analytics"],
    metrics: { accuracy: "99.5%", efficiency: "80%", security: "100%" },
  },
  {
    icon: FileText,
    title: "Assignment Management",
    description: "Complete assignment lifecycle from creation to evaluation",
    features: [
      "Assignment creation with rubrics",
      "File upload and submission tracking",
      "Plagiarism detection integration",
      "Peer review assignments",
      "Grade book integration",
      "Feedback and annotation tools",
    ],
    benefits: ["Streamlined workflow", "Plagiarism detection", "Easy grading", "Rich feedback"],
    metrics: { submissions: "95%", grading: "60%", feedback: "4.7/5" },
  },
  {
    icon: TrendingUp,
    title: "Progress Tracking",
    description: "Comprehensive learning analytics and progress monitoring",
    features: [
      "Individual student progress tracking",
      "Learning path recommendations",
      "Performance trend analysis",
      "Skill gap identification",
      "Parent progress reports",
      "Intervention alerts",
    ],
    benefits: ["Personalized learning", "Early intervention", "Data-driven insights", "Parent engagement"],
    metrics: { improvement: "35%", engagement: "90%", retention: "96%" },
  },
]

const gradingSystem = {
  title: "Advanced Grading & Evaluation",
  features: [
    {
      name: "Weighted Grading",
      description: "Configure custom weightage for different assessment types",
      icon: BarChart3,
    },
    {
      name: "Rubric-based Evaluation",
      description: "Create detailed rubrics for consistent and fair evaluation",
      icon: Target,
    },
    {
      name: "Continuous Assessment",
      description: "Track formative assessments throughout the learning journey",
      icon: Calendar,
    },
    {
      name: "Grade Analytics",
      description: "Comprehensive analytics on student performance trends",
      icon: TrendingUp,
    },
  ],
}

const integrations = [
  {
    name: "Google Classroom",
    description: "Seamless integration with Google's educational platform",
    features: ["Assignment sync", "Grade passback", "Roster import", "Single sign-on"],
    logo: "/placeholder.svg?height=40&width=120&text=Google+Classroom",
  },
  {
    name: "Microsoft Teams",
    description: "Integration with Microsoft Teams for Education",
    features: ["Teams meetings", "OneNote integration", "Assignment sync", "Collaboration tools"],
    logo: "/placeholder.svg?height=40&width=120&text=Microsoft+Teams",
  },
  {
    name: "Zoom",
    description: "Video conferencing for virtual classrooms",
    features: ["Scheduled meetings", "Recording", "Breakout rooms", "Attendance tracking"],
    logo: "/placeholder.svg?height=40&width=120&text=Zoom",
  },
  {
    name: "Turnitin",
    description: "Advanced plagiarism detection and feedback",
    features: ["Originality check", "Feedback Studio", "Grade passback", "Similarity reports"],
    logo: "/placeholder.svg?height=40&width=120&text=Turnitin",
  },
]

const caseStudy = {
  institution: "St. Xavier's School, Kolkata",
  type: "Private School",
  students: "1500+",
  challenge:
    "Traditional paper-based assessments were time-consuming, prone to errors, and provided limited insights into student performance patterns.",
  solution:
    "Implemented TaksilaSys LMS with online assessments, automated grading, progress tracking, and parent portal integration for comprehensive learning management.",
  results: [
    { metric: "Grading Time", value: "75%", description: "Reduction in grading time" },
    { metric: "Student Engagement", value: "90%", description: "Active participation rate" },
    { metric: "Performance Insights", value: "360°", description: "Complete learning analytics" },
    { metric: "Paper Savings", value: "80%", description: "Reduction in paper usage" },
  ],
  testimonial:
    "From enrollment to graduation, TaksilaSys handles everything. The analytics dashboard gives us insights we never had before about student performance.",
  author: "Sister Mary Joseph, Administrator",
}

const learningPaths = [
  {
    subject: "Mathematics",
    topics: ["Algebra", "Geometry", "Calculus", "Statistics"],
    progress: 75,
    nextMilestone: "Advanced Calculus",
  },
  {
    subject: "Physics",
    topics: ["Mechanics", "Thermodynamics", "Optics", "Electronics"],
    progress: 60,
    nextMilestone: "Quantum Physics",
  },
  {
    subject: "Chemistry",
    topics: ["Organic", "Inorganic", "Physical", "Analytical"],
    progress: 85,
    nextMilestone: "Biochemistry",
  },
]

export default function LMSPage() {
  return (
    <div className="min-h-screen bg-ivory-50">
      {/* Header */}
      <section className="py-24 ashoka-pattern bg-gradient-to-br from-ivory-50 to-sandstone-50">
        <div className="container mx-auto px-4 text-center">
          <Badge variant="outline" className="border-leaf-gold-500 text-leaf-gold-600 mb-4">
            Learning Management System
          </Badge>
          <h1 className="font-plus-jakarta font-bold text-5xl lg:text-6xl gradient-text mb-6">
            Knowledge Delivery Worthy of Takshashila
          </h1>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed mb-8">
            Comprehensive LMS with content management, assessments, progress tracking, and analytics. Create engaging
            learning experiences that inspire and educate with ancient wisdom and modern technology.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <Badge className="bg-green-100 text-green-700">
              <CheckCircle className="w-4 h-4 mr-1" />
              85% Engagement Rate
            </Badge>
            <Badge className="bg-blue-100 text-blue-700">
              <Clock className="w-4 h-4 mr-1" />
              Real-time Progress
            </Badge>
            <Badge className="bg-purple-100 text-purple-700">
              <Trophy className="w-4 h-4 mr-1" />
              Advanced Analytics
            </Badge>
          </div>
        </div>
      </section>

      {/* Core LMS Features */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-plus-jakarta font-bold text-4xl text-royal-indigo-800 mb-6">
              Complete Learning Management Suite
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Everything you need to deliver engaging educational content, assess learning, and track progress
            </p>
          </div>

          <Tabs defaultValue="content" className="max-w-7xl mx-auto">
            <TabsList className="grid w-full grid-cols-4 mb-12 bg-white/50 backdrop-blur-sm">
              <TabsTrigger value="content">Content</TabsTrigger>
              <TabsTrigger value="assessment">Assessment</TabsTrigger>
              <TabsTrigger value="assignments">Assignments</TabsTrigger>
              <TabsTrigger value="progress">Progress</TabsTrigger>
            </TabsList>

            {lmsFeatures.map((feature, index) => (
              <TabsContent key={index} value={feature.title.toLowerCase().split(" ")[0]} className="space-y-8">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                  <div>
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-16 h-16 bg-royal-indigo-100 rounded-2xl flex items-center justify-center">
                        <feature.icon className="w-8 h-8 text-royal-indigo-600" />
                      </div>
                      <div>
                        <h3 className="font-plus-jakarta font-bold text-3xl text-royal-indigo-800">{feature.title}</h3>
                        <p className="text-lg text-muted-foreground">{feature.description}</p>
                      </div>
                    </div>

                    <div className="space-y-4 mb-8">
                      <h4 className="font-semibold text-royal-indigo-800">Key Features</h4>
                      <div className="grid gap-2">
                        {feature.features.map((item, itemIndex) => (
                          <div key={itemIndex} className="flex items-start gap-3">
                            <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                            <span className="text-sm text-muted-foreground">{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="bg-gradient-to-r from-sandstone-50 to-ivory-100 rounded-xl p-6">
                      <h4 className="font-semibold text-royal-indigo-700 mb-4">Performance Metrics</h4>
                      <div className="grid grid-cols-3 gap-4">
                        {Object.entries(feature.metrics).map(([key, value]) => (
                          <div key={key} className="text-center">
                            <div className="text-2xl font-bold text-ashoka-blue-600 mb-1">{value}</div>
                            <div className="text-xs text-muted-foreground capitalize">
                              {key.replace(/([A-Z])/g, " $1").trim()}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="relative">
                    <div className="bg-white/90 backdrop-blur-md rounded-3xl shadow-2xl border border-white/20 p-8">
                      <div className="text-center mb-6">
                        <h4 className="font-semibold text-royal-indigo-800 mb-2">{feature.title} Dashboard</h4>
                        <p className="text-sm text-muted-foreground">Live performance metrics</p>
                      </div>

                      {/* Learning Path Visualization */}
                      {index === 3 && (
                        <div className="space-y-4">
                          {learningPaths.slice(0, 2).map((path, pathIndex) => (
                            <div
                              key={pathIndex}
                              className="bg-gradient-to-r from-royal-indigo-50 to-ashoka-blue-50 rounded-lg p-4"
                            >
                              <div className="flex items-center justify-between mb-2">
                                <span className="font-medium text-royal-indigo-800">{path.subject}</span>
                                <span className="text-sm text-ashoka-blue-600">{path.progress}%</span>
                              </div>
                              <div className="w-full bg-white rounded-full h-2 mb-2">
                                <div
                                  className="bg-ashoka-blue-500 h-2 rounded-full transition-all duration-500"
                                  style={{ width: `${path.progress}%` }}
                                />
                              </div>
                              <div className="text-xs text-muted-foreground">Next: {path.nextMilestone}</div>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Default metrics display for other features */}
                      {index !== 3 && (
                        <div className="bg-gradient-to-br from-royal-indigo-50 to-royal-indigo-100 rounded-2xl p-6 text-center">
                          <feature.icon className="w-12 h-12 text-royal-indigo-600 mx-auto mb-4" />
                          <div className="text-3xl font-bold text-royal-indigo-700 mb-2">
                            {Object.values(feature.metrics)[0]}
                          </div>
                          <div className="text-sm text-royal-indigo-600">
                            {Object.keys(feature.metrics)[0]
                              .replace(/([A-Z])/g, " $1")
                              .trim()}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>

      {/* Advanced Grading System */}
      <section className="py-20 bg-gradient-to-r from-sandstone-50 to-ivory-100">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-plus-jakarta font-bold text-4xl text-royal-indigo-800 mb-6">{gradingSystem.title}</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Sophisticated grading and evaluation tools that ensure fair, consistent, and comprehensive assessment
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
            {gradingSystem.features.map((feature, index) => (
              <Card key={index} className="border-0 bg-white/80 backdrop-blur-sm hover:shadow-lg transition-shadow">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 bg-ashoka-blue-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <feature.icon className="w-6 h-6 text-ashoka-blue-600" />
                  </div>
                  <h3 className="font-plus-jakarta font-bold text-lg text-royal-indigo-800 mb-3">{feature.name}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Integrations */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-plus-jakarta font-bold text-4xl text-royal-indigo-800 mb-6">LMS Integrations</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Seamlessly connect with popular educational tools and platforms
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
            {integrations.map((integration, index) => (
              <Card key={index} className="border-0 bg-white/80 backdrop-blur-sm hover:shadow-lg transition-shadow">
                <CardHeader className="text-center">
                  <div className="h-12 flex items-center justify-center mb-4">
                    <img
                      src={integration.logo || "/placeholder.svg"}
                      alt={integration.name}
                      className="h-8 object-contain"
                    />
                  </div>
                  <CardTitle className="text-lg font-plus-jakarta text-royal-indigo-800">{integration.name}</CardTitle>
                  <p className="text-sm text-muted-foreground">{integration.description}</p>
                </CardHeader>
                <CardContent className="space-y-2">
                  {integration.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center gap-2">
                      <CheckCircle className="w-3 h-3 text-green-500" />
                      <span className="text-xs text-muted-foreground">{feature}</span>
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
            <h2 className="font-plus-jakarta font-bold text-4xl text-royal-indigo-800 mb-6">LMS Success Story</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              How {caseStudy.institution} revolutionized their learning and assessment process
            </p>
          </div>

          <Card className="max-w-6xl mx-auto border-0 bg-white/80 backdrop-blur-sm">
            <CardContent className="p-12">
              <div className="grid lg:grid-cols-2 gap-12">
                <div className="space-y-8">
                  <div>
                    <h3 className="font-plus-jakarta font-bold text-2xl text-royal-indigo-800 mb-2">
                      {caseStudy.institution}
                    </h3>
                    <div className="flex items-center gap-4 mb-6">
                      <Badge className="bg-ashoka-blue-100 text-ashoka-blue-700">{caseStudy.type}</Badge>
                      <Badge className="bg-leaf-gold-100 text-leaf-gold-700">{caseStudy.students} Students</Badge>
                    </div>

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
                  <h4 className="font-semibold text-royal-indigo-700 text-center">Learning Transformation</h4>
                  <div className="grid grid-cols-2 gap-6">
                    {caseStudy.results.map((result, index) => (
                      <div key={index} className="text-center">
                        <div className="text-3xl font-bold text-royal-indigo-600 mb-2">{result.value}</div>
                        <div className="font-medium text-royal-indigo-800 mb-1">{result.metric}</div>
                        <div className="text-xs text-muted-foreground">{result.description}</div>
                      </div>
                    ))}
                  </div>

                  <div className="bg-gradient-to-r from-leaf-gold-50 to-sandstone-50 rounded-xl p-6 text-center">
                    <div className="text-lg font-bold text-royal-indigo-800 mb-2">Student Performance</div>
                    <div className="text-3xl font-bold text-leaf-gold-600">+25%</div>
                    <div className="text-sm text-muted-foreground">improvement in learning outcomes</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Learning Analytics */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-plus-jakarta font-bold text-4xl text-royal-indigo-800 mb-6">
              Advanced Learning Analytics
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Data-driven insights to optimize learning experiences and outcomes
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            <Card className="border-0 bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-xl font-plus-jakarta text-royal-indigo-800 flex items-center gap-3">
                  <BarChart3 className="w-6 h-6" />
                  Performance Analytics
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  {[
                    "Individual student progress",
                    "Class-wide performance trends",
                    "Subject-wise analytics",
                    "Skill gap identification",
                  ].map((item, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-ashoka-blue-500 rounded-full" />
                      <span className="text-sm text-muted-foreground">{item}</span>
                    </div>
                  ))}
                </div>
                <div className="bg-ashoka-blue-50 rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-ashoka-blue-700">96%</div>
                  <div className="text-sm text-ashoka-blue-600">Students show improved performance</div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-xl font-plus-jakarta text-royal-indigo-800 flex items-center gap-3">
                  <Target className="w-6 h-6" />
                  Learning Insights
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  {[
                    "Learning path optimization",
                    "Content effectiveness analysis",
                    "Engagement pattern tracking",
                    "Intervention recommendations",
                  ].map((item, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-leaf-gold-500 rounded-full" />
                      <span className="text-sm text-muted-foreground">{item}</span>
                    </div>
                  ))}
                </div>
                <div className="bg-leaf-gold-50 rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-leaf-gold-700">35%</div>
                  <div className="text-sm text-leaf-gold-600">Increase in content engagement</div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-xl font-plus-jakarta text-royal-indigo-800 flex items-center gap-3">
                  <Users className="w-6 h-6" />
                  Parent Engagement
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  {[
                    "Real-time progress updates",
                    "Assignment notifications",
                    "Performance reports",
                    "Parent-teacher communication",
                  ].map((item, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-royal-indigo-500 rounded-full" />
                      <span className="text-sm text-muted-foreground">{item}</span>
                    </div>
                  ))}
                </div>
                <div className="bg-royal-indigo-50 rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-royal-indigo-700">90%</div>
                  <div className="text-sm text-royal-indigo-600">Parent engagement rate</div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-royal-indigo-600 to-ashoka-blue-600">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-plus-jakarta font-bold text-4xl text-white mb-6">Transform Learning with Modern LMS</h2>
          <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto">
            Create engaging learning experiences that inspire students and provide teachers with powerful tools to
            assess and track progress. Start your educational transformation today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-royal-indigo-600 hover:bg-ivory-100 px-8 py-6">
              <BookOpen className="w-5 h-5 mr-2" />
              Start Free Trial
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-royal-indigo-600 px-8 py-6 bg-transparent"
            >
              <Video className="w-5 h-5 mr-2" />
              See LMS Demo
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
