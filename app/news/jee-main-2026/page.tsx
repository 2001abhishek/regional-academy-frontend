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
                            <span>Jan 26, 2026</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                            <Clock className="w-4 h-4" />
                            <span>5 min read</span>
                        </div>
                    </div>

                    <h1 className="text-3xl md:text-5xl font-heading font-bold text-foreground leading-tight mb-6">
                        JEE Main 2026 Session 1: Exams Underway with New Facial Biometric Authentication
                    </h1>

                    <p className="text-xl text-muted-foreground leading-relaxed max-w-3xl">
                        NTA has introduced strict security measures including mandatory facial recognition for the January session. Exams continue till January 29th across 500+ centers.
                    </p>
                </header>

                {/* Featured Image */}
                <div className="relative w-full aspect-video md:aspect-[21/9] rounded-3xl overflow-hidden mb-12 shadow-2xl border border-border/50">
                    <Image
                        src="/news/jee-main.png"
                        alt="JEE Main 2026 Exam Hall"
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
                            The first session of the Joint Entrance Examination (JEE) Main 2026 is currently in full swing, having commenced on <strong>January 21, 2026</strong>. With over 12 lakh candidates registered, the National Testing Agency (NTA) has rolled out significant updates to ensure a fair and secure examination process.
                        </p>

                        <h2 className="flex items-center gap-3 text-foreground mt-8 mb-4 font-heading text-2xl font-bold">
                            <UserCheck className="w-6 h-6 text-primary" />
                            Biometric Authentication: What's New?
                        </h2>
                        <p className="text-muted-foreground">
                            In a major move to curb impersonation and malpractice, NTA has mandated <strong>facial biometric authentication</strong> for all candidates. This replaces the traditional process and integrates seamlessly with Aadhaar verification.
                        </p>
                        <Card className="my-6 bg-primary/5 border-primary/20">
                            <CardContent className="pt-6">
                                <h4 className="font-semibold text-primary mb-2 flex items-center gap-2">
                                    <CheckCircle2 className="w-5 h-5" />
                                    Exam Day Protocol
                                </h4>
                                <ul className="space-y-2 text-sm text-muted-foreground">
                                    <li>• Arrive at least <strong>60 minutes early</strong> for biometric checks.</li>
                                    <li>• Valid ID proof (Aadhaar Card preferred) is mandatory.</li>
                                    <li>• Facial recognition will be performed at entry and during the exam.</li>
                                    <li>• Candidates wearing masks must remove them for verification.</li>
                                </ul>
                            </CardContent>
                        </Card>

                        <h2 className="text-foreground mt-10 mb-4 font-heading text-2xl font-bold">
                            Admit Card Release Status
                        </h2>
                        <p className="text-muted-foreground">
                            NTA has released admit cards in phases to manage server load.
                        </p>
                        <ul className="list-disc pl-6 space-y-2 text-muted-foreground marker:text-primary">
                            <li><strong>Phases 1 & 2 (Jan 21-24 Exams):</strong> Released on Jan 17.</li>
                            <li><strong>Phase 3 (Jan 28-29 Exams):</strong> Released on Jan 24.</li>
                        </ul>
                        <p className="text-muted-foreground mt-4">
                            Candidates appearing for the remaining shifts must download their hall tickets immediately from the official portal. Ensure the self-declaration form is filled but <em>not signed</em> (to be signed in front of the invigilator).
                        </p>

                        <h2 className="flex items-center gap-3 text-foreground mt-10 mb-4 font-heading text-2xl font-bold">
                            <AlertTriangle className="w-6 h-6 text-destructive" />
                            Important Advisory for Candidates
                        </h2>
                        <p className="text-muted-foreground">
                            Due to stricter frisking norms, avoid wearing jewelry, metallic items, or shoes with thick soles. Electronic devices, including smartwatches, are strictly prohibited inside the hall.
                        </p>
                        <p className="text-muted-foreground mt-2">
                            For candidates in <strong>West Bengal</strong>, the January 23rd exam has been rescheduled due to Saraswati Puja celebrations. Please check your updated admit card for the revised date and venue.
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
                                <Button asChild className="gap-2 text-white">
                                    <Link href="https://jeemain.ntaonline.in" target="_blank">
                                        <UserCheck className="w-4 h-4" />
                                        Download Admit Card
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
