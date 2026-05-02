import { FloatingNavbar } from "@/components/floating-navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"
import Image from "next/image"
import { 
  Shield, 
  GraduationCap, 
  Target, 
  Lightbulb,
  Code2,
  Brain,
  Database,
  Globe,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  Github,
  Linkedin,
  Mail,
  BookOpen
} from "lucide-react"

export default function AboutPage() {
  const projectGoals = [
    {
      icon: Target,
      title: "Primary Objective",
      description: "Develop an accessible, AI-powered tool that helps everyday internet users identify and avoid phishing attacks in real-time.",
    },
    {
      icon: Lightbulb,
      title: "Innovation Focus",
      description: "Apply cutting-edge machine learning techniques to create a detection system that outperforms traditional rule-based approaches.",
    },
    {
      icon: GraduationCap,
      title: "Educational Impact",
      description: "Raise awareness about online security threats and empower users with knowledge to protect themselves.",
    },
  ]

  const technologies = [
    { name: "Next.js", category: "Frontend Framework", icon: Globe },
    { name: "React", category: "UI Library", icon: Code2 },
    { name: "TypeScript", category: "Programming Language", icon: Code2 },
    { name: "TailwindCSS", category: "Styling", icon: Code2 },
    { name: "Machine Learning", category: "AI/ML", icon: Brain },
    { name: "Pattern Analysis", category: "Detection", icon: Database },
  ]

  const milestones = [
    { phase: "Phase 1", title: "Research & Planning", status: "completed", description: "Literature review and system design" },
    { phase: "Phase 2", title: "Development", status: "completed", description: "Building the core detection engine" },
    { phase: "Phase 3", title: "Testing", status: "completed", description: "Validation and performance testing" },
    { phase: "Phase 4", title: "Deployment", status: "current", description: "Live deployment and monitoring" },
  ]

  const features = [
    "AI-powered URL analysis",
    "Real-time threat detection",
    "Visual risk indicators",
    "SSL certificate verification",
    "Domain age analysis",
    "Pattern recognition",
    "Educational resources",
    "Free and accessible",
  ]

  return (
    <div className="min-h-screen bg-background">
      <FloatingNavbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-16 lg:pt-40 lg:pb-24 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 left-20 size-80 bg-primary/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-20 size-96 bg-accent/10 rounded-full blur-3xl" />
        </div>

        <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000008_1px,transparent_1px),linear-gradient(to_bottom,#00000008_1px,transparent_1px)] bg-[size:4rem_4rem]" />

        <div className="relative container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <Badge variant="secondary" className="mb-6 px-4 py-2 rounded-full border border-primary/20">
              <Sparkles className="size-3.5 mr-2 text-primary" />
              Our Story
            </Badge>

            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
              About{" "}
              <span className="text-primary">PhishGuard</span>
            </h1>

            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              A comprehensive AI-based phishing URL detection system focused on 
              enhancing online security and protecting users from cyber threats.
            </p>
          </div>
        </div>
      </section>

      {/* Project Overview Section */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Content */}
            <div>
              <Badge variant="outline" className="mb-4 rounded-full">The Project</Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Fighting Phishing with Artificial Intelligence
              </h2>
              <div className="space-y-4 text-muted-foreground">
                <p className="leading-relaxed">
                  PhishGuard AI was born from a simple observation: despite advances in cybersecurity, 
                  phishing attacks continue to be one of the most effective methods used by cybercriminals 
                  to steal sensitive information.
                </p>
                <p className="leading-relaxed">
                  Our project leverages machine learning algorithms to analyze URL patterns, domain 
                  characteristics, and other security indicators to provide real-time phishing detection 
                  that anyone can use.
                </p>
                <p className="leading-relaxed">
                  This project represents a commitment to making the internet safer for everyone, 
                  combining web development, artificial intelligence, and cybersecurity into 
                  a practical, user-friendly tool.
                </p>
              </div>
            </div>

            {/* Visual */}
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-3xl blur-2xl" />
              <Card className="relative overflow-hidden">
                {/* Image Header */}
                <div className="relative h-48 overflow-hidden">
                  <Image 
                    src="/images/team-security.jpg" 
                    alt="PhishGuard Security" 
                    fill 
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />
                </div>
                <CardContent className="p-8 pt-4">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="flex size-16 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lg">
                      <Shield className="size-8" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold">PhishGuard</h3>
                      <p className="text-sm text-muted-foreground">AI Security Platform</p>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-3">
                    {features.map((feature, index) => (
                      <div key={index} className="flex items-center gap-2 text-sm">
                        <CheckCircle2 className="size-4 text-success shrink-0" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Goals Section */}
      <section className="py-20 lg:py-32 bg-gradient-to-b from-secondary/50 to-transparent">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <Badge variant="outline" className="mb-4 rounded-full">Our Mission</Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Project Goals
            </h2>
            <p className="text-muted-foreground text-lg">
              The core objectives driving our research and development.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {projectGoals.map((goal, index) => (
              <Card key={index} className="group hover:shadow-xl transition-all duration-300 hover:border-primary/30">
                <CardContent className="p-8 text-center">
                  <div className="inline-flex size-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 text-primary mb-6 group-hover:scale-110 transition-transform">
                    <goal.icon className="size-8" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{goal.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{goal.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Technologies Section */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <Badge variant="outline" className="mb-4 rounded-full">Tech Stack</Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Technologies Used
            </h2>
            <p className="text-muted-foreground text-lg">
              Modern tools and frameworks powering PhishGuard AI.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {technologies.map((tech, index) => (
              <div
                key={index}
                className="flex flex-col items-center p-6 rounded-2xl bg-card border border-border/50 hover:border-primary/30 hover:shadow-lg transition-all text-center group"
              >
                <div className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary mb-4 group-hover:scale-110 transition-transform">
                  <tech.icon className="size-6" />
                </div>
                <h3 className="font-semibold text-sm mb-1">{tech.name}</h3>
                <p className="text-xs text-muted-foreground">{tech.category}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 lg:py-32 bg-gradient-to-b from-secondary/30 to-transparent">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <Badge variant="outline" className="mb-4 rounded-full">Progress</Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Project Timeline
            </h2>
            <p className="text-muted-foreground text-lg">
              Our journey from concept to deployment.
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            <div className="space-y-6">
              {milestones.map((milestone, index) => (
                <div 
                  key={index}
                  className={`relative flex gap-6 ${index !== milestones.length - 1 ? 'pb-6' : ''}`}
                >
                  {/* Timeline Line */}
                  {index !== milestones.length - 1 && (
                    <div className="absolute left-6 top-12 bottom-0 w-0.5 bg-border" />
                  )}
                  
                  {/* Status Indicator */}
                  <div className={`relative z-10 flex size-12 shrink-0 items-center justify-center rounded-full border-2 ${
                    milestone.status === 'completed' 
                      ? 'bg-success/10 border-success text-success' 
                      : milestone.status === 'current'
                        ? 'bg-primary/10 border-primary text-primary animate-pulse'
                        : 'bg-secondary border-border text-muted-foreground'
                  }`}>
                    {milestone.status === 'completed' ? (
                      <CheckCircle2 className="size-5" />
                    ) : (
                      <span className="text-sm font-bold">{index + 1}</span>
                    )}
                  </div>

                  {/* Content */}
                  <Card className={`flex-1 ${milestone.status === 'current' ? 'border-primary/30 shadow-lg' : ''}`}>
                    <CardContent className="p-6">
                      <div className="flex items-center gap-3 mb-2">
                        <Badge variant={milestone.status === 'current' ? 'default' : 'secondary'} className="text-xs">
                          {milestone.phase}
                        </Badge>
                        {milestone.status === 'current' && (
                          <Badge variant="outline" className="text-xs border-primary text-primary">
                            In Progress
                          </Badge>
                        )}
                      </div>
                      <h3 className="font-semibold text-lg mb-1">{milestone.title}</h3>
                      <p className="text-sm text-muted-foreground">{milestone.description}</p>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="contact" className="py-20 lg:py-32">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <Badge variant="outline" className="mb-4 rounded-full">The Team</Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Our Team
            </h2>
            <p className="text-muted-foreground text-lg">
              Passionate developers and security enthusiasts building a safer internet.
            </p>
          </div>

          <div className="max-w-md mx-auto">
            <Card className="overflow-hidden">
              <div className="h-32 relative">
                <Image 
                  src="/images/team-security.jpg" 
                  alt="Development Team" 
                  fill 
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-primary/60 to-accent/60" />
              </div>
              <CardContent className="pt-0 pb-8 px-8 -mt-12">
                <div className="flex flex-col items-center">
                  <div className="size-24 rounded-full bg-card border-4 border-card flex items-center justify-center text-3xl font-bold text-primary shadow-lg">
                    <GraduationCap className="size-10" />
                  </div>
                  <h3 className="text-xl font-bold mt-4">Development Team</h3>
                  <p className="text-muted-foreground text-sm mb-4">Security Enthusiasts</p>
                  
                  <div className="flex gap-3">
                    <a
                      href="#"
                      className="flex size-10 items-center justify-center rounded-xl bg-secondary text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-all"
                      aria-label="GitHub"
                    >
                      <Github className="size-5" />
                    </a>
                    <a
                      href="#"
                      className="flex size-10 items-center justify-center rounded-xl bg-secondary text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-all"
                      aria-label="LinkedIn"
                    >
                      <Linkedin className="size-5" />
                    </a>
                    <a
                      href="#"
                      className="flex size-10 items-center justify-center rounded-xl bg-secondary text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-all"
                      aria-label="Email"
                    >
                      <Mail className="size-5" />
                    </a>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-4">
          <div className="relative max-w-4xl mx-auto text-center">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-accent/20 to-primary/20 rounded-3xl blur-2xl" />
            <div className="relative bg-card border border-border/50 rounded-3xl p-8 lg:p-16">
              <Shield className="size-16 text-primary mx-auto mb-6" />
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Try PhishGuard Today
              </h2>
              <p className="text-muted-foreground text-lg mb-8 max-w-xl mx-auto">
                Experience our AI-powered phishing detection tool and help make the internet a safer place.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="lg" className="rounded-xl shadow-lg shadow-primary/25">
                  <Link href="/analyze">
                    <Shield className="mr-2 size-5" />
                    Analyze a URL
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="rounded-xl">
                  <Link href="/resources">
                    <BookOpen className="mr-2 size-5" />
                    Learn More
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
