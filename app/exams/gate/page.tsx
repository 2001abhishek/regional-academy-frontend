"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableRow,
} from "@/components/ui/table"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import {
  Calendar,
  Clock,
  FileText,
  BookOpen,
  ExternalLink,
  Download,
  GraduationCap,
  CheckCircle2,
  AlertCircle,
  Users,
  Trophy,
  Target,
  BookMarked,
  ClipboardCheck,
  Briefcase,
} from "lucide-react"
import Link from "next/link"

/* ================= PAGE ================= */

export default function GatePage() {
  return (
    <div className="bg-gradient-to-b from-muted/30 to-background">

      {/* ================= HERO ================= */}
      <section className="relative bg-gradient-to-r from-primary/10 via-primary/5 to-background border-b border-border">
        <div className="container mx-auto max-w-7xl px-4 py-12 md:py-16">
          <div className="flex flex-col lg:flex-row gap-8">

            <div className="flex-1 space-y-6">
              <Badge className="bg-primary/10 text-primary border-primary/20">
                <Calendar className="w-3 h-3 mr-1" />
                Exam Month: February 2026
              </Badge>

              <h1 className="text-4xl md:text-5xl font-heading font-bold text-foreground">
                GATE 2026 – Graduate Aptitude Test in Engineering
              </h1>

              <p className="text-xl text-muted-foreground max-w-3xl">
                GATE is a national-level examination conducted jointly by IISc
                and IITs to assess undergraduate engineering and science knowledge.
                GATE scores are used for M.Tech, ME, PhD admissions and PSU recruitment.
              </p>

              <div className="flex flex-wrap gap-3">
                <Badge variant="secondary">
                  <GraduationCap className="w-4 h-4 mr-2" />
                  M.Tech / ME / PhD
                </Badge>
                <Badge variant="outline">
                  <Trophy className="w-4 h-4 mr-2" />
                  PSU Recruitment
                </Badge>
                <Badge variant="outline">
                  <Clock className="w-4 h-4 mr-2" />
                  3 Hours CBT
                </Badge>
              </div>

              <div className="flex flex-wrap gap-4 pt-4">
                <Button asChild size="lg" className="gap-2">
                  <Link href="https://gate2026.iisc.ac.in" target="_blank">
                    <ExternalLink className="w-4 h-4" />
                    Official GATE Website
                  </Link>
                </Button>
                <Button variant="outline" size="lg" className="gap-2">
                  <Download className="w-4 h-4" />
                  Download Information Brochure
                </Button>
              </div>
            </div>

            {/* ================= QUICK INFO ================= */}
            <Card className="lg:w-96 shadow-xl border-primary/20">
              <CardHeader className="bg-primary/5">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <AlertCircle className="w-5 h-5 text-primary" />
                  Quick Information
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-6 space-y-4">
                <Info title="Conducting Body" value="IISc & IITs (Rotational)" />
                <Info title="Exam Mode" value="Computer Based Test (CBT)" />
                <Info title="Score Validity" value="3 Years" />
                <Info title="Attempts Allowed" value="Unlimited" />
              </CardContent>
            </Card>

          </div>
        </div>
      </section>

      <div className="container mx-auto max-w-7xl px-4 py-12 space-y-12">

        {/* ================= KEY INFO GRID ================= */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: Trophy, label: "Conducted By", value: "IISc / IITs" },
            { icon: Users, label: "Attempts", value: "Unlimited" },
            { icon: Clock, label: "Duration", value: "3 Hours" },
            { icon: FileText, label: "Mode", value: "Online CBT" },
          ].map((item, i) => (
            <Card key={i}>
              <CardContent className="pt-6 text-center space-y-2">
                <item.icon className="w-8 h-8 mx-auto text-primary" />
                <p className="text-xs text-muted-foreground">{item.label}</p>
                <p className="font-semibold text-sm">{item.value}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* ================= OFFICIAL LINKS ================= */}
        <Section title="Important Official Links & Resources" icon={ExternalLink}>
          <div className="grid md:grid-cols-2 gap-4">
            <OfficialLink title="GATE Official Website" desc="gate2026.iisc.ac.in" href="https://gate2026.iisc.ac.in" />
            <OfficialLink title="COAP Counselling Portal" desc="coap.iitd.ac.in" href="https://coap.iitd.ac.in" />
            <OfficialLink title="Admit Card Download" desc="Candidate login required" href="https://gate2026.iisc.ac.in" />
            <OfficialLink title="Mock Test Portal" desc="Practice online" href="https://gate2026.iisc.ac.in" />
          </div>
        </Section>

        {/* ================= EXAM PATTERN ================= */}
        <Section title="GATE Exam Pattern" icon={BookOpen}>
          <Table>
            <TableBody>
              <Row label="Total Marks" value="100" />
              <Row label="Duration" value="3 Hours" />
              <Row label="Question Types" value="MCQs, MSQs, NATs" />
              <Row label="General Aptitude" value="15 Marks" />
              <Row label="Negative Marking" value="MCQs Only" />
            </TableBody>
          </Table>
        </Section>

        {/* ================= ELIGIBILITY ================= */}
        <Section title="GATE Eligibility Criteria" icon={Target}>
          <Eligibility text="Bachelor’s degree in Engineering / Technology / Science" />
          <Eligibility text="Final year students are eligible" />
          <Eligibility text="No age limit" />
          <Eligibility text="Unlimited attempts allowed" />
        </Section>

        {/* ================= SYLLABUS ================= */}
        <Section title="GATE Syllabus" icon={BookMarked}>
          <div className="grid md:grid-cols-3 gap-4">
            {["CS", "ME", "EE", "CE", "EC"].map((b) => (
              <Card key={b} className="bg-primary/5">
                <CardContent className="pt-6 space-y-3">
                  <h4 className="font-bold text-primary">GATE {b}</h4>
                  <p className="text-sm text-muted-foreground">
                    Engineering Mathematics, General Aptitude & Core Subjects
                  </p>
                  <Button variant="outline" size="sm" className="w-full gap-2">
                    <Download className="w-4 h-4" />
                    Download Syllabus
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </Section>

        {/* ================= PREPARATION ================= */}
        <Section title="How to Prepare for GATE" icon={ClipboardCheck}>
          <Accordion type="single" collapsible>
            {[
              "Understand syllabus & exam pattern",
              "Build strong conceptual fundamentals",
              "Solve previous year question papers",
              "Attempt mock tests regularly",
              "Revise consistently",
            ].map((item, i) => (
              <AccordionItem key={i} value={`prep-${i}`}>
                <AccordionTrigger>{item}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  Consistency and analysis are the key factors for achieving a top GATE rank.
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Section>

        {/* ================= CAREER ================= */}
        <Section title="Career Opportunities Through GATE" icon={Briefcase}>
          <ul className="space-y-2 text-muted-foreground">
            <li>• PSU jobs: ONGC, IOCL, NTPC, BHEL, DRDO, GAIL</li>
            <li>• M.Tech / PhD from IITs, IISc, NITs</li>
            <li>• Research & academic careers</li>
            <li>• International university admissions</li>
          </ul>
        </Section>

        {/* ================= INSTITUTES ================= */}
        <Card>
          <CardHeader className="bg-muted/50">
            <CardTitle className="flex items-center gap-2">
              <Trophy className="w-5 h-5 text-primary" />
              Institutes Accepting GATE Scores
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-6 grid md:grid-cols-2 gap-8">
            <InstituteList
              title="Premier Institutes"
              items={[
                "IITs (Indian Institutes of Technology)",
                "IISc Bangalore",
                "NITs & IIITs",
                "IISERs & Central Universities",
              ]}
            />
            <InstituteList
              title="PSU Recruitment"
              items={[
                "ONGC, IOCL, BPCL, HPCL",
                "NTPC, PowerGrid, NHPC",
                "BHEL, GAIL, SAIL",
                "DRDO & ISRO (Indirect)",
              ]}
            />
          </CardContent>
        </Card>

        {/* ================= CTA ================= */}
        <Card className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground border-0 shadow-2xl">
          <CardContent className="p-12 text-center space-y-6">
            <h3 className="text-3xl font-heading font-bold">
              Aim for Top GATE Rank? We’re Here to Help!
            </h3>
            <p className="text-lg opacity-95 max-w-2xl mx-auto">
              Get expert mentorship, structured preparation plans and
              guidance for M.Tech admissions and PSU recruitment through GATE.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button size="lg" variant="secondary">
                Talk to GATE Mentor
              </Button>
              <Button size="lg" variant="outline" className="gap-2 bg-white/10 hover:bg-white/20 border-white/30 text-white">
                <Download className="w-5 h-5" />
                Download Study Plan
              </Button>
            </div>
          </CardContent>
        </Card>

      </div>
    </div>
  )
}

/* ================= HELPERS ================= */

function Info({ title, value }: { title: string; value: string }) {
  return (
    <div className="flex gap-3">
      <CheckCircle2 className="w-5 h-5 text-[var(--success)]" />
      <div>
        <p className="text-sm font-medium">{title}</p>
        <p className="text-xs text-muted-foreground">{value}</p>
      </div>
    </div>
  )
}

function Eligibility({ text }: { text: string }) {
  return (
    <div className="flex gap-2">
      <CheckCircle2 className="w-4 h-4 text-[var(--success)] mt-1" />
      <span className="text-muted-foreground">{text}</span>
    </div>
  )
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <TableRow>
      <TableCell className="font-medium">{label}</TableCell>
      <TableCell className="text-muted-foreground">{value}</TableCell>
    </TableRow>
  )
}

function OfficialLink({ title, desc, href }: { title: string; desc: string; href: string }) {
  return (
    <Button asChild variant="outline" className="justify-between h-auto px-6 py-4 gap-3">
      <Link href={href} target="_blank">
        <div className="text-left">
          <p className="font-semibold">{title}</p>
          <p className="text-xs text-muted-foreground">{desc}</p>
        </div>
        <ExternalLink className="w-4 h-4" />
      </Link>
    </Button>
  )
}

function InstituteList({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h4 className="font-semibold mb-4">{title}</h4>
      <ul className="space-y-2 text-sm text-muted-foreground">
        {items.map((item, i) => (
          <li key={i} className="flex gap-2">
            <CheckCircle2 className="w-4 h-4 text-[var(--success)]" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}

function Section({
  title,
  icon: Icon,
  children,
}: {
  title: string
  icon: any
  children: React.ReactNode
}) {
  return (
    <Card>
      <CardHeader className="bg-muted/50">
        <CardTitle className="flex items-center gap-2">
          <Icon className="w-5 h-5 text-primary" />
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-6 space-y-4">{children}</CardContent>
    </Card>
  )
}
