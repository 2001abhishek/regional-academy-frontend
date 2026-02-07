import Image from "next/image"
import { Metadata } from "next"
import {
  ArrowRight,
  Globe,
  MapPin,
  GraduationCap,
  TrendingUp,
  DollarSign,
  BookOpen,
  Briefcase,
  BarChart3,
  Building2,
  Users,
    Cog  ,
  LineChart
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export const metadata: Metadata = {
  title: "Management | Regional Academy",
  description:
    "Explore Management studies, career opportunities, top specializations, and best MBA colleges in India and abroad.",
}

const specializations = [
  {
    title: "MBA in Finance",
    description:
      "Master financial planning, investment analysis, corporate finance, and wealth management.",
    icon: LineChart,
    isSvg: false,
  },
  {
    title: "MBA in Marketing",
    description:
      "Learn branding, digital marketing, consumer behavior, and strategic communication.",
    icon: TrendingUp,
    isSvg: false,
  },
  {
    title: "MBA in Human Resource Management",
    description:
      "Manage talent, leadership development, organizational culture, and people analytics.",
    icon: Users,
    isSvg: false,
  },
  {
    title: "MBA in Operations",
    description:
      "Optimize supply chains, logistics, production systems, and process efficiency.",
    icon: Cog,
    isSvg: false,
  },
  {
    title: "MBA in International Business",
    description:
      "Understand global markets, international trade, and cross-border management.",
    icon: Globe,
    isSvg: false,
  },
  {
    title: "MBA in Business Analytics",
    description:
      "Use data, statistics, and AI-driven insights to make strategic business decisions.",
    icon: BarChart3,
    isSvg: false,
  },
  {
    title: "MBA in Entrepreneurship",
    description:
      "Build startups, manage innovation, and scale new business ventures.",
    icon: Briefcase,
    isSvg: false,
  },
  {
    title: "MBA in Banking & Insurance",
    description:
      "Specialize in banking operations, risk management, and financial services.",
    icon: Building2,
    isSvg: false,
  },
]

const topCollegesIndia = [
  "IIM Ahmedabad",
  "IIM Bangalore",
  "IIM Calcutta",
  "XLRI Jamshedpur",
  "SPJIMR Mumbai",
  "IIM Lucknow",
  "IIM Indore",
  "NMIMS Mumbai",
  "MDI Gurgaon",
  "Symbiosis Pune",
]

const topCollegesWorld = [
  "Harvard Business School, USA",
  "Stanford Graduate School of Business, USA",
  "Wharton School – University of Pennsylvania, USA",
  "London Business School, UK",
  "INSEAD, France/Singapore",
  "MIT Sloan School of Management, USA",
  "University of Chicago Booth School of Business, USA",
  "HEC Paris, France",
]

export default function ManagementPage() {
  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 overflow-hidden bg-primary/5">
        <div className="absolute inset-0 bg-grid-black/[0.02] -z-10" />
        <div className="container px-4 md:px-6 mx-auto">
          <div className="flex flex-col items-center text-center max-w-3xl mx-auto space-y-6">
            <Badge
              variant="outline"
              className="px-4 py-1.5 text-sm border-primary/20 bg-primary/10 text-primary rounded-full"
            >
              Leadership & Strategy
            </Badge>

            <h1 className="text-4xl md:text-6xl font-heading font-bold tracking-tight text-foreground">
              Shaping <span className="text-primary">Business Leaders</span> of Tomorrow
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              Management is about leadership, strategy, and decision-making.
              From boardrooms to startups, managers drive growth and innovation.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button size="lg" className="rounded-full px-8">
                Explore Courses <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button size="lg" variant="outline" className="rounded-full px-8">
                Get Counseling
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* About Management */}
      <section className="py-16 md:py-24">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-heading font-bold">
                What is Management?
              </h2>
              <div className="space-y-4 text-muted-foreground text-lg leading-relaxed">
                <p>
                  Management is the art and science of planning, organizing,
                  leading, and controlling resources to achieve organizational
                  goals efficiently.
                </p>
                <p>
                  In today’s dynamic world, management goes beyond traditional
                  business functions and includes innovation, analytics,
                  entrepreneurship, and global strategy.
                </p>
              </div>

              <div className="flex gap-4 pt-2">
                <div className="flex items-center gap-2 text-sm font-medium">
                  <div className="h-2 w-2 rounded-full bg-primary" />
                  Leadership
                </div>
                <div className="flex items-center gap-2 text-sm font-medium">
                  <div className="h-2 w-2 rounded-full bg-primary" />
                  Strategy
                </div>
                <div className="flex items-center gap-2 text-sm font-medium">
                  <div className="h-2 w-2 rounded-full bg-primary" />
                  Growth
                </div>
              </div>
            </div>

            <div className="relative h-[400px] w-full rounded-2xl overflow-hidden bg-muted shadow-2xl skew-y-1">
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-600 to-teal-900 flex items-center justify-center p-8">
                <Briefcase className="text-white/20 w-64 h-64" />
                <div className="absolute inset-0 bg-black/10 backdrop-blur-[1px]" />
                <div className="relative z-10 text-white text-center">
                  <p className="text-5xl font-bold">5M+</p>
                  <p className="text-xl opacity-80">Management Professionals Globally</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Scope & Opportunities */}
      <section className="py-16 bg-muted/30">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
              Global Scope & Opportunities
            </h2>
            <p className="text-muted-foreground">
              Management professionals are needed across industries, countries,
              and business sizes.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* India */}
            <Card className="border-primary/10 shadow-lg hover:shadow-xl transition-all">
              <CardHeader>
                <MapPin className="w-10 h-10 text-orange-600 mb-4" />
                <CardTitle className="text-2xl font-bold">
                  Opportunities in India
                </CardTitle>
                <CardDescription>
                  Corporate, Startup & Consulting Growth
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3 text-muted-foreground">
                <p>High demand for MBAs in IT, Banking, Consulting, FMCG.</p>
                <p>Strong startup ecosystem & leadership roles.</p>
                <p>Top salaries ₹10–35 LPA from Tier-1 institutes.</p>
              </CardContent>
            </Card>

            {/* World */}
            <Card className="border-blue-500/10 shadow-lg hover:shadow-xl transition-all">
              <CardHeader>
                <Globe className="w-10 h-10 text-blue-600 mb-4" />
                <CardTitle className="text-2xl font-bold">
                  Opportunities Worldwide
                </CardTitle>
                <CardDescription>
                  Strategy, Consulting & Global Leadership
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3 text-muted-foreground">
                <p>Strong demand in USA, UK, Europe & Middle East.</p>
                <p>Roles in consulting, finance, analytics, leadership.</p>
                <p>Global salaries often exceed $120,000/year.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Specializations */}
      <section className="py-20 md:py-32">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {specializations.map((spec, index) => (
              <Card
                key={index}
                className="group flex flex-col sm:flex-row overflow-hidden hover:shadow-lg transition-all"
              >
                <div className="w-full sm:w-2/5 bg-muted/30 flex items-center justify-center p-6">
                  {/* @ts-ignore */}
                  <spec.icon className="w-24 h-24 text-primary/80" />
                </div>
                <div className="px-6 py-8 sm:w-3/5">
                  <h3 className="text-2xl font-bold mb-3">{spec.title}</h3>
                  <p className="text-muted-foreground">{spec.description}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>
      {/* Top Colleges */}
<section className="py-20 bg-primary text-primary-foreground relative overflow-hidden">
  <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-10 mix-blend-overlay" />

  <div className="container px-4 md:px-6 mx-auto relative z-10">
    <div className="text-center mb-16">
      <h2 className="text-3xl md:text-5xl font-heading font-bold mb-6">
        World-Class Education
      </h2>
      <p className="text-primary-foreground/80 max-w-2xl mx-auto text-lg">
        Learn business, leadership, and strategy at the world’s most prestigious management institutions.
      </p>
    </div>

    <div className="grid md:grid-cols-2 gap-12 lg:gap-24">
      
      {/* India */}
      <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20">
        <div className="flex items-center gap-3 mb-8">
          <div className="p-3 bg-white/20 rounded-lg">
            <span className="text-2xl">🇮🇳</span>
          </div>
          <h3 className="text-2xl font-bold">Top Management Colleges in India</h3>
        </div>

        <ul className="grid gap-3">
          {[
            "IIM Ahmedabad",
            "IIM Bangalore",
            "IIM Calcutta",
            "XLRI Jamshedpur",
            "SPJIMR Mumbai",
            "IIM Lucknow",
            "IIM Indore",
            "NMIMS Mumbai",
            "MDI Gurgaon",
            "Symbiosis Pune",
          ].map((college, idx) => (
            <li key={idx} className="flex items-center gap-3 text-lg font-medium">
              <div className="h-1.5 w-1.5 rounded-full bg-white/80" />
              {college}
            </li>
          ))}
        </ul>
      </div>

      {/* World */}
      <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20">
        <div className="flex items-center gap-3 mb-8">
          <div className="p-3 bg-white/20 rounded-lg">
            <span className="text-2xl">🌍</span>
          </div>
          <h3 className="text-2xl font-bold">Top Management Colleges Worldwide</h3>
        </div>

        <ul className="grid gap-3">
          {[
            "Harvard Business School, USA",
            "Stanford Graduate School of Business, USA",
            "Wharton School – University of Pennsylvania, USA",
            "London Business School, UK",
            "INSEAD, France / Singapore",
            "MIT Sloan School of Management, USA",
            "Chicago Booth School of Business, USA",
            "HEC Paris, France",
          ].map((college, idx) => (
            <li key={idx} className="flex items-center gap-3 text-lg font-medium">
              <div className="h-1.5 w-1.5 rounded-full bg-white/80" />
              {college}
            </li>
          ))}
        </ul>
      </div>

    </div>
  </div>
</section>


      {/* CTA */}
      <section className="py-24">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="bg-[var(--dark-blue)] rounded-3xl p-12 text-center text-white">
            <h2 className="text-4xl font-bold mb-4">
              Ready to Lead the Business World?
            </h2>
            <p className="text-white/80 mb-8">
              Get expert guidance for MBA admissions, colleges, and career paths.
            </p>
            <Button
              size="lg"
              className="bg-white text-[var(--dark-blue)] rounded-full px-10 py-6 text-lg"
            >
              Book Free Counseling
            </Button>
          </div>
        </div>
      </section>
    </main>
  )
}
