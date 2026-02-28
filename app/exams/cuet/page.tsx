import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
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
  MapPin,
  Award,
  BookOpen,
  ExternalLink,
  Download,
  GraduationCap,
  CheckCircle2,
  AlertCircle,
  Users
} from "lucide-react"
import Link from "next/link"

export default function CuetPage() {
  return (
    <div className="bg-gradient-to-b from-muted/30 to-background">

      {/* ================= HERO / BANNER ================= */}
      <section className="relative bg-gradient-to-r from-primary/10 via-primary/5 to-background border-b border-border">
        <div className="container mx-auto max-w-7xl px-4 py-12 md:py-16">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">

            <div className="flex-1 space-y-6">
              <div className="space-y-3">
                <Badge className="bg-primary/10 text-primary hover:bg-primary/20 border-primary/20">
                  <Calendar className="w-3 h-3 mr-1" />
                  CUET 2026 – May (Tentative)
                </Badge>

                <h1 className="text-4xl md:text-5xl font-heading font-bold text-foreground">
                  CUET 2026
                </h1>

                <p className="text-xl text-muted-foreground max-w-2xl">
                  Common University Entrance Test – National level test for UG & PG admissions across Indian universities.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <Badge variant="secondary" className="px-4 py-2">
                  <Users className="w-4 h-4 mr-2" />
                  National Entrance Exam
                </Badge>

                <Badge variant="outline" className="px-4 py-2">
                  <GraduationCap className="w-4 h-4 mr-2" />
                  UG / PG Programs
                </Badge>

                <Badge variant="outline" className="px-4 py-2">
                  <Clock className="w-4 h-4 mr-2" />
                  CBT Mode
                </Badge>
              </div>

              <div className="flex flex-wrap gap-4 pt-4">
                <Button asChild size="lg" className="gap-2">
                  <Link href="https://cuet.samarth.ac.in" target="_blank">
                    <ExternalLink className="w-4 h-4" />
                    Official Website
                  </Link>
                </Button>

                <Button variant="outline" size="lg" className="gap-2">
                  <Download className="w-4 h-4" />
                  Download Admit Card
                </Button>
              </div>
            </div>

            {/* ↳ LATEST UPDATES CARD */}
            <Card className="lg:w-96 shadow-xl border-primary/20">
              <CardHeader className="bg-primary/5">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <AlertCircle className="w-5 h-5 text-primary" />
                  Latest Updates
                </CardTitle>
              </CardHeader>

              <CardContent className="pt-6 space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[var(--success)] mt-0.5" />
                  <div>
                    <p className="font-medium text-sm">Registration Open</p>
                    <p className="text-xs text-muted-foreground">Apply till April 2026</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[var(--success)] mt-0.5" />
                  <div>
                    <p className="font-medium text-sm">Exam Date Released</p>
                    <p className="text-xs text-muted-foreground">May 2026</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-destructive mt-0.5" />
                  <div>
                    <p className="font-medium text-sm">Result Announcement</p>
                    <p className="text-xs text-muted-foreground">June 2026 (Tentative)</p>
                  </div>
                </div>
              </CardContent>
            </Card>

          </div>
        </div>
      </section>

      <div className="container mx-auto max-w-7xl px-4 py-12 space-y-12">

        {/* ================= QUICK STATS GRID ================= */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: Users, label: "Conducting Body", value: "NTA / Universities" },
            { icon: Clock, label: "Exam Duration", value: "2–3 Hours" },
            { icon: FileText, label: "Exam Mode", value: "Computer Based Test" },
            { icon: Award, label: "Courses Covered", value: "UG & PG Admissions" },
          ].map((item, idx) => (
            <Card key={idx} className="hover:shadow-lg transition-shadow">
              <CardContent className="pt-6 text-center space-y-2">
                <item.icon className="w-8 h-8 mx-auto text-primary" />
                <p className="text-xs text-muted-foreground font-medium">{item.label}</p>
                <p className="font-semibold text-sm">{item.value}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* ================= OFFICIAL LINKS ================= */}
        <Card className="bg-gradient-to-r from-primary/5 to-primary/10 border-primary/30">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ExternalLink className="w-5 h-5" />
              Official CUET Links
            </CardTitle>
          </CardHeader>

          <CardContent>
            <div className="grid md:grid-cols-2 gap-4">
              {[
                {
                  label: "CUET Official Website",
                  url: "https://cuet.samarth.ac.in",
                  subtitle: "cuet.samarth.ac.in",
                  icon: ExternalLink,
                },
                {
                  label: "Admit Card",
                  url: "https://cuet.samarth.ac.in",
                  subtitle: "Download from portal",
                  icon: Download,
                },
                {
                  label: "City Intimation Slip",
                  url: "https://cuet.samarth.ac.in",
                  subtitle: "Get exam city details",
                  icon: MapPin,
                },
                {
                  label: "Official Notification",
                  url: "https://cuet.samarth.ac.in",
                  subtitle: "PDF & guidelines",
                  icon: FileText,
                },
              ].map((link, i) => (
                <Button
                  key={i}
                  asChild
                  variant="outline"
                  className="justify-start h-auto py-4 px-6 gap-3 hover:bg-background"
                >
                  <Link href={link.url} target="_blank">
                    <div className="flex-1 text-left">
                      <p className="font-semibold">{link.label}</p>
                      <p className="text-xs text-muted-foreground">{link.subtitle}</p>
                    </div>
                    <link.icon className="w-4 h-4" />
                  </Link>
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* ================= EXAM PATTERN ================= */}
        <Card>
          <CardHeader className="bg-muted/50">
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-primary" />
              CUET 2026 Exam Pattern
            </CardTitle>
          </CardHeader>

          <CardContent className="pt-6">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/50">
                  <TableHead>Section</TableHead>
                  <TableHead>Topics</TableHead>
                  <TableHead>Marks</TableHead>
                  <TableHead>Duration</TableHead>
                </TableRow>
              </TableHeader>

              <TableBody>
                {[
                  {
                    section: "Language",
                    topics: "English / Hindi",
                    marks: "20–40",
                    duration: "30 min",
                  },
                  {
                    section: "Domain",
                    topics: "Subject-specific",
                    marks: "40–100",
                    duration: "60–90 min",
                  },
                  {
                    section: "General Test",
                    topics: "Reasoning / GK / Aptitude",
                    marks: "20–50",
                    duration: "30–45 min",
                  },
                ].map((row, idx) => (
                  <TableRow key={idx}>
                    <TableCell className="font-medium">{row.section}</TableCell>
                    <TableCell>{row.topics}</TableCell>
                    <TableCell className="text-primary font-semibold">{row.marks}</TableCell>
                    <TableCell>{row.duration}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* ================= ELIGIBILITY CRITERIA ================= */}
        <Card>
          <CardHeader className="bg-muted/50">
            <CardTitle>CUET Eligibility Criteria 2026</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5" />
                Passed Class 12 or equivalent.
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5" />
                Minimum qualifying marks as per university requirements.
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5" />
                Some courses may require specific subject eligibility.
              </li>
            </ul>
          </CardContent>
        </Card>

        {/* ================= SYLLABUS ================= */}
        <Card>
          <CardHeader className="bg-muted/50">
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-primary" />
              CUET 2026 Syllabus
            </CardTitle>
          </CardHeader>

          <CardContent>
            <p className="text-sm text-muted-foreground mb-4">
              CUET syllabus varies by stream; topics typically cover Language, Aptitude & Domain-specific subjects.
            </p>

            <Table>
              <TableHeader>
                <TableRow className="bg-muted/50">
                  <TableHead>Section</TableHead>
                  <TableHead>Key Topics</TableHead>
                </TableRow>
              </TableHeader>

              <TableBody>
                {[
                  { section: "Language", topics: "Reading Comprehension, Grammar" },
                  { section: "General Test", topics: "Aptitude, Reasoning, GK" },
                  { section: "Domain", topics: "Subject-specific questions" },
                ].map((row, idx) => (
                  <TableRow key={idx}>
                    <TableCell className="font-medium">{row.section}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {row.topics}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* ================= PREPARATION TIPS ================= */}
          <CardHeader className="bg-muted/50">
            <CardTitle>How to Prepare for CUET 2026</CardTitle>
          </CardHeader>

          <CardContent>
            <Accordion type="single" collapsible className="w-full">
  {[
    {
      title: "Understand the Test Pattern",
      content:
        "Study each section’s structure and marking scheme carefully before starting preparation.",
    },
    {
      title: "Practice Mock Tests",
      content:
        "Regular mock tests help improve speed, accuracy, and time management.",
    },
    {
      title: "Solve Previous Year Papers",
      content:
        "Analyze previous CUET papers to understand important topics and question trends.",
    },
    {
      title: "Revise NCERT / Subject Books",
      content:
        "Focus on fundamentals and key concepts from NCERT and domain subjects.",
    },
  ].map((item, index) => (
    <AccordionItem key={index} value={`prep-${index}`}>
      <AccordionTrigger className="hover:text-primary">
        <span className="flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-primary" />
          {item.title}
        </span>
      </AccordionTrigger>

      <AccordionContent className="text-muted-foreground pl-6">
        {item.content}
      </AccordionContent>
    </AccordionItem>
  ))}
</Accordion>
</CardContent>

        {/* ================= IMPORTANT DATES ================= */}
        <Card>
          <CardHeader className="bg-muted/50">
            <CardTitle className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-primary" />
              CUET 2026 Important Dates
            </CardTitle>
          </CardHeader>

          <CardContent>
            <div className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="p-4 bg-muted/30 rounded-lg border border-border opacity-75">
                  <p className="text-sm font-semibold mb-2">Application Window</p>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Start</span>
                    <span className="font-medium">Feb 2026</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">End</span>
                    <span className="font-medium">Mar 2026</span>
                  </div>
                </div>

                <div className="p-4 bg-primary/5 rounded-lg border border-primary/20">
                  <p className="text-sm font-semibold text-primary mb-2">Exam Dates</p>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">CUET 2026</span>
                    <span className="font-medium">May 2026 (Tentative)</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* ================= RESOURCES / DOWNLOADS ================= */}
        <Card>
          <CardHeader className="bg-muted/50">
            <CardTitle className="flex items-center gap-2">
              <Download className="w-5 h-5 text-primary" />
              CUET 2026 Resources
            </CardTitle>
          </CardHeader>

          <CardContent>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: "Previous Question Papers", icon: FileText },
                { label: "Sample Questions", icon: FileText },
                { label: "Syllabus PDF", icon: BookOpen },
                { label: "Mock Test Series", icon: Award },
              ].map((item, idx) => (
                <Button
                  key={idx}
                  variant="outline"
                  className="h-auto py-4 flex-col gap-2 hover:bg-primary/5 hover:border-primary"
                >
                  <item.icon className="w-8 h-8 text-primary" />
                  <span className="text-sm font-medium">{item.label}</span>
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* ================= FINAL CTA ================= */}
        <Card className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground border-0 shadow-2xl">
          <CardContent className="p-10 text-center space-y-6">
            <h3 className="text-3xl font-heading font-bold">
              Need Expert Guidance for CUET?
            </h3>

            <p className="text-lg opacity-95 max-w-2xl mx-auto">
              Get personalized counseling from expert mentors and boost your CUET preparation.
            </p>

            <div className="flex justify-center gap-4">
              <Button size="lg" variant="secondary">
                <Users className="w-5 h-5" />
                Book Free Counseling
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
