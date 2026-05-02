import { FloatingNavbar } from "@/components/floating-navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"
import Image from "next/image"
import { 
  Shield, 
  ShieldCheck, 
  Zap, 
  Eye, 
  Lock, 
  BarChart3, 
  Brain,
  Fingerprint,
  Globe,
  AlertTriangle,
  Database,
  Layers,
  ArrowRight,
  CheckCircle2,
  Sparkles
} from "lucide-react"

export default function FeaturesPage() {
  const mainFeatures = [
    {
      icon: Brain,
      title: "AI-Powered Detection Engine",
      description: "Our advanced machine learning model is trained on millions of known phishing URLs and legitimate websites. It continuously learns from new threats to provide cutting-edge protection.",
      highlights: ["Deep Learning Neural Networks", "Pattern Recognition", "Behavioral Analysis", "Continuous Learning"],
      color: "from-primary to-primary/70",
    },
    {
      icon: Zap,
      title: "Real-Time Analysis",
      description: "Get instant results in milliseconds. Our optimized infrastructure ensures you never have to wait to know if a URL is safe or dangerous.",
      highlights: ["< 50ms Response Time", "No Queue Delays", "Instant Feedback", "Live Updates"],
      color: "from-accent to-accent/70",
    },
    {
      icon: Eye,
      title: "Visual Threat Dashboard",
      description: "Clear, intuitive visual indicators help you understand threats at a glance. Color-coded risk levels and detailed breakdowns make security accessible to everyone.",
      highlights: ["Color-Coded Indicators", "Risk Score Visualization", "Detailed Breakdowns", "Export Reports"],
      color: "from-warning to-warning/70",
    },
  ]

  const technicalFeatures = [
    {
      icon: Lock,
      title: "SSL/TLS Verification",
      description: "Validates SSL certificates and encryption protocols to ensure secure connections.",
    },
    {
      icon: Fingerprint,
      title: "Domain Fingerprinting",
      description: "Analyzes domain registration data, age, and ownership patterns.",
    },
    {
      icon: Globe,
      title: "IP Geolocation",
      description: "Tracks server locations and identifies suspicious hosting patterns.",
    },
    {
      icon: AlertTriangle,
      title: "Threat Intelligence",
      description: "Cross-references against known malicious URL databases.",
    },
    {
      icon: Database,
      title: "Historical Analysis",
      description: "Checks domain history and past security incidents.",
    },
    {
      icon: Layers,
      title: "URL Structure Analysis",
      description: "Examines URL patterns commonly used in phishing attacks.",
    },
  ]

  const comparisonItems = [
    { feature: "AI-Powered Detection", us: true, others: false },
    { feature: "Real-Time Analysis", us: true, others: true },
    { feature: "Visual Risk Dashboard", us: true, others: false },
    { feature: "Free to Use", us: true, others: false },
    { feature: "No Registration Required", us: true, others: false },
    { feature: "Detailed Security Reports", us: true, others: true },
    { feature: "SSL Verification", us: true, others: true },
    { feature: "Domain Age Analysis", us: true, others: false },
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
              Powerful Features
            </Badge>

            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
              Enterprise-Grade Security,{" "}
              <span className="text-primary">Free for Everyone</span>
            </h1>

            <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-8">
              Discover the powerful features that make PhishGuard the most advanced 
              phishing detection tool available today.
            </p>

            <Button asChild size="lg" className="rounded-xl shadow-lg shadow-primary/25">
              <Link href="/analyze">
                <Shield className="mr-2 size-5" />
                Try It Now
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Main Features Section */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-4">
          <div className="space-y-12 lg:space-y-20">
            {mainFeatures.map((feature, index) => (
              <div 
                key={index}
                className={`flex flex-col ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-8 lg:gap-16 items-center`}
              >
                {/* Icon Side */}
                <div className="flex-1 relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 rounded-3xl blur-2xl" />
                  <div className="relative aspect-square max-w-md mx-auto bg-card border border-border/50 rounded-3xl overflow-hidden">
                    <Image 
                      src={index === 0 ? "/images/ai-brain.jpg" : index === 1 ? "/images/url-scan.jpg" : "/images/hero-security.jpg"}
                      alt={feature.title}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
                    <div className="absolute bottom-6 left-6 right-6">
                      <div className={`inline-flex size-16 rounded-2xl bg-gradient-to-br ${feature.color} items-center justify-center shadow-xl`}>
                        <feature.icon className="size-8 text-white" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Content Side */}
                <div className="flex-1 space-y-6">
                  <h2 className="text-3xl lg:text-4xl font-bold">{feature.title}</h2>
                  <p className="text-muted-foreground text-lg leading-relaxed">
                    {feature.description}
                  </p>
                  <div className="grid grid-cols-2 gap-3">
                    {feature.highlights.map((highlight, i) => (
                      <div key={i} className="flex items-center gap-2 text-sm">
                        <CheckCircle2 className="size-4 text-success shrink-0" />
                        <span>{highlight}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technical Features Grid */}
      <section className="py-20 lg:py-32 bg-gradient-to-b from-secondary/50 to-transparent">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <Badge variant="outline" className="mb-4 rounded-full">Technical Capabilities</Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Under the Hood
            </h2>
            <p className="text-muted-foreground text-lg">
              Advanced technical features working together to keep you safe.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {technicalFeatures.map((feature, index) => (
              <Card key={index} className="group hover:shadow-xl transition-all duration-300 hover:border-primary/30">
                <CardContent className="p-6">
                  <div className="flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/10 to-primary/5 text-primary mb-4 group-hover:scale-110 transition-transform">
                    <feature.icon className="size-7" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Section */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <Badge variant="outline" className="mb-4 rounded-full">Comparison</Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Why Choose PhishGuard AI?
            </h2>
            <p className="text-muted-foreground text-lg">
              See how we compare to other URL security tools.
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            <Card className="overflow-hidden border-2 border-primary/20">
              <div className="grid grid-cols-3 bg-secondary/50 p-4 font-semibold text-sm">
                <div>Feature</div>
                <div className="text-center text-primary">PhishGuard</div>
                <div className="text-center text-muted-foreground">Others</div>
              </div>
              <div className="divide-y divide-border">
                {comparisonItems.map((item, index) => (
                  <div key={index} className="grid grid-cols-3 p-4 items-center text-sm">
                    <div className="font-medium">{item.feature}</div>
                    <div className="flex justify-center">
                      {item.us ? (
                        <CheckCircle2 className="size-5 text-success" />
                      ) : (
                        <div className="size-5 rounded-full border-2 border-muted" />
                      )}
                    </div>
                    <div className="flex justify-center">
                      {item.others ? (
                        <CheckCircle2 className="size-5 text-muted-foreground" />
                      ) : (
                        <div className="size-5 rounded-full border-2 border-muted" />
                      )}
                    </div>
                  </div>
                ))}
              </div>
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
              <ShieldCheck className="size-16 text-primary mx-auto mb-6" />
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Experience the Difference
              </h2>
              <p className="text-muted-foreground text-lg mb-8 max-w-xl mx-auto">
                Try our AI-powered URL analyzer and see why thousands trust PhishGuard for their online safety.
              </p>
              <Button asChild size="lg" className="rounded-xl shadow-lg shadow-primary/25">
                <Link href="/analyze">
                  Start Analyzing
                  <ArrowRight className="ml-2 size-5" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
