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

export default function Nirf2026NewsPage() {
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
                            Rankings
                        </Badge>

                        <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                            <Calendar className="w-4 h-4" />
                            <span>Feb 18, 2026</span>
                        </div>

                        <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                            <Clock className="w-4 h-4" />
                            <span>3 min read</span>
                        </div>
                    </div>

                    <h1 className="text-3xl md:text-5xl font-heading font-bold text-foreground leading-tight mb-6">
                        NIRF 2026 Rankings to Be Released in April
                    </h1>

                    <p className="text-xl text-muted-foreground leading-relaxed max-w-3xl">
                        The Ministry of Education is set to release the
                        <strong> NIRF 2026 Rankings</strong> in April 2026.
                        The rankings will evaluate universities and colleges
                        across multiple categories including Engineering,
                        Management, Medical, Law, and Overall institutions.
                    </p>
                </header>

                {/* Featured Image */}
                <div className="relative w-full aspect-video md:aspect-[21/9] rounded-3xl overflow-hidden mb-12 shadow-2xl border border-border/50">
                    <Image
                        src="/news/nirf.png"
                        alt="NIRF 2026 Rankings"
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
                            The National Institutional Ranking Framework (NIRF)
                            rankings play a crucial role in helping students
                            choose the right institution for higher education.
                            The 2026 edition is expected to bring updated
                            methodology insights and category refinements.
                        </p>

                        <h2 className="flex items-center gap-3 text-foreground mt-8 mb-4 font-heading text-2xl font-bold">
                            <UserCheck className="w-6 h-6 text-primary" />
                            Ranking Release Details
                        </h2>

                        <p className="text-muted-foreground">
                            The rankings will be officially released on the
                            NIRF portal in April 2026. Institutions are evaluated
                            based on parameters such as Teaching, Learning &
                            Resources (TLR), Research and Professional Practice (RP),
                            Graduation Outcomes (GO), Outreach & Inclusivity (OI),
                            and Perception.
                        </p>

                        <Card className="my-6 bg-primary/5 border-primary/20">
                            <CardContent className="pt-6">
                                <h4 className="font-semibold text-primary mb-2 flex items-center gap-2">
                                    <CheckCircle2 className="w-5 h-5" />
                                    Key Highlights
                                </h4>
                                <ul className="space-y-2 text-sm text-muted-foreground">
                                    <li>• <strong>Release Month:</strong> April 2026</li>
                                    <li>• <strong>Conducted By:</strong> Ministry of Education</li>
                                    <li>• <strong>Categories Covered:</strong> Engineering, Medical, Law, Management, Overall & more</li>
                                    <li>• <strong>Ranking Criteria:</strong> TLR, RP, GO, OI & Perception</li>
                                </ul>
                            </CardContent>
                        </Card>

                        <h3 className="text-xl font-bold font-heading mt-6 mb-3">
                            Why NIRF Rankings Matter?
                        </h3>

                        <ul className="list-disc pl-6 space-y-2 text-muted-foreground marker:text-primary">
                            <li>Helps students compare institutions objectively.</li>
                            <li>Reflects academic and research excellence.</li>
                            <li>Useful for admission and career decision-making.</li>
                            <li>Recognized nationwide for institutional credibility.</li>
                        </ul>

                        <h2 className="text-foreground mt-10 mb-4 font-heading text-2xl font-bold">
                            Expected Top Categories
                        </h2>

                        <p className="text-muted-foreground">
                            Engineering institutes like IITs, medical colleges,
                            management institutions like IIMs, and top universities
                            are expected to compete closely in the 2026 rankings.
                        </p>

                        <h2 className="flex items-center gap-3 text-foreground mt-10 mb-4 font-heading text-2xl font-bold">
                            <AlertTriangle className="w-6 h-6 text-destructive" />
                            Important Note
                        </h2>

                        <p className="text-muted-foreground">
                            Students are advised to review complete ranking
                            data on the official NIRF website and consider
                            multiple factors before making final admission decisions.
                        </p>

                        <div className="mt-12 p-6 bg-muted rounded-2xl border border-border">
                            <h3 className="text-xl font-bold mb-4 font-heading">
                                Official Resources
                            </h3>

                            <div className="flex flex-wrap gap-4">
                                <Button asChild variant="outline" className="gap-2 bg-background hover:bg-background/80">
                                    <Link href="#" target="_blank">
                                        <ExternalLink className="w-4 h-4" />
                                        Visit Official NIRF Website
                                    </Link>
                                </Button>

                                <Button asChild className="gap-2 text-white bg-red-600 hover:bg-red-700">
                                    <Link href="#" target="_blank">
                                        <Share2 className="w-4 h-4" />
                                        Download Ranking Report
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
                                        title: "CLAT 2026 Registration Window Opens",
                                        date: "Aug 01, 2026",
                                        tag: "Law"
                                    },
                                    {
                                        title: "GATE 2026 Application Form Released",
                                        date: "Aug 20, 2026",
                                        tag: "Engineering"
                                    },
                                    {
                                        title: "CUET UG 2026 Registration to Begin in March",
                                        date: "Mar 05, 2026",
                                        tag: "Admission"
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
                                    Need Admission Guidance?
                                </h4>
                                <p className="text-sm opacity-90 mb-4">
                                    Get expert help choosing the right college.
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