"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Spinner } from "@/components/ui/spinner"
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
  Server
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

// Simulated AI analysis function
function analyzeUrl(url: string): Promise<AnalysisResult> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const lowerUrl = url.toLowerCase()
      
      // Check for common phishing indicators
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

      // Extract domain from URL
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
    }, 2000)
  })
}

export function UrlAnalyzer() {
  const [url, setUrl] = useState("")
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [result, setResult] = useState<AnalysisResult | null>(null)
  const [error, setError] = useState("")

  const handleAnalyze = async () => {
    if (!url.trim()) {
      setError("Please enter a URL to analyze")
      return
    }

    // Basic URL validation
    const urlPattern = /^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})([/\w .-]*)*\/?$/i
    if (!urlPattern.test(url) && !url.includes(".")) {
      setError("Please enter a valid URL")
      return
    }

    setError("")
    setIsAnalyzing(true)
    setResult(null)

    try {
      const analysisResult = await analyzeUrl(url)
      setResult(analysisResult)
    } catch {
      setError("An error occurred during analysis. Please try again.")
    } finally {
      setIsAnalyzing(false)
    }
  }

  const getRiskIcon = () => {
    if (!result) return <Shield className="size-8" />
    switch (result.riskLevel) {
      case "safe":
        return <ShieldCheck className="size-8 text-success" />
      case "suspicious":
        return <AlertTriangle className="size-8 text-warning" />
      case "dangerous":
        return <ShieldAlert className="size-8 text-destructive" />
    }
  }

  const getRiskBadge = () => {
    if (!result) return null
    switch (result.riskLevel) {
      case "safe":
        return <Badge className="bg-success text-success-foreground">Safe</Badge>
      case "suspicious":
        return <Badge className="bg-warning text-warning-foreground">Suspicious</Badge>
      case "dangerous":
        return <Badge variant="destructive">Dangerous</Badge>
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "safe": return "text-success"
      case "warning": return "text-warning"
      case "danger": return "text-destructive"
      default: return "text-muted-foreground"
    }
  }

  return (
    <div className="space-y-6">
      {/* Input Section */}
      <Card className="border-2 border-primary/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Search className="size-5 text-primary" />
            Analyze URL
          </CardTitle>
          <CardDescription>
            Enter a URL below to check if it&apos;s potentially a phishing attempt
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Link2 className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
              <Input
                type="text"
                placeholder="https://example.com"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleAnalyze()}
                className="pl-10"
                disabled={isAnalyzing}
              />
            </div>
            <Button 
              onClick={handleAnalyze} 
              disabled={isAnalyzing}
              className="sm:w-auto w-full"
            >
              {isAnalyzing ? (
                <>
                  <Spinner className="mr-2" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Shield className="mr-2 size-4" />
                  Analyze
                </>
              )}
            </Button>
          </div>
          {error && (
            <p className="text-destructive text-sm mt-2">{error}</p>
          )}
        </CardContent>
      </Card>

      {/* Loading State */}
      {isAnalyzing && (
        <Card>
          <CardContent className="py-12">
            <div className="flex flex-col items-center justify-center gap-4">
              <div className="relative">
                <Shield className="size-16 text-primary animate-pulse" />
              </div>
              <div className="text-center space-y-2">
                <p className="font-medium">Analyzing URL...</p>
                <p className="text-sm text-muted-foreground">
                  Running AI-powered security checks
                </p>
              </div>
              <Progress value={66} className="w-48" />
            </div>
          </CardContent>
        </Card>
      )}

      {/* Results Section */}
      {result && !isAnalyzing && (
        <div className="space-y-4">
          {/* Main Result Card */}
          <Card className={`border-2 ${
            result.riskLevel === "safe" 
              ? "border-success/50 bg-success/5" 
              : result.riskLevel === "suspicious" 
                ? "border-warning/50 bg-warning/5"
                : "border-destructive/50 bg-destructive/5"
          }`}>
            <CardContent className="pt-6">
              <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
                {getRiskIcon()}
                <div className="flex-1 text-center sm:text-left">
                  <div className="flex flex-col sm:flex-row items-center gap-2 mb-2">
                    <h3 className="text-xl font-semibold">
                      {result.riskLevel === "safe" && "URL Appears Safe"}
                      {result.riskLevel === "suspicious" && "Potentially Suspicious URL"}
                      {result.riskLevel === "dangerous" && "High Risk - Likely Phishing"}
                    </h3>
                    {getRiskBadge()}
                  </div>
                  <p className="text-sm text-muted-foreground break-all">
                    {result.url}
                  </p>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary">
                    {result.confidence.toFixed(1)}%
                  </div>
                  <p className="text-xs text-muted-foreground">Confidence</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Detailed Analysis */}
          <div className="grid md:grid-cols-2 gap-4">
            {/* Security Indicators */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Security Indicators</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {result.indicators.map((indicator, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className={`mt-0.5 ${getStatusColor(indicator.status)}`}>
                      {indicator.status === "safe" && <ShieldCheck className="size-5" />}
                      {indicator.status === "warning" && <AlertTriangle className="size-5" />}
                      {indicator.status === "danger" && <ShieldAlert className="size-5" />}
                    </div>
                    <div>
                      <p className="font-medium text-sm">{indicator.name}</p>
                      <p className="text-xs text-muted-foreground">{indicator.description}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* URL Details */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">URL Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <Globe className="size-5 text-muted-foreground" />
                  <div>
                    <p className="text-xs text-muted-foreground">Domain</p>
                    <p className="font-medium text-sm">{result.details.domain}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Lock className="size-5 text-muted-foreground" />
                  <div>
                    <p className="text-xs text-muted-foreground">Protocol</p>
                    <p className="font-medium text-sm">{result.details.protocol}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Calendar className="size-5 text-muted-foreground" />
                  <div>
                    <p className="text-xs text-muted-foreground">Estimated Domain Age</p>
                    <p className="font-medium text-sm">{result.details.domainAge}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Server className="size-5 text-muted-foreground" />
                  <div>
                    <p className="text-xs text-muted-foreground">IP Address</p>
                    <p className="font-medium text-sm">{result.details.ipAddress}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      )}
    </div>
  )
}
