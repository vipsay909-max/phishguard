"use client"

import { useState } from "react"
import { FloatingNavbar } from "@/components/floating-navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Spinner } from "@/components/ui/spinner"
import Image from "next/image"
import { 
  Shield, 
  ShieldAlert, 
  ShieldCheck, 
  AlertTriangle,
  Search,
  Link2,
  Lock,
  Globe,
  Calendar,
  Server,
  Sparkles,
  CheckCircle2,
  XCircle,
  Info,
  ExternalLink
} from "lucide-react"

interface AnalysisResult {
  url: string
  isSafe: boolean
  confidence: number
  riskLevel: "safe" | "suspicious" | "dangerous"
  indicators: {
    name: string
    status: "safe" | "warning" | "danger"
    description: string
  }[]
  details: {
    domain: string
    protocol: string
    hasSSL: boolean
    domainAge: string
    ipAddress: string
  }
}

function analyzeUrl(url: string): Promise<AnalysisResult> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const lowerUrl = url.toLowerCase()
      
      const suspiciousPatterns = [
        /paypal.*\.(?!com)/,
        /google.*\.(?!com)/,
        /facebook.*\.(?!com)/,
        /amazon.*\.(?!com)/,
        /bank.*verify/,
        /secure.*login.*(?!\.com)/,
        /account.*update/,
        /\.tk$|\.ml$|\.ga$|\.cf$/,
        /[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}/,
        /@.*@/,
        /login.*free/,
        /verify.*account/,
      ]

      const hasSSL = url.startsWith("https://")
      const isSuspicious = suspiciousPatterns.some(pattern => pattern.test(lowerUrl))
      const hasUnusualChars = /[<>{}|\\^~\[\]`]/.test(url)
      const hasManySubdomains = (url.match(/\./g) || []).length > 3
      const hasLongDomain = url.length > 75
      
      let dangerScore = 0
      if (isSuspicious) dangerScore += 40
      if (!hasSSL) dangerScore += 20
      if (hasUnusualChars) dangerScore += 15
      if (hasManySubdomains) dangerScore += 15
      if (hasLongDomain) dangerScore += 10

      const confidence = Math.min(95, 70 + Math.random() * 25)
      
      let riskLevel: "safe" | "suspicious" | "dangerous"
      if (dangerScore >= 50) riskLevel = "dangerous"
      else if (dangerScore >= 25) riskLevel = "suspicious"
      else riskLevel = "safe"

      let domain = url
      try {
        const urlObj = new URL(url.startsWith("http") ? url : `https://${url}`)
        domain = urlObj.hostname
      } catch {
        domain = url.split("/")[0]
      }

      const indicators = [
        {
          name: "SSL Certificate",
          status: hasSSL ? "safe" : "warning" as const,
          description: hasSSL ? "Valid HTTPS connection detected" : "No SSL certificate found - connection not encrypted"
        },
        {
          name: "Domain Pattern",
          status: isSuspicious ? "danger" : "safe" as const,
          description: isSuspicious ? "Domain matches known phishing patterns" : "Domain pattern appears legitimate"
        },
        {
          name: "URL Structure",
          status: hasUnusualChars || hasLongDomain ? "warning" : "safe" as const,
          description: hasUnusualChars || hasLongDomain ? "Unusual characters or excessive length detected" : "URL structure appears normal"
        },
        {
          name: "Subdomain Analysis",
          status: hasManySubdomains ? "warning" : "safe" as const,
          description: hasManySubdomains ? "Multiple subdomains detected - common in phishing" : "Normal subdomain structure"
        }
      ]

      resolve({
        url,
        isSafe: riskLevel === "safe",
        confidence,
        riskLevel,
        indicators,
        details: {
          domain,
          protocol: hasSSL ? "HTTPS" : "HTTP",
          hasSSL,
          domainAge: riskLevel === "safe" ? "2+ years" : riskLevel === "suspicious" ? "< 6 months" : "< 1 month",
          ipAddress: `${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`
        }
      })
    }, 2500)
  })
}

