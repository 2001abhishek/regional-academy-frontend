import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import {
    Calendar,
    Clock,
    MapPin,
    Share2,
    ArrowLeft,
    ExternalLink,
    AlertTriangle,
    CheckCircle2,
    UserCheck
} from "lucide-react"

export default function JeeMainNewsPage() {
    return (
        <div className="bg-background min-h-screen py-10 md:py-16">
            <div className="container max-w-screen-lg mx-auto px-4">

                {/* Back Button */}
                <div className="mb-8">
                    <Button variant="ghost" asChild className="pl-0 hover:pl-2 transition-all gap-2 text-muted-foreground hover:text-primary">
                        <Link href="/">
                            <ArrowLeft className="w-4 h-4" />
                            Back to Home
                        </Link>
                    </Button>
                </div>

                {/* Article Header */}
                <header className="mb-10 text-center md:text-left">
                    <div className="flex flex-wrap items-center gap-3 mb-4 justify-center md:justify-start">
                        <Badge variant="secondary" className="px-3 py-1 font-medium bg-primary/10 text-primary hover:bg-primary/20">
                            Exam Alerts
                        </Badge>
                        <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                            <Calendar className="w-4 h-4" />
                            <span>Feb 02, 2026</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                            <Clock className="w-4 h-4" />
                            <span>4 min read</span>
                        </div>
                    </div>

                    <h1 className="text-3xl md:text-5xl font-heading font-bold text-foreground leading-tight mb-6">
                        JEE Main 2026 Session 2: Registration Open from Feb 01 to Feb 25
                    </h1>

                    <p className="text-xl text-muted-foreground leading-relaxed max-w-3xl">
                        NTA has opened online applications for JEE Main 2026 Session 2. Candidates can apply from <strong>01 February to 25 February 2026</strong>. Exams are scheduled to be held between <strong>02 April and 09 April 2026</strong>.
                    </p>
                </header>

                {/* Featured Image */}
                <div className="relative w-full aspect-video md:aspect-[21/9] rounded-3xl overflow-hidden mb-12 shadow-2xl border border-border/50">
                    <Image
                        src="/news/jee-main.png"
                        alt="JEE Main 2026 Session 2"
                        fill
                        className="object-cover"
                        priority
                    />
                </div>

                {/* Main Content Layout */}
                <div className="grid md:grid-cols-[1fr_300px] gap-12">

                    {/* Article Body */}
                    <article className="prose prose-lg dark:prose-invert max-w-none">
                        <p className="lead">
                            The National Testing Agency (NTA) has officially commenced the registration process for the <strong>Joint Entrance Examination (JEE) Main 2026 Session 2</strong> starting from February 1, 2026. This session grants a second opportunity for aspirants to improve their scores or for new candidates to appear for the first time.
                        </p>

                        <h2 className="flex items-center gap-3 text-foreground mt-8 mb-4 font-heading text-2xl font-bold">
                            <UserCheck className="w-6 h-6 text-primary" />
                            Session 2 Registration Details
                        </h2>
                        <p className="text-muted-foreground">
                            The application window is open for a limited time. Candidates must complete their registration before the deadline to avoid any last-minute technical glitches.
                        </p>

                        <Card className="my-6 bg-primary/5 border-primary/20">
                            <CardContent className="pt-6">
                                <h4 className="font-semibold text-primary mb-2 flex items-center gap-2">
                                    <CheckCircle2 className="w-5 h-5" />
                                    Key Dates & Deadlines
                                </h4>
                                <ul className="space-y-2 text-sm text-muted-foreground">
                                    <li>• <strong>Application Start Date:</strong> 01 February 2026</li>
                                    <li>• <strong>Submission Deadline:</strong> 25 February 2026 (up to 09:00 PM)</li>
                                    <li>• <strong>Fee Payment Deadline:</strong> 25 February 2026 (up to 11:50 PM)</li>
                                    <li>• <strong>Exam Dates:</strong> 02, 03, 04, 05, 06, 07, 08, and 09 April 2026 (Tentative)</li>
                                </ul>
                            </CardContent>
                        </Card>

                        <h3 className="text-xl font-bold font-heading mt-6 mb-3">How to Apply?</h3>
                        <ul className="list-disc pl-6 space-y-2 text-muted-foreground marker:text-primary">
                            <li><strong>Existing Candidates (Session 1):</strong> Can log in with their Session 1 Application Number and Password. They only need to choose the paper, medium, State code of eligibility, cities for Session 2, and pay the examination fees.</li>
                            <li><strong>New Candidates:</strong> Must register afresh using their basic details and generate a new Application Number.</li>
                        </ul>

                        <h2 className="text-foreground mt-10 mb-4 font-heading text-2xl font-bold">
                            Admit Card & Result Expectations
                        </h2>
                        <p className="text-muted-foreground">
                            The City Intimation Slip is expected to be released by the <strong>second week of March 2026</strong>, while Admit Cards will typically be available for download <strong>3-4 days before the actual date of examination</strong> (approx. March 30, 2026).
                        </p>
                        <p className="text-muted-foreground mt-2">
                            The NTA plans to declare the results for Session 2 tentatively by <strong>April 12, 2026</strong>.
                        </p>

                        <h2 className="flex items-center gap-3 text-foreground mt-10 mb-4 font-heading text-2xl font-bold">
                            <AlertTriangle className="w-6 h-6 text-destructive" />
                            Eligibility Criteria
                        </h2>
                        <p className="text-muted-foreground">
                            Candidates who have passed the Class 12/equivalent examination in <strong>2024, 2025</strong>, or are appearing in <strong>2026</strong> irrespective of their age are eligible to appear in JEE (Main) - 2026. There is no age limit for the candidates.
                        </p>

                        <div className="mt-12 p-6 bg-muted rounded-2xl border border-border">
                            <h3 className="text-xl font-bold mb-4 font-heading">Official Resources</h3>
                            <div className="flex flex-wrap gap-4">
                                <Button asChild variant="outline" className="gap-2 bg-background hover:bg-background/80">
                                    <Link href="https://jeemain.nta.nic.in" target="_blank">
                                        <ExternalLink className="w-4 h-4" />
                                        Official Website
                                    </Link>
                                </Button>
                                <Button asChild className="gap-2 text-white bg-red-600 hover:bg-red-700">
                                    <Link href="https://cdnbbsr.s3waas.gov.in/s3f8e59f4b2fe7c5705bf878bbd494ccdf/uploads/2026/02/20260201612425163.pdf" target="_blank">
                                        <Share2 className="w-4 h-4" />
                                        Download Official Notice
                                    </Link>
                                </Button>
                            </div>
                        </div>
                    </article>

                    {/* Sidebar */}
                    <aside className="space-y-8">
                        <div className="sticky top-24">
                            <h3 className="text-lg font-bold font-heading mb-4 text-foreground">Related News</h3>

                            <div className="flex flex-col gap-4">
                                {[
                                    {
                                        title: "NEET UG 2026 Notification Expected Next Week",
                                        date: "Jan 24, 2026",
                                        tag: "Medical"
                                    },
                                    {
                                        title: "Top 10 Engineering Colleges Accepting JEE Main Scores",
                                        date: "Jan 20, 2026",
                                        tag: "Admission"
                                    },
                                    {
                                        title: "JEE Advanced 2026 Syllabus Released by IIT Roorkee",
                                        date: "Jan 18, 2026",
                                        tag: "IIT JEE"
                                    }
                                ].map((item, i) => (
                                    <div key={i} className="group cursor-pointer">
                                        <div className="flex items-center gap-2 mb-2">
                                            <Badge variant="outline" className="text-[10px] h-5 px-1.5">{item.tag}</Badge>
                                            <span className="text-xs text-muted-foreground">{item.date}</span>
                                        </div>
                                        <h4 className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-2 leading-snug">
                                            {item.title}
                                        </h4>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-8 p-6 rounded-2xl bg-gradient-to-br from-primary to-primary/80 text-primary-foreground text-center">
                                <h4 className="font-bold text-lg mb-2">Need Exam Help?</h4>
                                <p className="text-sm opacity-90 mb-4">Get personalized mentoring for your JEE preparation.</p>
                                <Button variant="secondary" size="sm" className="w-full">
                                    Talk to Mentor
                                </Button>
                            </div>
                        </div>
                    </aside>

                </div>
            </div>
        </div>
    )
}
