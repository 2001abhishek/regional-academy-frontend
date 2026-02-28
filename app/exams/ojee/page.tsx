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

export default function OjeePage() {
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
                  OJEE 2026 – May (Tentative)
                </Badge>

                <h1 className="text-4xl md:text-5xl font-heading font-bold text-foreground">
                  OJEE 2026
                </h1>

                <p className="text-xl text-muted-foreground max-w-2xl">
                  Odisha Joint Entrance Examination – Competitive exam for Engineering, Pharmacy, MCA, MBA & more.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <Badge variant="secondary" className="px-4 py-2">
                  <Users className="w-4 h-4 mr-2" />
                  State Level
                </Badge>

                <Badge variant="outline" className="px-4 py-2">
                  <GraduationCap className="w-4 h-4 mr-2" />
                  UG/PG Courses
                </Badge>

                <Badge variant="outline" className="px-4 py-2">
                  <Clock className="w-4 h-4 mr-2" />
                  CBT Mode
                </Badge>
              </div>

              <div className="flex flex-wrap gap-4 pt-4">
                <Button asChild size="lg" className="gap-2">
                  <Link href="https://ojee.nic.in" target="_blank">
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
                    <p className="text-xs text-muted-foreground">Apply till March</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[var(--success)] mt-0.5" />
                  <div>
                    <p className="font-medium text-sm">Exam Date Announced</p>
                    <p className="text-xs text-muted-foreground">May 2026 (Tentative)</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-destructive mt-0.5" />
                  <div>
                    <p className="font-medium text-sm">Result Date</p>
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
            { icon: Users, label: "Conducting Body", value: "OJEE, Odisha Govt" },
            { icon: Clock, label: "Exam Duration", value: "2 Hours" },
            { icon: FileText, label: "Exam Mode", value: "Computer Based Test" },
            { icon: Award, label: "Courses Covered", value: "Engg / Pharmacy / MBA / MCA" },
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
              Official OJEE Links
            </CardTitle>
          </CardHeader>

          <CardContent>
            <div className="grid md:grid-cols-2 gap-4">
              {[
                {
                  label: "OJEE Official Website",
                  url: "https://ojee.nic.in",
                  subtitle: "ojee.nic.in",
                  icon: ExternalLink,
                },
                {
                  label: "Download Admit Card",
                  url: "https://ojee.nic.in",
                  subtitle: "Login to download",
                  icon: Download,
                },
                {
                  label: "Exam City Slip",
                  url: "https://ojee.nic.in",
                  subtitle: "View city details",
                  icon: MapPin,
                },
                {
                  label: "Official Notification",
                  url: "https://ojee.nic.in",
                  subtitle: "PDF & guidelines",
                  icon: FileText,
                },
              ].map((link, i) => (
                <Button
                  asChild
                  key={i}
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
              OJEE 2026 Exam Pattern
            </CardTitle>
          </CardHeader>

          <CardContent className="pt-6">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/50">
                  <TableHead>Course</TableHead>
                  <TableHead>Subjects</TableHead>
                  <TableHead>Total Marks</TableHead>
                  <TableHead>Duration</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {[
                  {
                    course: "B.Tech (Lateral)",
                    subjects: "Physics, Math, Chemistry",
                    marks: "120",
                    duration: "2 Hours",
                  },
                  {
                    course: "MBA",
                    subjects: "Quant, Reasoning, English, GK",
                    marks: "120",
                    duration: "2 Hours",
                  },
                  {
                    course: "MCA",
                    subjects: "Maths, Logical Ability",
                    marks: "120",
                    duration: "2 Hours",
                  },
                ].map((row, idx) => (
                  <TableRow key={idx}>
                    <TableCell className="font-medium">{row.course}</TableCell>
                    <TableCell>{row.subjects}</TableCell>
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
            <CardTitle>OJEE Eligibility Criteria 2026</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5" />
                Passed 10+2 or equivalent from a recognized board.
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5" />
                Minimum qualifying marks as per course requirements.
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5" />
                Domicile conditions applicable for state quota seats.
              </li>
            </ul>
          </CardContent>
        </Card>

        {/* ================= SYLLABUS ================= */}
        <Card>
          <CardHeader className="bg-muted/50">
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-primary" />
              OJEE 2026 Syllabus
            </CardTitle>
          </CardHeader>

          <CardContent>
            <div className="space-y-6">
              <p className="text-sm text-muted-foreground mb-4">
                OJEE syllabus depends on the selected course. The table below provides a snapshot:
              </p>

              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/50">
                    <TableHead>Section</TableHead>
                    <TableHead>Topics</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {[
                    {
                      section: "Physics",
                      topics:
                        "Mechanics, Thermodynamics, Electrodynamics, Optics, Modern Physics",
                    },
                    {
                      section: "Mathematics",
                      topics:
                        "Algebra, Calculus, Coordinate Geometry, Trigonometry, Statistics",
                    },
                    {
                      section: "English / GK",
                      topics: "Comprehension, Vocabulary, Current Affairs",
                    },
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
            </div>
          </CardContent>
        </Card>  

        {/* ================= PREPARATION TIPS ================= */}
        <Card>
          <CardHeader className="bg-muted/50">
            <CardTitle>How to Prepare for OJEE 2026</CardTitle>
          </CardHeader>

          <CardContent>
            <Accordion type="single" collapsible>
              {[
                {
                  title: "Understand the Exam Pattern",
                  content: "Study the structure and marking scheme for your chosen OJEE course.",
                },
                {
                  title: "Solve Previous Year Papers",
                  content: "Practice past year papers to understand trends and question styles.",
                },
                {
                  title: "Take Mock Tests",
                  content: "Boost speed and accuracy with regular mock tests.",
                },
              ].map((item, index) => (
                <AccordionItem key={index} value={`prep-${index}`}>
                  <AccordionTrigger className="hover:text-primary">
                    <span className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-primary" />
                      {item.title}
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    {item.content}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </CardContent>
        </Card>

        {/* ================= IMPORTANT DATES ================= */}
        <Card>
          <CardHeader className="bg-muted/50">
            <CardTitle className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-primary" />
              OJEE 2026 Important Dates
            </CardTitle>
          </CardHeader>

          <CardContent>
            <div className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="p-4 bg-muted/30 rounded-lg border border-border opacity-75">
                  <p className="text-sm font-semibold mb-2">Application Dates</p>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Start</span>
                    <span className="font-medium">Feb 2026</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">End</span>
                    <span className="font-medium">March 2026</span>
                  </div>
                </div>

                <div className="p-4 bg-primary/5 rounded-lg border border-primary/20">
                  <p className="text-sm font-semibold text-primary mb-2">Exam Dates</p>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">OJEE 2026</span>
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
              OJEE 2026 Resources
            </CardTitle>
          </CardHeader>

          <CardContent>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: "Previous Papers", icon: FileText },
                { label: "Sample Papers", icon: FileText },
                { label: "Syllabus PDF", icon: BookOpen },
                { label: "Mock Tests", icon: Award },
              ].map((item, idx) => (
                <Button key={idx} variant="outline" className="h-auto py-4 flex-col gap-2 hover:bg-primary/5 hover:border-primary">
                  <item.icon className="w-8 h-8 text-primary" />
                  <span className="text-sm font-medium">{item.label}</span>
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* ================= FINAL CTA ================= */}
  {/* ================= FINAL CTA ================= */}
<section className="py-16">
  <div className="container mx-auto max-w-7xl px-4">
    <div className="rounded-2xl bg-gradient-to-r from-primary to-primary/80 text-primary-foreground shadow-2xl p-12 text-center">

      <div className="space-y-6">
        <h3 className="text-3xl md:text-4xl font-heading font-bold">
          Need Expert Guidance for OJEE?
        </h3>

        <p className="text-lg opacity-95 max-w-2xl mx-auto">
          Get personalized counseling from our expert mentors and create a
          winning preparation strategy
        </p>

        <div className="flex flex-wrap justify-center gap-4 pt-4">

          <Button
            size="lg"
            variant="secondary"
            className="gap-2 shadow-lg hover:shadow-xl"
          >
            <Users className="w-5 h-5" />
            Book Free Counseling
          </Button>

          <Button
            size="lg"
            variant="outline"
            className="gap-2 bg-white/10 hover:bg-white/20 border-white/30 text-white"
          >
            <Download className="w-5 h-5" />
            Download Study Plan
          </Button>

        </div>
      </div>

    </div>
  </div>
</section>

      </div>

    </div>
  )
}