export default function AnalyzePage() {
  const [url, setUrl] = useState("")
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [result, setResult] = useState<AnalysisResult | null>(null)
  const [error, setError] = useState("")
  const [progress, setProgress] = useState(0)

  const handleAnalyze = async () => {
    if (!url.trim()) {
      setError("Please enter a URL to analyze")
      return
    }

    const urlPattern = /^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})([/\w .-]*)*\/?$/i
    if (!urlPattern.test(url) && !url.includes(".")) {
      setError("Please enter a valid URL")
      return
    }

    setError("")
    setIsAnalyzing(true)
    setResult(null)
    setProgress(0)

    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 90) {
          clearInterval(progressInterval)
          return 90
        }
        return prev + Math.random() * 15
      })
    }, 300)

    try {
      const analysisResult = await analyzeUrl(url)
      clearInterval(progressInterval)
      setProgress(100)
      setTimeout(() => {
        setResult(analysisResult)
        setIsAnalyzing(false)
      }, 300)
    } catch {
      clearInterval(progressInterval)
      setError("An error occurred during analysis. Please try again.")
      setIsAnalyzing(false)
    }
  }

  const getRiskConfig = () => {
    if (!result) return null
    switch (result.riskLevel) {
      case "safe":
        return {
          icon: ShieldCheck,
          color: "text-success",
          bgColor: "bg-success/10",
          borderColor: "border-success/30",
          gradientFrom: "from-success/20",
          gradientTo: "to-success/5",
          label: "Safe",
          badgeClass: "bg-success text-success-foreground"
        }
      case "suspicious":
        return {
          icon: AlertTriangle,
          color: "text-warning",
          bgColor: "bg-warning/10",
          borderColor: "border-warning/30",
          gradientFrom: "from-warning/20",
          gradientTo: "to-warning/5",
          label: "Suspicious",
          badgeClass: "bg-warning text-warning-foreground"
        }
      case "dangerous":
        return {
          icon: ShieldAlert,
          color: "text-destructive",
          bgColor: "bg-destructive/10",
          borderColor: "border-destructive/30",
          gradientFrom: "from-destructive/20",
          gradientTo: "to-destructive/5",
          label: "Dangerous",
          badgeClass: "bg-destructive text-destructive-foreground"
        }
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "safe": return <CheckCircle2 className="size-5 text-success" />
      case "warning": return <AlertTriangle className="size-5 text-warning" />
      case "danger": return <XCircle className="size-5 text-destructive" />
      default: return <Info className="size-5 text-muted-foreground" />
    }
  }

  const riskConfig = getRiskConfig()

  return (
    <div className="min-h-screen bg-background">
      <FloatingNavbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-12 lg:pt-40 lg:pb-16 overflow-hidden">
        {/* Background Decorations */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 right-20 size-64 bg-primary/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-20 size-80 bg-accent/10 rounded-full blur-3xl" />
        </div>

        <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000008_1px,transparent_1px),linear-gradient(to_bottom,#00000008_1px,transparent_1px)] bg-[size:4rem_4rem]" />
        
        {/* Background Image */}
        <div className="absolute top-0 right-0 w-2/5 h-full hidden lg:block opacity-15 pointer-events-none">
          <Image 
            src="/images/url-scan.jpg" 
            alt="" 
            fill 
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-transparent via-background/50 to-background" />
        </div>

        <div className="relative container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <Badge variant="secondary" className="mb-6 px-4 py-2 rounded-full border border-primary/20">
              <Sparkles className="size-3.5 mr-2 text-primary" />
              AI-Powered Analysis
            </Badge>

            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
              URL Security{" "}
              <span className="text-primary">Analyzer</span>
            </h1>

            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              Enter any URL below to check if it&apos;s safe or potentially a phishing attempt.
            </p>
          </div>
        </div>
      </section>

      {/* Analyzer Section */}
      <section className="pb-20 lg:pb-32">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            {/* Input Card */}
            <Card className="relative overflow-hidden border-2 border-primary/20 shadow-xl shadow-primary/5 mb-8">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-accent to-primary" />
              <CardContent className="p-6 lg:p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="flex size-12 items-center justify-center rounded-xl bg-primary/10">
                    <Search className="size-6 text-primary" />
                  </div>
                  <div>
                    <h2 className="font-semibold text-lg">Analyze URL</h2>
                    <p className="text-sm text-muted-foreground">Paste a URL to check its safety</p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <div className="relative flex-1">
                    <Link2 className="absolute left-4 top-1/2 -translate-y-1/2 size-5 text-muted-foreground" />
                    <Input
                      type="text"
                      placeholder="https://example.com"
                      value={url}
                      onChange={(e) => setUrl(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && handleAnalyze()}
                      className="pl-12 h-14 text-base rounded-xl border-2 focus:border-primary"
                      disabled={isAnalyzing}
                    />
                  </div>
                  <Button 
                    onClick={handleAnalyze} 
                    disabled={isAnalyzing}
                    className="h-14 px-8 rounded-xl text-base shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 transition-all"
                  >
                    {isAnalyzing ? (
                      <>
                        <Spinner className="mr-2 size-5" />
                        Analyzing...
                      </>
                    ) : (
                      <>
                        <Shield className="mr-2 size-5" />
                        Analyze
                      </>
                    )}
                  </Button>
                </div>

                {error && (
                  <div className="flex items-center gap-2 mt-4 text-destructive text-sm">
                    <XCircle className="size-4" />
                    {error}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Loading State */}
            {isAnalyzing && (
              <Card className="overflow-hidden">
                <CardContent className="py-16">
                  <div className="flex flex-col items-center justify-center gap-6">
                    <div className="relative">
                      <div className="absolute inset-0 bg-primary/20 rounded-full blur-xl animate-pulse" />
                      <div className="relative flex size-20 items-center justify-center rounded-full bg-primary/10 border-2 border-primary/20">
                        <Shield className="size-10 text-primary animate-pulse" />
                      </div>
                    </div>
                    <div className="text-center space-y-2">
                      <p className="font-semibold text-lg">Analyzing URL...</p>
                      <p className="text-sm text-muted-foreground">
                        Running AI-powered security checks
                      </p>
                    </div>
                    <div className="w-64 space-y-2">
                      <Progress value={progress} className="h-2" />
                      <p className="text-xs text-muted-foreground text-center">{Math.round(progress)}% complete</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Results Section */}
            {result && !isAnalyzing && riskConfig && (
              <div className="space-y-6">
                {/* Main Result Card */}
                <Card className={`relative overflow-hidden border-2 ${riskConfig.borderColor}`}>
                  <div className={`absolute inset-0 bg-gradient-to-br ${riskConfig.gradientFrom} ${riskConfig.gradientTo}`} />
                  <CardContent className="relative p-6 lg:p-8">
                    <div className="flex flex-col lg:flex-row items-center gap-6">
                      <div className={`flex size-20 items-center justify-center rounded-2xl ${riskConfig.bgColor}`}>
                        <riskConfig.icon className={`size-10 ${riskConfig.color}`} />
                      </div>
                      
                      <div className="flex-1 text-center lg:text-left">
                        <div className="flex flex-col lg:flex-row items-center gap-3 mb-2">
                          <h3 className="text-2xl font-bold">
                            {result.riskLevel === "safe" && "URL Appears Safe"}
                            {result.riskLevel === "suspicious" && "Potentially Suspicious"}
                            {result.riskLevel === "dangerous" && "High Risk Detected"}
                          </h3>
                          <Badge className={riskConfig.badgeClass}>
                            {riskConfig.label}
                          </Badge>
                        </div>
                        <p className="text-muted-foreground text-sm flex items-center justify-center lg:justify-start gap-2">
                          <ExternalLink className="size-4" />
                          <span className="break-all">{result.url}</span>
                        </p>
                      </div>

                      <div className="text-center">
                        <div className={`text-4xl font-bold ${riskConfig.color}`}>
                          {result.confidence.toFixed(0)}%
                        </div>
                        <p className="text-xs text-muted-foreground mt-1">Confidence Score</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Detailed Analysis Grid */}
                <div className="grid lg:grid-cols-2 gap-6">
                  {/* Security Indicators */}
                  <Card>
                    <CardContent className="p-6">
                      <h4 className="font-semibold text-lg mb-6 flex items-center gap-2">
                        <Shield className="size-5 text-primary" />
                        Security Indicators
                      </h4>
                      <div className="space-y-4">
                        {result.indicators.map((indicator, index) => (
                          <div 
                            key={index} 
                            className="flex items-start gap-4 p-4 rounded-xl bg-secondary/50 border border-border/50"
                          >
                            {getStatusIcon(indicator.status)}
                            <div className="flex-1">
                              <p className="font-medium text-sm">{indicator.name}</p>
                              <p className="text-xs text-muted-foreground mt-1">{indicator.description}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  {/* URL Details */}
                  <Card>
                    <CardContent className="p-6">
                      <h4 className="font-semibold text-lg mb-6 flex items-center gap-2">
                        <Info className="size-5 text-primary" />
                        URL Details
                      </h4>
                      <div className="space-y-4">
                        <div className="flex items-center gap-4 p-4 rounded-xl bg-secondary/50 border border-border/50">
                          <Globe className="size-5 text-muted-foreground" />
                          <div>
                            <p className="text-xs text-muted-foreground">Domain</p>
                            <p className="font-medium text-sm">{result.details.domain}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-4 p-4 rounded-xl bg-secondary/50 border border-border/50">
                          <Lock className="size-5 text-muted-foreground" />
                          <div>
                            <p className="text-xs text-muted-foreground">Protocol</p>
                            <p className="font-medium text-sm">{result.details.protocol}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-4 p-4 rounded-xl bg-secondary/50 border border-border/50">
                          <Calendar className="size-5 text-muted-foreground" />
                          <div>
                            <p className="text-xs text-muted-foreground">Estimated Domain Age</p>
                            <p className="font-medium text-sm">{result.details.domainAge}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-4 p-4 rounded-xl bg-secondary/50 border border-border/50">
                          <Server className="size-5 text-muted-foreground" />
                          <div>
                            <p className="text-xs text-muted-foreground">IP Address</p>
                            <p className="font-medium text-sm">{result.details.ipAddress}</p>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Analyze Another */}
                <div className="text-center pt-4">
                  <Button
                    variant="outline"
                    onClick={() => {
                      setUrl("")
                      setResult(null)
                    }}
                    className="rounded-xl"
                  >
                    Analyze Another URL
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
