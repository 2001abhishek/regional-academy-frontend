import Image from "next/image"
import { Metadata } from "next"
import {
  ArrowRight,
  Globe,
  MapPin,
  GraduationCap,
  Briefcase,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export const metadata: Metadata = {
  title: "Management | Regional Academy",
  description:
    "Explore Management studies, career opportunities, top specializations, and best MBA colleges in India and abroad.",
}

/* =========================
   DATA
========================= */

type Specialization = {
  title: string
  description: string
  image: string
}

const specializations: Specialization[] = [
  {
    title: "MBA in Finance",
    description:
      "Master financial planning, investment analysis, corporate finance, and wealth management.",
    image: "/courses/management/finance.svg",
  },
  {
    title: "MBA in Marketing",
    description:
      "Learn branding, digital marketing, consumer behavior, and strategic communication.",
    image: "/courses/management/marketing.svg",
  },
  {
    title: "MBA in Human Resource Management",
    description:
      "Manage talent, leadership development, organizational culture, and people analytics.",
    image: "/courses/management/hr.svg",
  },
  {
    title: "MBA in Operations",
    description:
      "Optimize supply chains, logistics, production systems, and process efficiency.",
    image: "/courses/management/operations.svg",
  },
  {
    title: "MBA in International Business",
    description:
      "Understand global markets, international trade, and cross-border management.",
    image: "/courses/management/international.svg",
  },
  {
    title: "MBA in Business Analytics",
    description:
      "Use data, statistics, and AI-driven insights to make strategic business decisions.",
    image: "/courses/management/analytics.svg",
  },
  {
    title: "MBA in Entrepreneurship",
    description:
      "Build startups, manage innovation, and scale new business ventures.",
    image: "/courses/management/entrepreneurship.svg",
  },
  {
    title: "MBA in Banking & Insurance",
    description:
      "Specialize in banking operations, risk management, and financial services.",
    image: "/courses/management/banking.svg",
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
  "INSEAD, France / Singapore",
  "MIT Sloan School of Management, USA",
  "Chicago Booth School of Business, USA",
  "HEC Paris, France",
]

/* =========================
   PAGE
========================= */

export default function ManagementPage() {
  return (
    <main className="min-h-screen bg-background">

      {/* Hero */}
      <section className="relative py-20 md:py-32 bg-primary/5 overflow-hidden">
        <div className="container px-4 md:px-6 mx-auto text-center max-w-3xl space-y-6">
          <Badge
            variant="outline"
            className="px-4 py-1.5 text-sm border-primary/20 bg-primary/10 text-primary rounded-full"
          >
            Leadership & Strategy
          </Badge>

          <h1 className="text-4xl md:text-6xl font-heading font-bold">
            Shaping <span className="text-primary">Business Leaders</span> of Tomorrow
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground">
            Management is about leadership, strategy, and decision-making.
            From boardrooms to startups, managers drive growth and innovation.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="rounded-full px-8">
              Explore Courses <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button size="lg" variant="outline" className="rounded-full px-8">
              Get Counseling
            </Button>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="py-16 md:py-24">
        <div className="container px-4 md:px-6 mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-heading font-bold">
              What is Management?
            </h2>
            <p className="text-muted-foreground text-lg">
              Management is the art and science of planning, organizing, leading,
              and controlling resources to achieve organizational goals efficiently.
            </p>
            <p className="text-muted-foreground text-lg">
              Modern management integrates innovation, analytics, and global strategy.
            </p>
          </div>

          <div className="relative h-[380px] rounded-2xl overflow-hidden shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-600 to-teal-900 flex items-center justify-center">
              <Briefcase className="w-64 h-64 text-white/20" />
              <div className="absolute inset-0 bg-black/10" />
              <div className="relative text-white text-center">
                <p className="text-5xl font-bold">5M+</p>
                <p className="text-xl opacity-80">Professionals Worldwide</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Global Scope & Opportunities */}
<section className="py-16 bg-muted/30">
  <div className="container px-4 md:px-6 mx-auto">

    {/* Section Heading */}
    <div className="text-center max-w-2xl mx-auto mb-16">
      <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
        Global Scope & Opportunities
      </h2>
      <p className="text-muted-foreground">
        Management professionals are needed across industries, countries, and business sizes.
      </p>
    </div>

    {/* Cards */}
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

      {/* Worldwide */}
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
        <div className="container px-4 md:px-6 mx-auto grid lg:grid-cols-2 gap-8">
          {specializations.map((spec, index) => (
            <Card
              key={index}
              className="flex flex-col sm:flex-row overflow-hidden hover:shadow-lg transition-all"
            >
              <div className="w-full sm:w-2/5 bg-muted/30 flex items-center justify-center p-6">
                 <div className="relative w-[180px] h-[180px]">
                  <Image
                    src={spec.image}
                    alt={spec.title}
                    fill
                    className="object-contain"
                  />
                </div>
              </div>

              <div className="px-6 py-8 sm:w-3/5">
                <h3 className="text-2xl font-bold mb-3">{spec.title}</h3>
                <p className="text-muted-foreground">{spec.description}</p>
              </div>
            </Card>
          ))}
        </div>
      </section>
         {/* Top Colleges */}
<section className="relative py-24 bg-gradient-to-br from-indigo-500 via-blue-500 to-blue-600 text-white overflow-hidden">
  <div className="absolute inset-0 bg-black/10" />

  <div className="container px-4 md:px-6 mx-auto relative z-10">
    <div className="text-center mb-16">
      <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4">
        World-Class Education
      </h2>
      <p className="text-white/80 max-w-2xl mx-auto text-lg">
        Learn from the most prestigious management institutions in India and across the globe.
      </p>
    </div>

    <div className="grid md:grid-cols-2 gap-10">
      {/* India */}
      <div className="bg-white/15 backdrop-blur-xl rounded-3xl p-8 border border-white/20">
        <div className="flex items-center gap-4 mb-8">
          <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center font-bold">
            IN
          </div>
          <h3 className="text-2xl font-bold">Top Colleges in India</h3>
        </div>

        <ul className="space-y-4 text-lg">
          {topCollegesIndia.map((college, idx) => (
            <li key={idx} className="flex items-start gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-white" />
              {college}
            </li>
          ))}
        </ul>
      </div>

      {/* Worldwide */}
      <div className="bg-white/15 backdrop-blur-xl rounded-3xl p-8 border border-white/20">
        <div className="flex items-center gap-4 mb-8">
          <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center text-xl">
            🌍
          </div>
          <h3 className="text-2xl font-bold">Top Colleges Worldwide</h3>
        </div>

        <ul className="space-y-4 text-lg">
          {topCollegesWorld.map((college, idx) => (
            <li key={idx} className="flex items-start gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-white" />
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
          <div className="bg-[var(--dark-blue)] rounded-3xl p-12 text-center text-white relative">
            <GraduationCap className="absolute top-6 right-6 w-32 h-32 opacity-10" />
            <h2 className="text-4xl font-bold mb-4">
              Ready to Lead the Business World?
            </h2>
            <p className="text-white/80 mb-8">
              Get expert guidance for MBA admissions and career planning.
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
