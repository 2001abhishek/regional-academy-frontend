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

export default function CbseBoard2026NewsPage() {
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
                            Board Exams
                        </Badge>

                        <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                            <Calendar className="w-4 h-4" />
                            <span>Jan 15, 2026</span>
                        </div>

                        <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                            <Clock className="w-4 h-4" />
                            <span>3 min read</span>
                        </div>
                    </div>

                    <h1 className="text-3xl md:text-5xl font-heading font-bold text-foreground leading-tight mb-6">
                        CBSE Board Exam 2026 Dates Announced
                    </h1>

                    <p className="text-xl text-muted-foreground leading-relaxed max-w-3xl">
                        The Central Board of Secondary Education (CBSE) has officially
                        released the <strong>Class 10 and Class 12 Board Exam 2026 timetable</strong>.
                        The examinations are scheduled to begin in March 2026.
                    </p>
                </header>

                {/* Featured Image */}
                <div className="relative w-full aspect-video md:aspect-[21/9] rounded-3xl overflow-hidden mb-12 shadow-2xl border border-border/50">
                    <Image
                        src="/news/cbse.png"
                        alt="CBSE Board Exam 2026 Timetable"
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
                            CBSE has published the official date sheet for the
                            2026 board examinations. Students of Classes 10 and 12
                            can now check subject-wise exam dates and prepare
                            accordingly.
                        </p>

                        <h2 className="flex items-center gap-3 text-foreground mt-8 mb-4 font-heading text-2xl font-bold">
                            <UserCheck className="w-6 h-6 text-primary" />
                            Exam Schedule Highlights
                        </h2>

                        <p className="text-muted-foreground">
                            As per the released timetable, the board exams will
                            commence in early March 2026 and continue through
                            April 2026. Practical examinations are expected to
                            be conducted prior to the theory exams.
                        </p>

                        <Card className="my-6 bg-primary/5 border-primary/20">
                            <CardContent className="pt-6">
                                <h4 className="font-semibold text-primary mb-2 flex items-center gap-2">
                                    <CheckCircle2 className="w-5 h-5" />
                                    Key Dates
                                </h4>
                                <ul className="space-y-2 text-sm text-muted-foreground">
                                    <li>• <strong>Date Sheet Release:</strong> January 15, 2026</li>
                                    <li>• <strong>Practical Exams:</strong> February 2026</li>
                                    <li>• <strong>Theory Exams Begin:</strong> March 2026</li>
                                    <li>• <strong>Expected Result Declaration:</strong> May 2026</li>
                                </ul>
                            </CardContent>
                        </Card>

                        <h3 className="text-xl font-bold font-heading mt-6 mb-3">
                            Important Instructions for Students
                        </h3>

                        <ul className="list-disc pl-6 space-y-2 text-muted-foreground marker:text-primary">
                            <li>Download and review the complete timetable carefully.</li>
                            <li>Focus on high-weightage subjects first.</li>
                            <li>Ensure practical files and projects are submitted on time.</li>
                            <li>Regularly check CBSE updates for any changes.</li>
                        </ul>

                        <h2 className="text-foreground mt-10 mb-4 font-heading text-2xl font-bold">
                            Admit Card & Result Expectations
                        </h2>

                        <p className="text-muted-foreground">
                            CBSE is expected to release admit cards in
                            <strong> February 2026</strong>. Schools will distribute
                            hall tickets to students prior to the commencement of exams.
                        </p>

                        <p className="text-muted-foreground mt-2">
                            Results for both Class 10 and 12 are likely to be
                            announced in <strong>May 2026</strong>.
                        </p>

                        <h2 className="flex items-center gap-3 text-foreground mt-10 mb-4 font-heading text-2xl font-bold">
                            <AlertTriangle className="w-6 h-6 text-destructive" />
                            Important Note
                        </h2>

                        <p className="text-muted-foreground">
                            Students should rely only on the official CBSE website
                            and school notifications for authentic exam updates.
                        </p>

                        <div className="mt-12 p-6 bg-muted rounded-2xl border border-border">
                            <h3 className="text-xl font-bold mb-4 font-heading">
                                Official Resources
                            </h3>

                            <div className="flex flex-wrap gap-4">
                                <Button asChild variant="outline" className="gap-2 bg-background hover:bg-background/80">
                                    <Link href="#" target="_blank">
                                        <ExternalLink className="w-4 h-4" />
                                        Visit CBSE Official Website
                                    </Link>
                                </Button>

                                <Button asChild className="gap-2 text-white bg-red-600 hover:bg-red-700">
                                    <Link href="#" target="_blank">
                                        <Share2 className="w-4 h-4" />
                                        Download Date Sheet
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
                                        title: "UPSC Civil Services 2026 Notification Released",
                                        date: "Feb 10, 2026",
                                        tag: "Government Exams"
                                    },
                                    {
                                        title: "NIRF 2026 Rankings to Be Released in April",
                                        date: "Feb 18, 2026",
                                        tag: "Rankings"
                                    },
                                    {
                                        title: "AICTE Approves 50 New Engineering Colleges",
                                        date: "Jan 30, 2026",
                                        tag: "Education Update"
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
                                    Need Academic Guidance?
                                </h4>
                                <p className="text-sm opacity-90 mb-4">
                                    Get expert help for board exam preparation.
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