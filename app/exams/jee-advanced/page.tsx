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
    Users,
    Trophy,
    Target,
    BookMarked,
    ClipboardCheck
} from "lucide-react"
import Link from "next/link"

export default function JeeAdvancedPage() {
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
                                    Exam Date: May 17, 2026
                                </Badge>
                                <h1 className="text-4xl md:text-5xl font-heading font-bold text-foreground">
                                    JEE Advanced 2026
                                </h1>
                                <p className="text-xl text-muted-foreground max-w-2xl">
                                    Gateway to India's Premier IITs - The most prestigious engineering entrance examination conducted by IIT Roorkee
                                </p>
                            </div>

                            <div className="flex flex-wrap gap-3">
                                <Badge variant="secondary" className="px-4 py-2">
                                    <Trophy className="w-4 h-4 mr-2" />
                                    IIT Admissions
                                </Badge>
                                <Badge variant="outline" className="px-4 py-2">
                                    <GraduationCap className="w-4 h-4 mr-2" />
                                    B.Tech / BS / B.Arch
                                </Badge>
                                <Badge variant="outline" className="px-4 py-2">
                                    <Clock className="w-4 h-4 mr-2" />
                                    2 Papers (6 Hours)
                                </Badge>
                            </div>

                            <div className="flex flex-wrap gap-4 pt-4">
                                <Button asChild size="lg" className="gap-2">
                                    <Link href="https://jeeadv.ac.in" target="_blank" rel="noopener noreferrer">
                                        <ExternalLink className="w-4 h-4" />
                                        Register Now (Official Portal)
                                    </Link>
                                </Button>
                                <Button variant="outline" size="lg" className="gap-2">
                                    <Download className="w-4 h-4" />
                                    Download Information Brochure
                                </Button>
                            </div>
                        </div>

                        {/* Quick Stats Card */}
                        <Card className="lg:w-96 shadow-xl border-primary/20">
                            <CardHeader className="bg-primary/5">
                                <CardTitle className="flex items-center gap-2 text-lg">
                                    <AlertCircle className="w-5 h-5 text-primary" />
                                    Quick Information
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="pt-6 space-y-4">
                                <div className="flex items-start gap-3">
                                    <CheckCircle2 className="w-5 h-5 text-[var(--success)] mt-0.5 flex-shrink-0" />
                                    <div>
                                        <p className="font-medium text-sm">Conducting Body</p>
                                        <p className="text-xs text-muted-foreground">IIT Roorkee (2026)</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <CheckCircle2 className="w-5 h-5 text-[var(--success)] mt-0.5 flex-shrink-0" />
                                    <div>
                                        <p className="font-medium text-sm">Eligibility</p>
                                        <p className="text-xs text-muted-foreground">Top 2.5 lakh in JEE Main</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <AlertCircle className="w-5 h-5 text-destructive mt-0.5 flex-shrink-0" />
                                    <div>
                                        <p className="font-medium text-sm">Registration Deadline</p>
                                        <p className="text-xs text-muted-foreground">Check official website</p>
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
                        { icon: Trophy, label: "Conducted By", value: "IIT Roorkee" },
                        { icon: Users, label: "Attempts Allowed", value: "Maximum 2 Consecutive" },
                        { icon: Clock, label: "Exam Duration", value: "6 Hours (2 Papers)" },
                        { icon: FileText, label: "Exam Mode", value: "Computer Based Test" },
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
                            Important Official Links & Resources
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="grid md:grid-cols-2 gap-4">
                            <Button asChild variant="outline" className="justify-start h-auto py-4 px-6 gap-3 hover:bg-background">
                                <Link href="https://jeeadv.ac.in" target="_blank" rel="noopener noreferrer">
                                    <div className="flex-1 text-left">
                                        <p className="font-semibold">JEE Advanced Official Website</p>
                                        <p className="text-xs text-muted-foreground">jeeadv.ac.in</p>
                                    </div>
                                    <ExternalLink className="w-4 h-4" />
                                </Link>
                            </Button>
                            <Button asChild variant="outline" className="justify-start h-auto py-4 px-6 gap-3 hover:bg-background">
                                <Link href="https://josaa.nic.in" target="_blank" rel="noopener noreferrer">
                                    <div className="flex-1 text-left">
                                        <p className="font-semibold">JoSAA Counselling Portal</p>
                                        <p className="text-xs text-muted-foreground">josaa.nic.in</p>
                                    </div>
                                    <ExternalLink className="w-4 h-4" />
                                </Link>
                            </Button>
                            <Button asChild variant="outline" className="justify-start h-auto py-4 px-6 gap-3 hover:bg-background">
                                <Link href="https://jeeadv.ac.in" target="_blank" rel="noopener noreferrer">
                                    <div className="flex-1 text-left">
                                        <p className="font-semibold">Download Admit Card</p>
                                        <p className="text-xs text-muted-foreground">Login to download</p>
                                    </div>
                                    <Download className="w-4 h-4" />
                                </Link>
                            </Button>
                            <Button asChild variant="outline" className="justify-start h-auto py-4 px-6 gap-3 hover:bg-background">
                                <Link href="https://jeeadv.ac.in" target="_blank" rel="noopener noreferrer">
                                    <div className="flex-1 text-left">
                                        <p className="font-semibold">Mock Test Portal</p>
                                        <p className="text-xs text-muted-foreground">Practice online</p>
                                    </div>
                                    <ClipboardCheck className="w-4 h-4" />
                                </Link>
                            </Button>
                        </div>
                    </CardContent>
                </Card>

                {/* Exam Pattern */}
                <Card>
                    <CardHeader className="bg-muted/50">
                        <CardTitle className="flex items-center gap-2">
                            <BookOpen className="w-5 h-5 text-primary" />
                            JEE Advanced Exam Pattern 2026
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="pt-6">
                        <div className="space-y-6">
                            <div className="grid md:grid-cols-3 gap-4 p-4 bg-primary/5 rounded-lg">
                                <div className="text-center">
                                    <p className="text-sm text-muted-foreground mb-1">Number of Papers</p>
                                    <p className="text-2xl font-bold text-primary">2</p>
                                    <p className="text-xs text-muted-foreground mt-1">(Both compulsory)</p>
                                </div>
                                <div className="text-center border-x border-border">
                                    <p className="text-sm text-muted-foreground mb-1">Total Duration</p>
                                    <p className="text-2xl font-bold text-primary">6 Hours</p>
                                    <p className="text-xs text-muted-foreground mt-1">(3 hours each)</p>
                                </div>
                                <div className="text-center">
                                    <p className="text-sm text-muted-foreground mb-1">Exam Mode</p>
                                    <p className="text-2xl font-bold text-primary">CBT</p>
                                    <p className="text-xs text-muted-foreground mt-1">(Computer Based)</p>
                                </div>
                            </div>

                            <div className="overflow-x-auto">
                                <Table>
                                    <TableHeader>
                                        <TableRow className="bg-muted/50">
                                            <TableHead className="font-semibold">Paper</TableHead>
                                            <TableHead className="font-semibold">Timing</TableHead>
                                            <TableHead className="font-semibold">Subjects</TableHead>
                                            <TableHead className="font-semibold">Duration</TableHead>
                                            <TableHead className="font-semibold">Languages</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        <TableRow className="hover:bg-muted/50">
                                            <TableCell className="font-medium">Paper 1</TableCell>
                                            <TableCell>9:00 AM - 12:00 PM</TableCell>
                                            <TableCell>Physics, Chemistry, Mathematics</TableCell>
                                            <TableCell className="font-semibold">3 Hours</TableCell>
                                            <TableCell>English/Hindi</TableCell>
                                        </TableRow>
                                        <TableRow className="hover:bg-muted/50">
                                            <TableCell className="font-medium">Paper 2</TableCell>
                                            <TableCell>2:30 PM - 5:30 PM</TableCell>
                                            <TableCell>Physics, Chemistry, Mathematics</TableCell>
                                            <TableCell className="font-semibold">3 Hours</TableCell>
                                            <TableCell>English/Hindi</TableCell>
                                        </TableRow>
                                    </TableBody>
                                </Table>
                            </div>

                            <div className="grid md:grid-cols-3 gap-4 p-4 bg-muted/30 rounded-lg">
                                <div>
                                    <p className="font-semibold mb-2 flex items-center gap-2">
                                        <CheckCircle2 className="w-4 h-4 text-[var(--success)]" />
                                        Question Types
                                    </p>
                                    <ul className="space-y-1 text-sm text-muted-foreground">
                                        <li>• Multiple Choice Questions (MCQs)</li>
                                        <li>• Numerical Value Type Questions</li>
                                        <li>• Match the Following</li>
                                    </ul>
                                </div>
                                <div>
                                    <p className="font-semibold mb-2 flex items-center gap-2">
                                        <FileText className="w-4 h-4 text-primary" />
                                        Marking Scheme
                                    </p>
                                    <ul className="space-y-1 text-sm text-muted-foreground">
                                        <li>• Varies by question type</li>
                                        <li>• Negative marking applicable</li>
                                        <li>• Partial marking for some questions</li>
                                    </ul>
                                </div>
                                <div>
                                    <p className="font-semibold mb-2 flex items-center gap-2">
                                        <Target className="w-4 h-4 text-primary" />
                                        Key Features
                                    </p>
                                    <ul className="space-y-1 text-sm text-muted-foreground">
                                        <li>• Both papers compulsory</li>
                                        <li>• On-screen calculator provided</li>
                                        <li>• Scribble pad for rough work</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Eligibility Criteria */}
                <Card>
                    <CardHeader className="bg-muted/50">
                        <CardTitle>JEE Advanced Eligibility Criteria 2026</CardTitle>
                    </CardHeader>
                    <CardContent className="pt-6">
                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="space-y-4">
                                <h4 className="font-semibold flex items-center gap-2">
                                    <Target className="w-5 h-5 text-primary" />
                                    JEE Main Qualification
                                </h4>
                                <ul className="space-y-3 text-sm text-muted-foreground">
                                    <li className="flex items-start gap-2">
                                        <CheckCircle2 className="w-4 h-4 text-[var(--success)] mt-0.5 flex-shrink-0" />
                                        <span>Be among the top 2,50,000 candidates (including all categories) in JEE Main 2026</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <CheckCircle2 className="w-4 h-4 text-[var(--success)] mt-0.5 flex-shrink-0" />
                                        <span>Top 20% scorers from each board will also be eligible</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <CheckCircle2 className="w-4 h-4 text-[var(--success)] mt-0.5 flex-shrink-0" />
                                        <span>75% aggregate marks in Class 12 (or be in top 20% of their board)</span>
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
                                        <CheckCircle2 className="w-4 h-4 text-[var(--success)] mt-0.5 flex-shrink-0" />
                                        <span>No age limit for appearing in JEE Advanced</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <CheckCircle2 className="w-4 h-4 text-[var(--success)] mt-0.5 flex-shrink-0" />
                                        <span>Maximum 2 consecutive attempts allowed</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <CheckCircle2 className="w-4 h-4 text-[var(--success)] mt-0.5 flex-shrink-0" />
                                        <span>Can appear in the year of passing 12th and next year only</span>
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
                            JEE Advanced Syllabus 2026
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="pt-6">
                        <p className="text-sm text-muted-foreground mb-6">
                            JEE Advanced syllabus covers topics from Class 11 & 12. The difficulty level is significantly higher than JEE Main.
                        </p>
                        <div className="grid md:grid-cols-3 gap-4">
                            {[
                                {
                                    subject: "Physics",
                                    topics: "Mechanics, Electricity & Magnetism, Modern Physics, Thermodynamics, Optics, Waves & Oscillations"
                                },
                                {
                                    subject: "Chemistry",
                                    topics: "Physical Chemistry, Organic Chemistry, Inorganic Chemistry, Chemical Equilibrium, Electrochemistry"
                                },
                                {
                                    subject: "Mathematics",
                                    topics: "Calculus, Algebra, Trigonometry, Coordinate Geometry, Vector Algebra, Probability & Statistics"
                                },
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

                {/* Preparation Strategy */}
                <Card>
                    <CardHeader className="bg-muted/50">
                        <CardTitle>Preparation Strategy for JEE Advanced 2026</CardTitle>
                    </CardHeader>
                    <CardContent className="pt-6">
                        <Accordion type="single" collapsible className="w-full">
                            {[
                                {
                                    title: "Master JEE Main First",
                                    content: "Build a strong foundation by thoroughly preparing for JEE Main. JEE Advanced questions are more conceptual and challenging, requiring deep understanding of fundamentals."
                                },
                                {
                                    title: "Focus on Problem-Solving Skills",
                                    content: "JEE Advanced tests your ability to apply concepts in unique ways. Practice multi-concept problems, solve previous year papers, and develop analytical thinking."
                                },
                                {
                                    title: "Practice Mock Tests Regularly",
                                    content: "Take full-length mock tests in exam conditions. This helps with time management across both papers and builds stamina for the 6-hour examination."
                                },
                                {
                                    title: "Analyze Previous Year Papers",
                                    content: "Study at least 10-15 years of JEE Advanced papers. Understand question patterns, difficulty levels, and frequently tested concepts from each chapter."
                                },
                                {
                                    title: "Work on Speed and Accuracy",
                                    content: "With negative marking and limited time, accuracy is crucial. Practice timed sectional tests to improve both speed and precision in solving problems."
                                },
                                {
                                    title: "Join Test Series & Discussion Forums",
                                    content: "Enroll in quality test series from reputed coaching institutes. Participate in online forums to discuss challenging problems and learn different approaches."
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
                            JEE Advanced 2026 Important Dates
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="pt-6">
                        <div className="space-y-4">
                            <div className="overflow-x-auto">
                                <Table>
                                    <TableHeader>
                                        <TableRow className="bg-muted/50">
                                            <TableHead className="font-semibold">Event</TableHead>
                                            <TableHead className="font-semibold">Date</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {[
                                            { event: "Registration Opens", date: "April 23, 2026" },
                                            { event: "Last Date to Register", date: "To be announced" },
                                            { event: "Admit Card Release", date: "May 11-17, 2026" },
                                            { event: "Exam Date (Paper 1)", date: "May 17, 2026 (9:00 AM - 12:00 PM)" },
                                            { event: "Exam Date (Paper 2)", date: "May 17, 2026 (2:30 PM - 5:30 PM)" },
                                            { event: "Answer Key Release", date: "June 2026" },
                                            { event: "Result Declaration", date: "June 2026" },
                                        ].map((row, idx) => (
                                            <TableRow key={idx} className="hover:bg-muted/50">
                                                <TableCell className="font-medium">{row.event}</TableCell>
                                                <TableCell className="text-primary font-semibold">{row.date}</TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Resources Section */}
                <Card>
                    <CardHeader className="bg-muted/50">
                        <CardTitle className="flex items-center gap-2">
                            <Download className="w-5 h-5 text-primary" />
                            Download Study Resources
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="pt-6">
                        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                            {[
                                { label: "Previous Year Papers", icon: FileText, link: "#" },
                                { label: "Mock Test Series", icon: ClipboardCheck, link: "#" },
                                { label: "Detailed Syllabus", icon: BookMarked, link: "#" },
                                { label: "Sample Papers", icon: FileText, link: "#" },
                                { label: "Answer Keys", icon: CheckCircle2, link: "#" },
                                { label: "Cutoff Trends", icon: Trophy, link: "#" },
                                { label: "Information Brochure", icon: BookOpen, link: "#" },
                                { label: "Exam Guidelines", icon: Award, link: "#" },
                            ].map((item, idx) => (
                                <Button key={idx} asChild variant="outline" className="h-auto py-4 flex-col gap-2 hover:bg-primary/5 hover:border-primary">
                                    <Link href={item.link}>
                                        <item.icon className="w-8 h-8 text-primary" />
                                        <span className="text-sm font-medium text-center">{item.label}</span>
                                    </Link>
                                </Button>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                {/* Colleges Accepting JEE Advanced */}
                <Card>
                    <CardHeader className="bg-muted/50">
                        <CardTitle className="flex items-center gap-2">
                            <Trophy className="w-5 h-5 text-primary" />
                            Institutes Accepting JEE Advanced Scores
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="pt-6">
                        <div className="grid md:grid-cols-2 gap-6">
                            <div>
                                <h4 className="font-semibold mb-3">All IITs (Indian Institutes of Technology)</h4>
                                <ul className="space-y-2 text-sm text-muted-foreground">
                                    <li className="flex items-center gap-2">
                                        <CheckCircle2 className="w-4 h-4 text-[var(--success)]" />
                                        IIT Bombay, IIT Delhi, IIT Madras
                                    </li>
                                    <li className="flex items-center gap-2">
                                        <CheckCircle2 className="w-4 h-4 text-[var(--success)]" />
                                        IIT Kanpur, IIT Kharagpur, IIT Roorkee
                                    </li>
                                    <li className="flex items-center gap-2">
                                        <CheckCircle2 className="w-4 h-4 text-[var(--success)]" />
                                        All other IITs across India (23 IITs)
                                    </li>
                                </ul>
                            </div>
                            <div>
                                <h4 className="font-semibold mb-3">Other Premier Institutes</h4>
                                <ul className="space-y-2 text-sm text-muted-foreground">
                                    <li className="flex items-center gap-2">
                                        <CheckCircle2 className="w-4 h-4 text-[var(--success)]" />
                                        IISER (Indian Institutes of Science Education and Research)
                                    </li>
                                    <li className="flex items-center gap-2">
                                        <CheckCircle2 className="w-4 h-4 text-[var(--success)]" />
                                        RGIPT (Rajiv Gandhi Institute of Petroleum Technology)
                                    </li>
                                    <li className="flex items-center gap-2">
                                        <CheckCircle2 className="w-4 h-4 text-[var(--success)]" />
                                        IIST (Indian Institute of Space Science and Technology)
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* CTA Section */}
                <Card className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground border-0 shadow-2xl">
                    <CardContent className="p-10 text-center space-y-6">
                        <div className="space-y-3">
                            <h3 className="text-3xl font-heading font-bold">
                                Aim for IIT? We're Here to Help!
                            </h3>
                            <p className="text-lg opacity-95 max-w-2xl mx-auto">
                                Get personalized mentorship from IIT alumni and create a winning strategy for JEE Advanced
                            </p>
                        </div>
                        <div className="flex flex-wrap justify-center gap-4">
                            <Button size="lg" variant="secondary" className="gap-2 shadow-lg hover:shadow-xl">
                                <Users className="w-5 h-5" />
                                Talk to IIT Mentor
                            </Button>
                            <Button size="lg" variant="outline" className="gap-2 bg-white/10 hover:bg-white/20 border-white/30 text-white">
                                <Download className="w-5 h-5" />
                                Download Preparation Plan
                            </Button>
                        </div>
                    </CardContent>
                </Card>

            </div>
        </div>
    )
}
