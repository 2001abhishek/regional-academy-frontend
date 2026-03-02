import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import {
    Calendar,
    Clock,
    ArrowLeft,
    ExternalLink,
    AlertTriangle,
    CheckCircle2,
    UserCheck,
    Share2
} from "lucide-react"

export default function Upsc2026NewsPage() {
    return (
        <div className="bg-background min-h-screen py-10 md:py-16">
            <div className="container max-w-screen-lg mx-auto px-4">

                {/* Back Button */}
                <div className="mb-8">
                    <Button
                        variant="ghost"
                        asChild
                        className="pl-0 hover:pl-2 transition-all gap-2 text-muted-foreground hover:text-primary"
                    >
                        <Link href="/">
                            <ArrowLeft className="w-4 h-4" />
                            Back to Home
                        </Link>
                    </Button>
                </div>

                {/* Article Header */}
                <header className="mb-10 text-center md:text-left">
                    <div className="flex flex-wrap items-center gap-3 mb-4 justify-center md:justify-start">
                        <Badge
                            variant="secondary"
                            className="px-3 py-1 font-medium bg-primary/10 text-primary hover:bg-primary/20"
                        >
                            Government Exams
                        </Badge>

                        <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                            <Calendar className="w-4 h-4" />
                            <span>Feb 10, 2026</span>
                        </div>

                        <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                            <Clock className="w-4 h-4" />
                            <span>5 min read</span>
                        </div>
                    </div>

                    <h1 className="text-3xl md:text-5xl font-heading font-bold text-foreground leading-tight mb-6">
                        UPSC Civil Services 2026 Notification Released
                    </h1>

                    <p className="text-xl text-muted-foreground leading-relaxed max-w-3xl">
                        The Union Public Service Commission (UPSC) has officially
                        released the <strong>Civil Services Examination 2026</strong>
                        notification. Interested candidates can apply online
                        until March 2026.
                    </p>
                </header>

                {/* Featured Image */}
                <div className="relative w-full aspect-video md:aspect-[21/9] rounded-3xl overflow-hidden mb-12 shadow-2xl border border-border/50">
                    <Image
                        src="/news/upsc.png"
                        alt="UPSC Civil Services 2026 Notification"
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
                            The Civil Services Examination (CSE) conducted by UPSC
                            is one of the most prestigious examinations in India.
                            The 2026 notification outlines important dates,
                            eligibility criteria, and application procedures.
                        </p>

                        <h2 className="flex items-center gap-3 text-foreground mt-8 mb-4 font-heading text-2xl font-bold">
                            <UserCheck className="w-6 h-6 text-primary" />
                            Application Details
                        </h2>

                        <p className="text-muted-foreground">
                            Candidates must complete the online application
                            process through the official UPSC website.
                            Ensure all personal and educational information
                            is entered accurately before submission.
                        </p>

                        <Card className="my-6 bg-primary/5 border-primary/20">
                            <CardContent className="pt-6">
                                <h4 className="font-semibold text-primary mb-2 flex items-center gap-2">
                                    <CheckCircle2 className="w-5 h-5" />
                                    Important Dates
                                </h4>
                                <ul className="space-y-2 text-sm text-muted-foreground">
                                    <li>• <strong>Notification Release:</strong> February 10, 2026</li>
                                    <li>• <strong>Last Date to Apply:</strong> March 2026</li>
                                    <li>• <strong>Preliminary Exam:</strong> June 2026 (Tentative)</li>
                                    <li>• <strong>Mains Exam:</strong> September 2026 (Tentative)</li>
                                    <li>• <strong>Final Result:</strong> Early 2027</li>
                                </ul>
                            </CardContent>
                        </Card>

                        <h3 className="text-xl font-bold font-heading mt-6 mb-3">
                            Selection Process
                        </h3>

                        <ul className="list-disc pl-6 space-y-2 text-muted-foreground marker:text-primary">
                            <li>Preliminary Examination (Objective Type)</li>
                            <li>Main Examination (Written)</li>
                            <li>Personality Test / Interview</li>
                        </ul>

                        <h2 className="text-foreground mt-10 mb-4 font-heading text-2xl font-bold">
                            Admit Card & Result Expectations
                        </h2>

                        <p className="text-muted-foreground">
                            The UPSC CSE 2026 Preliminary Admit Card is expected
                            to be released in <strong>May 2026</strong>, a few weeks
                            before the examination.
                        </p>

                        <p className="text-muted-foreground mt-2">
                            Results for the Preliminary stage are likely to be
                            declared in <strong>July 2026</strong>.
                        </p>

                        <h2 className="flex items-center gap-3 text-foreground mt-10 mb-4 font-heading text-2xl font-bold">
                            <AlertTriangle className="w-6 h-6 text-destructive" />
                            Eligibility Criteria
                        </h2>

                        <p className="text-muted-foreground">
                            Candidates must hold a bachelor's degree from a
                            recognized university. The age limit generally
                            ranges from 21 to 32 years, with relaxations
                            applicable as per government norms.
                        </p>

                        <div className="mt-12 p-6 bg-muted rounded-2xl border border-border">
                            <h3 className="text-xl font-bold mb-4 font-heading">
                                Official Resources
                            </h3>

                            <div className="flex flex-wrap gap-4">
                                <Button asChild variant="outline" className="gap-2 bg-background hover:bg-background/80">
                                    <Link href="#" target="_blank">
                                        <ExternalLink className="w-4 h-4" />
                                        Visit Official UPSC Website
                                    </Link>
                                </Button>

                                <Button asChild className="gap-2 text-white bg-red-600 hover:bg-red-700">
                                    <Link href="#" target="_blank">
                                        <Share2 className="w-4 h-4" />
                                        Download Official Notification
                                    </Link>
                                </Button>
                            </div>
                        </div>

                    </article>

                    {/* Sidebar */}
                    <aside className="space-y-8">
                        <div className="sticky top-24">

                            <h3 className="text-lg font-bold font-heading mb-4 text-foreground">
                                Related News
                            </h3>

                            <div className="flex flex-col gap-4">
                                {[
                                    {
                                        title: "NIRF 2026 Rankings to Be Released in April",
                                        date: "Feb 18, 2026",
                                        tag: "Rankings"
                                    },
                                    {
                                        title: "CLAT 2026 Registration Window Opens",
                                        date: "Aug 01, 2026",
                                        tag: "Law"
                                    },
                                    {
                                        title: "GATE 2026 Application Form Released",
                                        date: "Aug 20, 2026",
                                        tag: "Engineering"
                                    }
                                ].map((item, i) => (
                                    <div key={i} className="group cursor-pointer">
                                        <div className="flex items-center gap-2 mb-2">
                                            <Badge variant="outline" className="text-[10px] h-5 px-1.5">
                                                {item.tag}
                                            </Badge>
                                            <span className="text-xs text-muted-foreground">
                                                {item.date}
                                            </span>
                                        </div>
                                        <h4 className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-2 leading-snug">
                                            {item.title}
                                        </h4>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-8 p-6 rounded-2xl bg-gradient-to-br from-primary to-primary/80 text-primary-foreground text-center">
                                <h4 className="font-bold text-lg mb-2">
                                    Need UPSC Guidance?
                                </h4>
                                <p className="text-sm opacity-90 mb-4">
                                    Get expert mentoring for Civil Services preparation.
                                </p>
                                <Button variant="secondary" size="sm" className="w-full">
                                    Talk to Expert
                                </Button>
                            </div>

                        </div>
                    </aside>

                </div>
            </div>
        </div>
    )
}