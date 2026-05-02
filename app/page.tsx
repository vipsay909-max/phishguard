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
  ArrowRight,
  Sparkles,
  CheckCircle2,
  Globe,
  AlertTriangle,
  TrendingUp
} from "lucide-react"

export default function HomePage() {
  const stats = [
    { value: "99.2%", label: "Detection Accuracy", icon: TrendingUp },
    { value: "50ms", label: "Avg Response Time", icon: Zap },
    { value: "10M+", label: "URLs Analyzed", icon: Globe },
    { value: "24/7", label: "Real-time Protection", icon: Shield },
  ]

  const features = [
    {
      icon: ShieldCheck,
      title: "AI-Powered Detection",
      description: "Advanced machine learning models trained on millions of phishing URLs for accurate threat detection.",
      color: "from-primary/20 to-primary/5",
    },
    {
      icon: Zap,
      title: "Real-time Analysis",
      description: "Get instant results with our lightning-fast analysis engine that processes URLs in milliseconds.",
      color: "from-accent/20 to-accent/5",
    },
    {
      icon: Eye,
      title: "Visual Threat Indicators",
      description: "Clear visual feedback with color-coded risk levels and detailed security reports.",
      color: "from-warning/20 to-warning/5",
    },
    {
      icon: Lock,
      title: "SSL Verification",
      description: "Automatic SSL certificate validation to ensure secure connections.",
      color: "from-success/20 to-success/5",
    },
    {
      icon: BarChart3,
      title: "Detailed Reports",
      description: "Comprehensive analysis reports with domain info, risk scores, and security recommendations.",
      color: "from-primary/20 to-primary/5",
    },
    {
      icon: AlertTriangle,
      title: "Pattern Recognition",
      description: "Identifies suspicious patterns commonly used in phishing attacks.",
      color: "from-destructive/20 to-destructive/5",
    },
  ]

  const steps = [
    { step: "01", title: "Enter URL", description: "Paste any suspicious URL into our analyzer" },
    { step: "02", title: "AI Analysis", description: "Our AI examines multiple security factors" },
    { step: "03", title: "Get Results", description: "Receive detailed safety assessment instantly" },
    { step: "04", title: "Stay Protected", description: "Make informed decisions about link safety" },
  ]

  return (
    <div className="min-h-screen bg-background">
      <FloatingNavbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden">
        {/* Background Decorations */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 left-10 size-72 bg-primary/10 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 size-96 bg-accent/10 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-[600px] bg-gradient-to-r from-primary/5 to-accent/5 rounded-full blur-3xl" />
        </div>

        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000008_1px,transparent_1px),linear-gradient(to_bottom,#00000008_1px,transparent_1px)] bg-[size:4rem_4rem]" />
        
        {/* Hero Background Image */}
        <div className="absolute top-0 right-0 w-1/2 h-full hidden lg:block opacity-20 pointer-events-none">
          <Image 
            src="/images/hero-security.jpg" 
            alt="" 
            fill 
            className="object-cover object-center"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-l from-transparent via-background/50 to-background" />
        </div>

        <div className="relative container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge variant="secondary" className="mb-6 px-4 py-2 rounded-full border border-primary/20">
              <Sparkles className="size-3.5 mr-2 text-primary" />
              AI-Powered Security
            </Badge>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-balance mb-6">
              Protect Yourself from{" "}
              <span className="relative">
                <span className="text-primary">Phishing Attacks</span>
                <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 300 12" fill="none">
                  <path d="M2 10C50 4 150 2 298 10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" className="text-primary/30" />
                </svg>
              </span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 text-pretty leading-relaxed">
              Our AI-powered tool analyzes URLs in real-time to detect phishing attempts, 
              helping you navigate the internet safely and confidently.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
              <Button asChild size="lg" className="rounded-xl text-base h-12 px-8 shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 transition-all">
                <Link href="/analyze">
                  <Shield className="mr-2 size-5" />
                  Analyze URL Now
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="rounded-xl text-base h-12 px-8">
                <Link href="/features">
                  Learn More
                  <ArrowRight className="ml-2 size-5" />
                </Link>
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="relative group p-6 rounded-2xl bg-card/80 backdrop-blur border border-border/50 hover:border-primary/30 transition-all hover:shadow-lg"
                >
                  <stat.icon className="size-5 text-primary mb-3" />
                  <div className="text-2xl lg:text-3xl font-bold text-foreground mb-1">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 lg:py-32 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-secondary/50 to-transparent" />
        <div className="relative container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <Badge variant="outline" className="mb-4 rounded-full">Features</Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">
              Powerful Security Features
            </h2>
            <p className="text-muted-foreground text-lg">
              Comprehensive protection against phishing threats with cutting-edge AI technology.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <Card
                key={index}
                className="group relative overflow-hidden border-border/50 hover:border-primary/30 transition-all duration-300 hover:shadow-xl"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-100 transition-opacity`} />
                <CardContent className="relative p-6">
                  <div className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary mb-4 group-hover:scale-110 transition-transform">
                    <feature.icon className="size-6" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <Badge variant="outline" className="mb-4 rounded-full">How It Works</Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">
              Simple & Effective Process
            </h2>
            <p className="text-muted-foreground text-lg">
              Get protected in four easy steps with our intuitive URL analysis tool.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((item, index) => (
              <div key={index} className="relative group">
                {/* Connector Line */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-12 left-1/2 w-full h-0.5 bg-gradient-to-r from-primary/30 to-primary/10" />
                )}
                
                <div className="relative text-center">
                  <div className="inline-flex items-center justify-center size-24 rounded-3xl bg-gradient-to-br from-primary/20 to-primary/5 border border-primary/20 mb-6 group-hover:scale-110 transition-transform">
                    <span className="text-3xl font-bold text-primary">{item.step}</span>
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                  <p className="text-muted-foreground text-sm">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-4">
          <div className="relative max-w-4xl mx-auto">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-accent/20 to-primary/20 rounded-3xl blur-2xl" />
            <div className="relative bg-card border border-border/50 rounded-3xl p-8 lg:p-16 text-center overflow-hidden">
              {/* Decorative Elements */}
              <div className="absolute top-0 left-0 size-32 bg-primary/10 rounded-full blur-2xl" />
              <div className="absolute bottom-0 right-0 size-32 bg-accent/10 rounded-full blur-2xl" />
              
              <div className="relative">
                <div className="flex justify-center mb-6">
                  <div className="flex size-16 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lg shadow-primary/30">
                    <ShieldCheck className="size-8" />
                  </div>
                </div>
                
                <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">
                  Ready to Stay Protected?
                </h2>
                <p className="text-muted-foreground text-lg mb-8 max-w-xl mx-auto">
                  Start analyzing URLs now and protect yourself from phishing attacks with our free AI-powered tool.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button asChild size="lg" className="rounded-xl h-12 px-8 shadow-lg shadow-primary/25">
                    <Link href="/analyze">
                      <Shield className="mr-2 size-5" />
                      Start Analyzing
                    </Link>
                  </Button>
                  <Button asChild variant="outline" size="lg" className="rounded-xl h-12 px-8">
                    <Link href="/resources">
                      View Resources
                    </Link>
                  </Button>
                </div>

                <div className="flex flex-wrap justify-center gap-6 mt-8 pt-8 border-t border-border/50">
                  {["Free to use", "No signup required", "Instant results"].map((item) => (
                    <div key={item} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <CheckCircle2 className="size-4 text-success" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
