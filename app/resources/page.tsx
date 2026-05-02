import { FloatingNavbar } from "@/components/floating-navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"
import Image from "next/image"
import { 
  Shield, 
  BookOpen, 
  FileText, 
  Video, 
  ExternalLink,
  AlertTriangle,
  Lock,
  Eye,
  Mail,
  Globe,
  Smartphone,
  CreditCard,
  ArrowRight,
  Sparkles,
  CheckCircle2
} from "lucide-react"

export default function ResourcesPage() {
  const phishingTypes = [
    {
      icon: Mail,
      title: "Email Phishing",
      description: "Fraudulent emails that appear to be from legitimate organizations, often containing malicious links or attachments.",
      tips: ["Check sender email carefully", "Hover over links before clicking", "Look for spelling errors"],
      color: "bg-primary/10 text-primary",
    },
    {
      icon: Globe,
      title: "Website Spoofing",
      description: "Fake websites designed to look identical to legitimate ones, created to steal login credentials and personal information.",
      tips: ["Verify URL spelling", "Check for HTTPS", "Look for trust seals"],
      color: "bg-accent/10 text-accent",
    },
    {
      icon: Smartphone,
      title: "SMS Phishing (Smishing)",
      description: "Text messages containing malicious links, often claiming urgent action is needed regarding your account.",
      tips: ["Don't click SMS links", "Call companies directly", "Report suspicious texts"],
      color: "bg-warning/10 text-warning",
    },
    {
      icon: CreditCard,
      title: "Payment Fraud",
      description: "Fake payment requests or invoices that redirect to fraudulent payment pages to steal financial information.",
      tips: ["Verify payment requests", "Use official channels", "Enable 2FA"],
      color: "bg-destructive/10 text-destructive",
    },
  ]

  const guides = [
    {
      title: "Complete Guide to Identifying Phishing URLs",
      description: "Learn the key indicators that reveal a malicious URL, from suspicious domains to deceptive subdomains.",
      readTime: "8 min read",
      category: "Guide",
      icon: BookOpen,
    },
    {
      title: "How Our AI Detection System Works",
      description: "Understand the machine learning algorithms and techniques we use to detect phishing attempts in real-time.",
      readTime: "5 min read",
      category: "Technical",
      icon: FileText,
    },
    {
      title: "Protecting Your Business from Phishing",
      description: "Essential security practices and training strategies to safeguard your organization against phishing attacks.",
      readTime: "10 min read",
      category: "Business",
      icon: Shield,
    },
    {
      title: "What to Do If You've Been Phished",
      description: "Step-by-step recovery guide for victims of phishing attacks, including how to secure your accounts.",
      readTime: "6 min read",
      category: "Recovery",
      icon: AlertTriangle,
    },
  ]

  const quickTips = [
    {
      icon: Eye,
      tip: "Always verify the sender",
      description: "Check email addresses and contact information carefully"
    },
    {
      icon: Lock,
      tip: "Look for HTTPS",
      description: "Ensure websites use secure encrypted connections"
    },
    {
      icon: AlertTriangle,
      tip: "Be wary of urgency",
      description: "Phishers often create false sense of urgency"
    },
    {
      icon: Shield,
      tip: "Use security tools",
      description: "Employ URL checkers and security software"
    },
  ]

  const videoResources = [
    {
      title: "Understanding Phishing Attacks",
      duration: "12:34",
      thumbnail: "gradient-1",
    },
    {
      title: "How to Spot Fake Websites",
      duration: "8:21",
      thumbnail: "gradient-2",
    },
    {
      title: "Email Security Best Practices",
      duration: "15:45",
      thumbnail: "gradient-3",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <FloatingNavbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-16 lg:pt-40 lg:pb-24 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 right-20 size-80 bg-accent/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-20 size-96 bg-primary/10 rounded-full blur-3xl" />
        </div>

        <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000008_1px,transparent_1px),linear-gradient(to_bottom,#00000008_1px,transparent_1px)] bg-[size:4rem_4rem]" />
        
        {/* Background Image */}
        <div className="absolute top-0 left-0 w-1/3 h-full hidden lg:block opacity-15 pointer-events-none">
          <Image 
            src="/images/phishing-awareness.jpg" 
            alt="" 
            fill 
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-background/50 to-background" />
        </div>

        <div className="relative container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <Badge variant="secondary" className="mb-6 px-4 py-2 rounded-full border border-primary/20">
              <Sparkles className="size-3.5 mr-2 text-primary" />
              Learning Center
            </Badge>

            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
              Security Resources &{" "}
              <span className="text-primary">Education</span>
            </h1>

            <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-8">
              Learn how to identify and protect yourself from phishing attacks with our 
              comprehensive guides, tips, and educational resources.
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              <Button asChild size="lg" className="rounded-xl shadow-lg shadow-primary/25">
                <Link href="/analyze">
                  <Shield className="mr-2 size-5" />
                  Check a URL Now
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="rounded-xl">
                <a href="#guides">
                  <BookOpen className="mr-2 size-5" />
                  Browse Guides
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Tips Section */}
      <section className="py-16 bg-gradient-to-b from-secondary/50 to-transparent">
        <div className="container mx-auto px-4">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {quickTips.map((item, index) => (
              <div 
                key={index}
                className="flex items-start gap-4 p-5 rounded-2xl bg-card border border-border/50 hover:border-primary/30 transition-all"
              >
                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <item.icon className="size-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-sm mb-1">{item.tip}</h3>
                  <p className="text-xs text-muted-foreground">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Types of Phishing Section */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <Badge variant="outline" className="mb-4 rounded-full">Know Your Enemy</Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Types of Phishing Attacks
            </h2>
            <p className="text-muted-foreground text-lg">
              Understanding different phishing techniques helps you stay protected.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
            {phishingTypes.map((type, index) => (
              <Card key={index} className="group overflow-hidden hover:shadow-xl transition-all duration-300">
                <CardContent className="p-6 lg:p-8">
                  <div className="flex items-start gap-4 mb-6">
                    <div className={`flex size-14 shrink-0 items-center justify-center rounded-2xl ${type.color}`}>
                      <type.icon className="size-7" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-2">{type.title}</h3>
                      <p className="text-muted-foreground text-sm">{type.description}</p>
                    </div>
                  </div>
                  
                  <div className="space-y-2 pl-2 border-l-2 border-primary/20">
                    {type.tips.map((tip, i) => (
                      <div key={i} className="flex items-center gap-2 text-sm">
                        <CheckCircle2 className="size-4 text-success shrink-0" />
                        <span>{tip}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Guides Section */}
      <section id="guides" className="py-20 lg:py-32 bg-gradient-to-b from-secondary/30 to-transparent">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <Badge variant="outline" className="mb-4 rounded-full">In-Depth Learning</Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Educational Guides
            </h2>
            <p className="text-muted-foreground text-lg">
              Comprehensive articles to deepen your understanding of online security.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {guides.map((guide, index) => (
              <Card key={index} className="group hover:shadow-xl transition-all duration-300 cursor-pointer hover:border-primary/30">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary group-hover:scale-110 transition-transform">
                      <guide.icon className="size-6" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge variant="secondary" className="text-xs">{guide.category}</Badge>
                        <span className="text-xs text-muted-foreground">{guide.readTime}</span>
                      </div>
                      <h3 className="font-semibold mb-2 group-hover:text-primary transition-colors">{guide.title}</h3>
                      <p className="text-sm text-muted-foreground">{guide.description}</p>
                    </div>
                    <ArrowRight className="size-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all shrink-0" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Video Resources Section */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <Badge variant="outline" className="mb-4 rounded-full">Video Content</Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Watch & Learn
            </h2>
            <p className="text-muted-foreground text-lg">
              Visual guides to help you understand phishing threats better.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {videoResources.map((video, index) => (
              <Card key={index} className="group overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer">
                <div className={`aspect-video relative bg-gradient-to-br ${
                  index === 0 ? 'from-primary/30 to-primary/10' :
                  index === 1 ? 'from-accent/30 to-accent/10' :
                  'from-warning/30 to-warning/10'
                }`}>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="size-16 rounded-full bg-card/90 backdrop-blur flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                      <Video className="size-6 text-primary ml-1" />
                    </div>
                  </div>
                  <div className="absolute bottom-3 right-3">
                    <Badge className="bg-card/90 text-foreground text-xs">{video.duration}</Badge>
                  </div>
                </div>
                <CardContent className="p-4">
                  <h3 className="font-semibold group-hover:text-primary transition-colors">{video.title}</h3>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* External Resources Section */}
      <section className="py-20 lg:py-32 bg-gradient-to-b from-secondary/30 to-transparent">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <Badge variant="outline" className="mb-4 rounded-full">Trusted Sources</Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                External Resources
              </h2>
              <p className="text-muted-foreground text-lg">
                Additional resources from trusted cybersecurity organizations.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {[
                { name: "CISA - Phishing Guidance", org: "Cybersecurity & Infrastructure Security Agency" },
                { name: "Anti-Phishing Working Group", org: "Global Industry Coalition" },
                { name: "FBI Internet Crime Report", org: "Federal Bureau of Investigation" },
                { name: "NIST Cybersecurity Framework", org: "National Institute of Standards and Technology" },
              ].map((resource, index) => (
                <a
                  key={index}
                  href="#"
                  className="flex items-center justify-between p-4 rounded-xl bg-card border border-border/50 hover:border-primary/30 hover:shadow-md transition-all group"
                >
                  <div>
                    <h4 className="font-medium group-hover:text-primary transition-colors">{resource.name}</h4>
                    <p className="text-xs text-muted-foreground">{resource.org}</p>
                  </div>
                  <ExternalLink className="size-4 text-muted-foreground group-hover:text-primary transition-colors" />
                </a>
              ))}
            </div>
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
                Put Your Knowledge to Use
              </h2>
              <p className="text-muted-foreground text-lg mb-8 max-w-xl mx-auto">
                Now that you know what to look for, try our AI-powered URL analyzer to check suspicious links.
              </p>
              <Button asChild size="lg" className="rounded-xl shadow-lg shadow-primary/25">
                <Link href="/analyze">
                  Start Analyzing URLs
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
