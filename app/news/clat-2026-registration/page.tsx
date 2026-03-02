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

export default function Clat2026NewsPage() {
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
                            <span>Aug 01, 2026</span>
                        </div>

                        <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                            <Clock className="w-4 h-4" />
                            <span>4 min read</span>
                        </div>
                    </div>

                    <h1 className="text-3xl md:text-5xl font-heading font-bold text-foreground leading-tight mb-6">
                        CLAT 2026 Registration Window Opens
                    </h1>

                    <p className="text-xl text-muted-foreground leading-relaxed max-w-3xl">
                        The Consortium of National Law Universities (NLUs) has officially
                        opened the registration window for <strong>CLAT 2026</strong>.
                        Law aspirants seeking admission to top NLUs can now apply online.
                    </p>
                </header>

                {/* Featured Image */}
                <div className="relative w-full aspect-video md:aspect-[21/9] rounded-3xl overflow-hidden mb-12 shadow-2xl border border-border/50">
                    <Image
                        src="/news/clat.png"
                        alt="CLAT 2026 Registration"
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
                            The Common Law Admission Test (CLAT) 2026 registration
                            process has begun for undergraduate and postgraduate
                            law programs offered by National Law Universities across India.
                        </p>

                        <h2 className="flex items-center gap-3 text-foreground mt-8 mb-4 font-heading text-2xl font-bold">
                            <UserCheck className="w-6 h-6 text-primary" />
                            Registration Details
                        </h2>

                        <p className="text-muted-foreground">
                            Candidates must complete the online application form
                            through the official CLAT portal. Ensure all academic
                            and personal details are filled correctly before final submission.
                        </p>

                        <Card className="my-6 bg-primary/5 border-primary/20">
                            <CardContent className="pt-6">
                                <h4 className="font-semibold text-primary mb-2 flex items-center gap-2">
                                    <CheckCircle2 className="w-5 h-5" />
                                    Important Dates
                                </h4>
                                <ul className="space-y-2 text-sm text-muted-foreground">
                                    <li>• <strong>Registration Start Date:</strong> August 01, 2026</li>
                                    <li>• <strong>Last Date to Apply:</strong> October 2026 (Tentative)</li>
                                    <li>• <strong>Admit Card Release:</strong> November 2026</li>
                                    <li>• <strong>Exam Date:</strong> December 2026</li>
                                    <li>• <strong>Result Announcement:</strong> December 2026</li>
                                </ul>
                            </CardContent>
                        </Card>

                        <h3 className="text-xl font-bold font-heading mt-6 mb-3">
                            How to Apply?
                        </h3>

                        <ul className="list-disc pl-6 space-y-2 text-muted-foreground marker:text-primary">
                            <li>Visit the official CLAT website.</li>
                            <li>Create a new registration account.</li>
                            <li>Fill in academic and personal details.</li>
                            <li>Upload required documents and photograph.</li>
                            <li>Pay the application fee and submit the form.</li>
                        </ul>

                        <h2 className="text-foreground mt-10 mb-4 font-heading text-2xl font-bold">
                            Admit Card & Result Expectations
                        </h2>

                        <p className="text-muted-foreground">
                            The CLAT 2026 admit card is expected to be available
                            for download in <strong>November 2026</strong>, a few weeks
                            before the examination.
                        </p>

                        <p className="text-muted-foreground mt-2">
                            Results are likely to be declared in
                            <strong> December 2026</strong> shortly after the examination.
                        </p>

                        <h2 className="flex items-center gap-3 text-foreground mt-10 mb-4 font-heading text-2xl font-bold">
                            <AlertTriangle className="w-6 h-6 text-destructive" />
                            Eligibility Criteria
                        </h2>

                        <p className="text-muted-foreground">
                            Candidates must have passed Class 12 (for UG programs)
                            or completed an LL.B degree (for PG programs) from a
                            recognized institution. Minimum percentage requirements
                            may vary as per category and program.
                        </p>

                        <div className="mt-12 p-6 bg-muted rounded-2xl border border-border">
                            <h3 className="text-xl font-bold mb-4 font-heading">
                                Official Resources
                            </h3>

                            <div className="flex flex-wrap gap-4">
                                <Button asChild variant="outline" className="gap-2 bg-background hover:bg-background/80">
                                    <Link href="#" target="_blank">
                                        <ExternalLink className="w-4 h-4" />
                                        Official Website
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
                                        title: "GATE 2026 Application Form Released",
                                        date: "Aug 20, 2026",
                                        tag: "Engineering"
                                    },
                                    {
                                        title: "JEE Main 2026 Session 2 Registration Open",
                                        date: "Feb 02, 2026",
                                        tag: "Engineering"
                                    },
                                    {
                                        title: "Top NLUs Accepting CLAT Scores",
                                        date: "July 25, 2026",
                                        tag: "Law"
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
                                <h4 className="font-bold text-lg mb-2">Need CLAT Guidance?</h4>
                                <p className="text-sm opacity-90 mb-4">
                                    Get expert mentoring for CLAT preparation.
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