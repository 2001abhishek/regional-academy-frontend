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
  Stethoscope,
} from "lucide-react"
import Link from "next/link"

/* ================= PAGE ================= */

export default function NeetPage() {
  return (
    <div className="bg-gradient-to-b from-muted/30 to-background">

      {/* ================= HERO ================= */}
      <section className="relative bg-gradient-to-r from-primary/10 via-primary/5 to-background border-b border-border">
        <div className="container mx-auto max-w-7xl px-4 py-12 md:py-16">
          <div className="flex flex-col lg:flex-row gap-8">

            <div className="flex-1 space-y-6">
              <Badge className="bg-primary/10 text-primary border-primary/20">
                <Calendar className="w-3 h-3 mr-1" />
                Exam Month: May 2026
              </Badge>

              <h1 className="text-4xl md:text-5xl font-heading font-bold text-foreground">
                NEET 2026 – National Eligibility cum Entrance Test
              </h1>

              <p className="text-xl text-muted-foreground max-w-3xl">
                NEET is the single national-level medical entrance examination
                conducted by NTA for admission to MBBS, BDS, AYUSH and other
                undergraduate medical courses across India.
              </p>

              <div className="flex flex-wrap gap-3">
                <Badge variant="secondary">
                  <Stethoscope className="w-4 h-4 mr-2" />
                  MBBS / BDS / AYUSH
                </Badge>
                <Badge variant="outline">
                  <GraduationCap className="w-4 h-4 mr-2" />
                  Undergraduate Medical
                </Badge>
                <Badge variant="outline">
                  <Clock className="w-4 h-4 mr-2" />
                  3 Hours 20 Minutes
                </Badge>
              </div>

              <div className="flex flex-wrap gap-4 pt-4">
                <Button asChild size="lg" className="gap-2">
                  <Link href="https://neet.nta.nic.in" target="_blank">
                    <ExternalLink className="w-4 h-4" />
                    Official NEET Website
                  </Link>
                </Button>
                <Button variant="outline" size="lg" className="gap-2">
                  <Download className="w-4 h-4" />
                  Download Information Bulletin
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
                <Info title="Conducting Body" value="National Testing Agency (NTA)" />
                <Info title="Exam Mode" value="Pen & Paper (Offline)" />
                <Info title="Attempts Allowed" value="Unlimited" />
                <Info title="Courses Offered" value="MBBS, BDS, AYUSH" />
              </CardContent>
            </Card>

          </div>
        </div>
      </section>

      <div className="container mx-auto max-w-7xl px-4 py-12 space-y-12">

        {/* ================= KEY INFO GRID ================= */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: Trophy, label: "Conducted By", value: "NTA" },
            { icon: Users, label: "Attempts", value: "Unlimited" },
            { icon: Clock, label: "Duration", value: "3h 20m" },
            { icon: FileText, label: "Mode", value: "Offline (OMR)" },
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
            <OfficialLink title="NEET Official Website" desc="neet.nta.nic.in" href="https://neet.nta.nic.in" />
            <OfficialLink title="Counselling Portal (MCC)" desc="mcc.nic.in" href="https://mcc.nic.in" />
            <OfficialLink title="Admit Card Download" desc="Candidate login required" href="https://neet.nta.nic.in" />
            <OfficialLink title="Answer Key & Result" desc="Official NEET Portal" href="https://neet.nta.nic.in" />
          </div>
        </Section>

        {/* ================= EXAM PATTERN ================= */}
        <Section title="NEET Exam Pattern" icon={BookOpen}>
          <Table>
            <TableBody>
              <Row label="Total Questions" value="200 (180 to be attempted)" />
              <Row label="Total Marks" value="720" />
              <Row label="Subjects" value="Physics, Chemistry, Biology" />
              <Row label="Marking Scheme" value="+4 / -1" />
              <Row label="Exam Duration" value="3 Hours 20 Minutes" />
            </TableBody>
          </Table>
        </Section>

        {/* ================= ELIGIBILITY ================= */}
        <Section title="NEET Eligibility Criteria" icon={Target}>
          <Eligibility text="Minimum age: 17 years" />
          <Eligibility text="No upper age limit (as per latest norms)" />
          <Eligibility text="Physics, Chemistry, Biology in Class 12" />
          <Eligibility text="Indian Nationals, NRIs, OCIs eligible" />
        </Section>

        {/* ================= SYLLABUS ================= */}
        <Section title="NEET Syllabus" icon={BookMarked}>
          <div className="grid md:grid-cols-3 gap-4">
            {[
              { name: "Physics", desc: "Class 11 & 12 Physics (NCERT based)" },
              { name: "Chemistry", desc: "Physical, Organic & Inorganic Chemistry" },
              { name: "Biology", desc: "Botany & Zoology (Major Weightage)" },
            ].map((s) => (
              <Card key={s.name} className="bg-primary/5">
                <CardContent className="pt-6 space-y-3">
                  <h4 className="font-bold text-primary">{s.name}</h4>
                  <p className="text-sm text-muted-foreground">{s.desc}</p>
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
        <Section title="How to Prepare for NEET" icon={ClipboardCheck}>
          <Accordion type="single" collapsible>
            {[
              "Strong NCERT fundamentals",
              "Regular mock tests & analysis",
              "Biology focus (50% weightage)",
              "Daily revision & error analysis",
              "Time management practice",
            ].map((item, i) => (
              <AccordionItem key={i} value={`prep-${i}`}>
                <AccordionTrigger>{item}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  A disciplined study routine with consistent practice is
                  crucial for securing a high NEET rank.
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Section>

        {/* ================= INSTITUTES ================= */}
        <Card>
          <CardHeader className="bg-muted/50">
            <CardTitle className="flex items-center gap-2">
              <Trophy className="w-5 h-5 text-primary" />
              Institutes Accepting NEET Scores
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-6 grid md:grid-cols-2 gap-8">
            <InstituteList
              title="Government Medical Colleges"
              items={[
                "AIIMS",
                "JIPMER",
                "State Government Medical Colleges",
                "Central Universities",
              ]}
            />
            <InstituteList
              title="Private & Deemed Universities"
              items={[
                "Deemed Medical Universities",
                "Private Medical Colleges",
                "Armed Forces Medical College (AFMC)",
                "Dental & AYUSH Colleges",
              ]}
            />
          </CardContent>
        </Card>

        {/* ================= CTA ================= */}
        <Card className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground border-0 shadow-2xl">
          <CardContent className="p-12 text-center space-y-6">
            <h3 className="text-3xl font-heading font-bold">
              Dreaming of Becoming a Doctor? We’re Here to Help!
            </h3>
            <p className="text-lg opacity-95 max-w-2xl mx-auto">
              Get expert NEET mentorship, personalized study plans and
              complete counselling support for MBBS & BDS admissions.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button size="lg" variant="secondary">
                Talk to NEET Expert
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
