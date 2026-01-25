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

export default function JeeMainPage() {
  return (
    <div className="bg-gradient-to-b from-muted/30 to-background">
      {/* Hero Section with Gradient */}
      <section className="relative bg-gradient-to-r from-primary/10 via-primary/5 to-background border-b border-border">
        <div className="container mx-auto max-w-7xl px-4 py-12 md:py-16">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div className="flex-1 space-y-6">
              <div className="space-y-3">
                <Badge className="bg-primary/10 text-primary hover:bg-primary/20 border-primary/20">
                  <Calendar className="w-3 h-3 mr-1" />
                  Session 1: Jan 21-29, 2026
                </Badge>
                <h1 className="text-4xl md:text-5xl font-heading font-bold text-foreground">
                  JEE Main 2026
                </h1>
                <p className="text-xl text-muted-foreground max-w-2xl">
                  Joint Entrance Examination (Main) - Gateway to India's Top Engineering Colleges including NITs, IIITs, and GFTIs
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <Badge variant="secondary" className="px-4 py-2">
                  <Users className="w-4 h-4 mr-2" />
                  National Level
                </Badge>
                <Badge variant="outline" className="px-4 py-2">
                  <GraduationCap className="w-4 h-4 mr-2" />
                  B.Tech / B.E / B.Arch / B.Plan
                </Badge>
                <Badge variant="outline" className="px-4 py-2">
                  <Clock className="w-4 h-4 mr-2" />
                  CBT Mode
                </Badge>
              </div>

              <div className="flex flex-wrap gap-4 pt-4">
                <Button asChild size="lg" className="gap-2">
                  <Link href="https://jeemain.nta.nic.in" target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="w-4 h-4" />
                    Apply Now (NTA Official)
                  </Link>
                </Button>
                <Button variant="outline" size="lg" className="gap-2">
                  <Download className="w-4 h-4" />
                  Download Admit Card
                </Button>
              </div>
            </div>

            {/* Quick Stats Card */}
            <Card className="lg:w-96 shadow-xl border-primary/20">
              <CardHeader className="bg-primary/5">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <AlertCircle className="w-5 h-5 text-primary" />
                  Latest Updates
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-6 space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[var(--success)] mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-sm">Admit Card Released</p>
                    <p className="text-xs text-muted-foreground">For Jan 21-29 session</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[var(--success)] mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-sm">City Slip Available</p>
                    <p className="text-xs text-muted-foreground">Check your exam city</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-destructive mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-sm">Session 2 in April</p>
                    <p className="text-xs text-muted-foreground">Registration opens soon</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <div className="container mx-auto max-w-7xl px-4 py-12 space-y-12">

        {/* Key Information Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: Users, label: "Conducting Body", value: "NTA (National Testing Agency)" },
            { icon: Clock, label: "Exam Duration", value: "3 Hours (180 Minutes)" },
            { icon: FileText, label: "Exam Mode", value: "Computer Based Test (CBT)" },
            { icon: Award, label: "Total Marks", value: "300 (Paper 1)" },
          ].map((item, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardContent className="pt-6 text-center space-y-2">
                <item.icon className="w-8 h-8 mx-auto text-primary" />
                <p className="text-xs text-muted-foreground font-medium">{item.label}</p>
                <p className="font-semibold text-sm leading-tight">{item.value}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Official Links Section */}
        <Card className="bg-gradient-to-r from-primary/5 to-primary/10 border-primary/30">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ExternalLink className="w-5 h-5" />
              Important Official Links
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-4">
              <Button asChild variant="outline" className="justify-start h-auto py-4 px-6 gap-3 hover:bg-background">
                <Link href="https://jeemain.nta.nic.in" target="_blank" rel="noopener noreferrer">
                  <div className="flex-1 text-left">
                    <p className="font-semibold">JEE Main Official Website</p>
                    <p className="text-xs text-muted-foreground">jeemain.nta.nic.in</p>
                  </div>
                  <ExternalLink className="w-4 h-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" className="justify-start h-auto py-4 px-6 gap-3 hover:bg-background">
                <Link href="https://nta.ac.in" target="_blank" rel="noopener noreferrer">
                  <div className="flex-1 text-left">
                    <p className="font-semibold">NTA Official Portal</p>
                    <p className="text-xs text-muted-foreground">nta.ac.in</p>
                  </div>
                  <ExternalLink className="w-4 h-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" className="justify-start h-auto py-4 px-6 gap-3 hover:bg-background">
                <Link href="https://jeemain.nta.nic.in" target="_blank" rel="noopener noreferrer">
                  <div className="flex-1 text-left">
                    <p className="font-semibold">Download Admit Card</p>
                    <p className="text-xs text-muted-foreground">Login to download</p>
                  </div>
                  <Download className="w-4 h-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" className="justify-start h-auto py-4 px-6 gap-3 hover:bg-background">
                <Link href="https://jeemain.nta.nic.in" target="_blank" rel="noopener noreferrer">
                  <div className="flex-1 text-left">
                    <p className="font-semibold">Check City Slip</p>
                    <p className="text-xs text-muted-foreground">View exam city</p>
                  </div>
                  <MapPin className="w-4 h-4" />
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Exam Pattern - Paper 1 (B.Tech/B.E) */}
        <Card>
          <CardHeader className="bg-muted/50">
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-primary" />
              JEE Main Exam Pattern 2026 - Paper 1 (B.Tech / B.E)
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="space-y-6">
              <div className="grid md:grid-cols-3 gap-4 p-4 bg-primary/5 rounded-lg">
                <div className="text-center">
                  <p className="text-sm text-muted-foreground mb-1">Total Questions</p>
                  <p className="text-2xl font-bold text-primary">90</p>
                  <p className="text-xs text-muted-foreground mt-1">(75 to attempt)</p>
                </div>
                <div className="text-center border-x border-border">
                  <p className="text-sm text-muted-foreground mb-1">Total Marks</p>
                  <p className="text-2xl font-bold text-primary">300</p>
                  <p className="text-xs text-muted-foreground mt-1">(100 per section)</p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-muted-foreground mb-1">Duration</p>
                  <p className="text-2xl font-bold text-primary">3 Hours</p>
                  <p className="text-xs text-muted-foreground mt-1">(180 minutes)</p>
                </div>
              </div>

              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-muted/50">
                      <TableHead className="font-semibold">Subject</TableHead>
                      <TableHead className="font-semibold">Section A (MCQs)</TableHead>
                      <TableHead className="font-semibold">Section B (NATs)</TableHead>
                      <TableHead className="font-semibold">Questions to Attempt</TableHead>
                      <TableHead className="font-semibold">Total Marks</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {[
                      { subject: "Physics", mcqs: "20", nats: "10 (5 to attempt)", toAttempt: "25", marks: "100" },
                      { subject: "Chemistry", mcqs: "20", nats: "10 (5 to attempt)", toAttempt: "25", marks: "100" },
                      { subject: "Mathematics", mcqs: "20", nats: "10 (5 to attempt)", toAttempt: "25", marks: "100" },
                    ].map((row, idx) => (
                      <TableRow key={idx} className="hover:bg-muted/50">
                        <TableCell className="font-medium">{row.subject}</TableCell>
                        <TableCell>{row.mcqs}</TableCell>
                        <TableCell>{row.nats}</TableCell>
                        <TableCell className="font-semibold">{row.toAttempt}</TableCell>
                        <TableCell className="font-semibold text-primary">{row.marks}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              <div className="grid md:grid-cols-2 gap-4 p-4 bg-muted/30 rounded-lg">
                <div>
                  <p className="font-semibold mb-2 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[var(--success)]" />
                    Marking Scheme
                  </p>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li>• +4 marks for each correct answer</li>
                    <li>• -1 mark for each incorrect answer (MCQs)</li>
                    <li>• No negative marking for NATs</li>
                  </ul>
                </div>
                <div>
                  <p className="font-semibold mb-2 flex items-center gap-2">
                    <FileText className="w-4 h-4 text-primary" />
                    Question Types
                  </p>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li>• <span className="font-medium">MCQs:</span> 4 options with single correct answer</li>
                    <li>• <span className="font-medium">NATs:</span> Numerical Answer Type (0-9999)</li>
                  </ul>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Exam Pattern - Paper 2 (B.Arch & B.Plan) */}
        <Card>
          <CardHeader className="bg-muted/50">
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-primary" />
              JEE Main Exam Pattern 2026 - Paper 2 (B.Arch & B.Plan)
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="space-y-6">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-muted/50">
                      <TableHead className="font-semibold">Paper</TableHead>
                      <TableHead className="font-semibold">Sections</TableHead>
                      <TableHead className="font-semibold">Total Marks</TableHead>
                      <TableHead className="font-semibold">Duration</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow className="hover:bg-muted/50">
                      <TableCell className="font-medium">Paper 2A (B.Arch)</TableCell>
                      <TableCell>
                        <div className="space-y-1 text-sm">
                          <div>• Mathematics (MCQs + NATs)</div>
                          <div>• Aptitude Test (MCQs + NATs)</div>
                          <div>• Drawing Test</div>
                        </div>
                      </TableCell>
                      <TableCell className="font-semibold text-primary">400</TableCell>
                      <TableCell>3 Hours</TableCell>
                    </TableRow>
                    <TableRow className="hover:bg-muted/50">
                      <TableCell className="font-medium">Paper 2B (B.Plan)</TableCell>
                      <TableCell>
                        <div className="space-y-1 text-sm">
                          <div>• Mathematics (MCQs + NATs)</div>
                          <div>• Aptitude Test (MCQs + NATs)</div>
                          <div>• Planning Based (MCQs)</div>
                        </div>
                      </TableCell>
                      <TableCell className="font-semibold text-primary">400</TableCell>
                      <TableCell>3 Hours</TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Eligibility Criteria */}
        <Card>
          <CardHeader className="bg-muted/50">
            <CardTitle>JEE Main Eligibility Criteria 2026</CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h4 className="font-semibold flex items-center gap-2">
                  <GraduationCap className="w-5 h-5 text-primary" />
                  Academic Qualifications
                </h4>
                <ul className="space-y-3 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>Passed Class 12 or equivalent examination with Physics and Mathematics as compulsory subjects</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>Chemistry/Biology/Biotechnology/Technical Vocational Subject as 3rd subject</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>Minimum 75% marks in 12th (70% for reserved categories) for NITs/IIITs admission</span>
                  </li>
                </ul>
              </div>
              <div className="space-y-4">
                <h4 className="font-semibold flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-primary" />
                  Age & Attempts
                </h4>
                <ul className="space-y-3 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>No age limit for appearing in JEE Main exam</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>Maximum 3 consecutive attempts allowed</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>Can appear in the year of passing 12th and next 2 consecutive years</span>
                  </li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Syllabus */}
        <Card>
          <CardHeader className="bg-muted/50">
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-primary" />
              JEE Main Syllabus 2026
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground mb-6">
              The JEE Main syllabus is based on NCERT curriculum for Class 11 and 12. Download detailed syllabus below:
            </p>
            <div className="grid md:grid-cols-3 gap-4">
              {[
                { subject: "Physics", topics: "Mechanics, Thermodynamics, Electrodynamics, Optics, Modern Physics" },
                { subject: "Chemistry", topics: "Physical, Organic, and Inorganic Chemistry" },
                { subject: "Mathematics", topics: "Algebra, Calculus, Coordinate Geometry, Trigonometry, Statistics" },
              ].map((item, idx) => (
                <Card key={idx} className="bg-gradient-to-br from-primary/5 to-primary/10 hover:shadow-lg transition-shadow">
                  <CardContent className="pt-6 space-y-3">
                    <h4 className="font-bold text-lg text-primary">{item.subject}</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">{item.topics}</p>
                    <Button variant="outline" size="sm" className="w-full gap-2">
                      <Download className="w-4 h-4" />
                      Download Syllabus
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Preparation Tips */}
        <Card>
          <CardHeader className="bg-muted/50">
            <CardTitle>How to Prepare for JEE Main 2026</CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <Accordion type="single" collapsible className="w-full">
              {[
                {
                  title: "Master NCERT Textbooks",
                  content: "NCERT books form the foundation of JEE Main. Focus on understanding concepts thoroughly rather than rote learning. Complete all examples and exercises from Class 11 and 12 NCERT books."
                },
                {
                  title: "Practice Mock Tests Regularly",
                  content: "Take full-length mock tests at least twice a week. This helps with time management and builds exam temperament. Analyze your performance after each test to identify weak areas."
                },
                {
                  title: "Solve Previous Year Questions",
                  content: "JEE Main often repeats question patterns. Solving PYQs from last 10-15 years helps you understand exam trends, difficulty level, and important topics."
                },
                {
                  title: "Make Effective Notes",
                  content: "Create concise notes with formulas, shortcuts, and important concepts. These notes are invaluable during last-minute revision before the exam."
                },
                {
                  title: "Stay Consistent and Healthy",
                  content: "Maintain a regular study schedule with adequate breaks. Ensure 7-8 hours of sleep, regular exercise, and healthy diet to keep your mind sharp during preparation."
                },
              ].map((item, index) => (
                <AccordionItem key={index} value={`item-${index}`}>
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
        </Card>

        {/* Important Dates */}
        <Card>
          <CardHeader className="bg-muted/50">
            <CardTitle className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-primary" />
              JEE Main 2026 Important Dates
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="p-4 bg-primary/5 rounded-lg border border-primary/20">
                  <p className="text-sm font-semibold mb-2 text-primary">Session 1 (January)</p>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Exam Dates:</span>
                      <span className="font-medium">Jan 21-29, 2026</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Result:</span>
                      <span className="font-medium">February 2026</span>
                    </div>
                  </div>
                </div>
                <div className="p-4 bg-muted/30 rounded-lg border border-border">
                  <p className="text-sm font-semibold mb-2">Session 2 (April)</p>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Exam Dates:</span>
                      <span className="font-medium">April 2026 (TBA)</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Result:</span>
                      <span className="font-medium">May 2026</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Resources */}
        <Card>
          <CardHeader className="bg-muted/50">
            <CardTitle className="flex items-center gap-2">
              <Download className="w-5 h-5 text-primary" />
              Download Resources
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: "Previous Year Papers", icon: FileText },
                { label: "Sample Papers", icon: FileText },
                { label: "Syllabus PDF", icon: BookOpen },
                { label: "Mock Test Series", icon: Award },
              ].map((item, idx) => (
                <Button key={idx} variant="outline" className="h-auto py-4 flex-col gap-2 hover:bg-primary/5 hover:border-primary">
                  <item.icon className="w-8 h-8 text-primary" />
                  <span className="text-sm font-medium">{item.label}</span>
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* CTA Section */}
        <Card className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground border-0 shadow-2xl">
          <CardContent className="p-10 text-center space-y-6">
            <div className="space-y-3">
              <h3 className="text-3xl font-heading font-bold">
                Need Expert Guidance for JEE Main?
              </h3>
              <p className="text-lg opacity-95 max-w-2xl mx-auto">
                Get personalized counseling from our expert mentors and create a winning preparation strategy
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-4">
              <Button size="lg" variant="secondary" className="gap-2 shadow-lg hover:shadow-xl">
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
