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

export default function ClatPage() {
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
                  CLAT 2026 – December (Tentative)
                </Badge>

                <h1 className="text-4xl md:text-5xl font-heading font-bold text-foreground">
                  CLAT 2026
                </h1>

                <p className="text-xl text-muted-foreground max-w-2xl">
                  Common Law Admission Test – For admission to National Law Universities across India.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <Badge variant="secondary" className="px-4 py-2">
                  <Users className="w-4 h-4 mr-2" />
                  National Level
                </Badge>

                <Badge variant="outline" className="px-4 py-2">
                  <GraduationCap className="w-4 h-4 mr-2" />
                  UG & PG Law
                </Badge>

                <Badge variant="outline" className="px-4 py-2">
                  <Clock className="w-4 h-4 mr-2" />
                  CBT Mode
                </Badge>
              </div>

              <div className="flex flex-wrap gap-4 pt-4">
                <Button asChild size="lg" className="gap-2">
                  <Link href="https://consortiumofnlus.ac.in" target="_blank">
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
                    <p className="text-xs text-muted-foreground">Apply till September</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[var(--success)] mt-0.5" />
                  <div>
                    <p className="font-medium text-sm">Exam Date Announced</p>
                    <p className="text-xs text-muted-foreground">Dec 2026 (Tentative)</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-destructive mt-0.5" />
                  <div>
                    <p className="font-medium text-sm">Result Declaration</p>
                    <p className="text-xs text-muted-foreground">Jan 2027</p>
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
            { icon: Users, label: "Conducting Body", value: "Consortium of NLUs" },
            { icon: Clock, label: "Exam Duration", value: "2 Hours" },
            { icon: FileText, label: "Exam Mode", value: "CBT" },
            { icon: Award, label: "Total Marks", value: "150" },
          ].map((item, i) => (
            <Card key={i} className="hover:shadow-lg transition-shadow">
              <CardContent className="pt-6 text-center space-y-2">
                <item.icon className="w-8 h-8 mx-auto text-primary" />
                <p className="text-xs text-muted-foreground">{item.label}</p>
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
              Official CLAT Links
            </CardTitle>
          </CardHeader>

          <CardContent>
            <div className="grid md:grid-cols-2 gap-4">
              {[
                {
                  label: "CLAT Official Website",
                  url: "https://consortiumofnlus.ac.in",
                  subtitle: "consortiumofnlus.ac.in",
                  icon: ExternalLink,
                },
                {
                  label: "Admit Card",
                  url: "https://consortiumofnlus.ac.in",
                  subtitle: "Download admit card",
                  icon: Download,
                },
                {
                  label: "City Intimation Slip",
                  url: "https://consortiumofnlus.ac.in",
                  subtitle: "View exam city",
                  icon: MapPin,
                },
                {
                  label: "Official Notification",
                  url: "https://consortiumofnlus.ac.in",
                  subtitle: "Exam brochure PDF",
                  icon: FileText,
                },
              ].map((link, idx) => (
                <Button
                  key={idx}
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
              CLAT 2026 Exam Pattern
            </CardTitle>
          </CardHeader>

          <CardContent className="pt-6">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/50">
                  <TableHead>Section</TableHead>
                  <TableHead>Questions</TableHead>
                  <TableHead>Marks</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {[
                  { section: "English Language", questions: "30", marks: "30" },
                  { section: "Current Affairs", questions: "30", marks: "30" },
                  { section: "Legal Reasoning", questions: "30", marks: "30" },
                  { section: "Logical Reasoning", questions: "30", marks: "30" },
                  { section: "Quantitative Techniques", questions: "30", marks: "30" },
                ].map((row, idx) => (
                  <TableRow key={idx}>
                    <TableCell className="font-medium">{row.section}</TableCell>
                    <TableCell>{row.questions}</TableCell>
                    <TableCell className="text-primary font-semibold">{row.marks}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* ================= ELIGIBILITY ================= */}
        <Card>
          <CardHeader className="bg-muted/50">
            <CardTitle>CLAT Eligibility Criteria 2026</CardTitle>
          </CardHeader>

          <CardContent className="pt-6 space-y-3 text-sm text-muted-foreground">
            <div className="flex gap-2 items-start">
              <CheckCircle2 className="w-4 h-4 text-green-600 mt-1" />
              <p>Passed 10+2 or equivalent from a recognized board.</p>
            </div>
            <div className="flex gap-2 items-start">
              <CheckCircle2 className="w-4 h-4 text-green-600 mt-1" />
              <p>Minimum qualifying percentage as per NLU requirements.</p>
            </div>
          </CardContent>
        </Card>

        {/* ================= SYLLABUS ================= */}
        <Card>
          <CardHeader className="bg-muted/50">
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-primary" />
              CLAT 2026 Syllabus Overview
            </CardTitle>
          </CardHeader>

          <CardContent>
            <p className="text-sm text-muted-foreground mb-4">
              CLAT syllabus generally includes English, GK, Logical & Legal Reasoning.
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
                  { section: "English", topics: "Reading, Vocabulary, Grammar" },
                  { section: "GK", topics: "Current Affairs, Static GK" },
                  { section: "Legal Reasoning", topics: "Facts, Principles, Application" },
                  { section: "Logical Reasoning", topics: "Patterns, Sequences, Puzzles" },
                ].map((row, idx) => (
                  <TableRow key={idx}>
                    <TableCell className="font-medium">{row.section}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">{row.topics}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* ================= PREPARATION TIPS ================= */}
        <Card>
          <CardHeader className="bg-muted/50">
            <CardTitle>How to Prepare for CLAT 2026</CardTitle>
          </CardHeader>

          <CardContent>
            <Accordion type="single" collapsible>
              {[
                { title: "Practice Mock Tests", content: "Attempt as many mocks as possible weekly." },
                { title: "Read Newspapers Daily", content: "Improve comprehension & current affairs knowledge." },
                { title: "Revise Legal Principles", content: "Understand and apply law concepts repeatedly." },
              ].map((item, idx) => (
                <AccordionItem key={idx} value={`prep-${idx}`}>
                  <AccordionTrigger>{item.title}</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">{item.content}</AccordionContent>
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
      CLAT 2026 Important Dates
    </CardTitle>
  </CardHeader>

  <CardContent className="pt-6">
    <div className="grid md:grid-cols-2 gap-6">

      {/* Registration Phase */}
      <div className="p-6 bg-muted/30 rounded-lg border border-border opacity-90">
        <p className="text-sm font-semibold mb-4">
          Registration Phase
        </p>

        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Start Date:</span>
            <span className="font-medium">July 2026</span>
          </div>

          <div className="flex justify-between">
            <span className="text-muted-foreground">Last Date:</span>
            <span className="font-medium">September 2026</span>
          </div>
        </div>
      </div>

      {/* Exam & Result */}
      <div className="p-6 bg-primary/5 rounded-lg border border-primary/20">
        <p className="text-sm font-semibold text-primary mb-4">
          Exam & Result
        </p>

        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Exam Date:</span>
            <span className="font-medium">December 2026</span>
          </div>

          <div className="flex justify-between">
            <span className="text-muted-foreground">Result:</span>
            <span className="font-medium">January 2027</span>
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
              CLAT 2026 Downloads & Resources
            </CardTitle>
          </CardHeader>

          <CardContent>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: "Previous Year Papers", icon: FileText },
                { label: "Sample Questions", icon: FileText },
                { label: "Syllabus PDF", icon: BookOpen },
                { label: "Mock Tests", icon: Award },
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
         <Card className="bg-gradient-to-r from-primary to-primary/80 text-white border-0 shadow-2xl">
          <CardContent className="p-10 text-center space-y-6">
            <h3 className="text-3xl font-heading font-bold">
              Need Expert Guidance for CLAT?
            </h3>
            <p className="text-lg opacity-95 max-w-2xl mx-auto">
              Get personalized counseling from our mentors and boost your CLAT preparation.
            </p>
            <div className="flex justify-center gap-4">
              <Button size="lg" variant="secondary">
                <Users className="w-5 h-5 mr-2" />
                Book Free Counseling
              </Button>
              <Button size="lg" variant="outline" className="bg-white/10 border-white/30 text-white">
                <Download className="w-5 h-5 mr-2" />
                Download Study Plan
              </Button>
            </div>
          </CardContent>
        </Card>

      </div>
    </div>
  )
}