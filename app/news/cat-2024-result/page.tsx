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
    Trophy,
    TrendingUp,
    BarChart3,
    Building2
} from "lucide-react"

export default function CatResultNewsPage() {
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
                        <Badge variant="secondary" className="px-3 py-1 font-medium bg-blue-100 text-blue-700 hover:bg-blue-200 border-blue-200">
                            MBA News
                        </Badge>
                        <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                            <Calendar className="w-4 h-4" />
                            <span>Dec 20, 2024</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                            <Clock className="w-4 h-4" />
                            <span>3 min read</span>
                        </div>
                    </div>

                    <h1 className="text-3xl md:text-5xl font-heading font-bold text-foreground leading-tight mb-6">
                        CAT 2024 Results Declared: Engineers Dominate with 13 out of 14 Toppers
                    </h1>

                    <p className="text-xl text-muted-foreground leading-relaxed max-w-3xl">
                        IIM Calcutta has released the CAT 2024 scorecards. Engineering graduates continue their streak of excellence, securing nearly all top ranks.
                    </p>
                </header>

                {/* Featured Image */}
                <div className="relative w-full aspect-video md:aspect-[21/9] rounded-3xl overflow-hidden mb-12 shadow-2xl border border-border/50 bg-muted">
                    <Image
                        src="/news/cat-exam.png"
                        alt="CAT 2024 Exam Results"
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
                            The much-awaited <strong>Common Admission Test (CAT) 2024</strong> results are finally out. Declared by the organizing institute, <strong>IIM Calcutta</strong>, on December 19, the results have once again highlighted the dominance of candidates from engineering backgrounds.
                        </p>

                        <h2 className="flex items-center gap-3 text-foreground mt-8 mb-4 font-heading text-2xl font-bold">
                            <Trophy className="w-6 h-6 text-yellow-500" />
                            Toppers & Statistics
                        </h2>
                        <p className="text-muted-foreground">
                            A total of <strong>14 candidates</strong> achieved the perfect score of <strong>100 percentile</strong> this year.
                        </p>

                        <div className="grid sm:grid-cols-2 gap-4 my-6">
                            <Card className="bg-primary/5 border-primary/20">
                                <CardContent className="pt-6 flex flex-col items-center text-center">
                                    <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mb-3 text-primary">
                                        <Trophy className="w-6 h-6" />
                                    </div>
                                    <h3 className="text-3xl font-bold text-foreground">14</h3>
                                    <p className="text-sm text-muted-foreground">100 Percentilers</p>
                                </CardContent>
                            </Card>
                            <Card className="bg-blue-50 border-blue-100 dark:bg-blue-900/20 dark:border-blue-800">
                                <CardContent className="pt-6 flex flex-col items-center text-center">
                                    <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-800 flex items-center justify-center mb-3 text-blue-600 dark:text-blue-300">
                                        <Building2 className="w-6 h-6" />
                                    </div>
                                    <h3 className="text-3xl font-bold text-foreground">13</h3>
                                    <p className="text-sm text-muted-foreground">Engineers among Toppers</p>
                                </CardContent>
                            </Card>
                        </div>

                        <p className="text-muted-foreground mt-4">
                            Notable toppers include <strong>Maruti Konduri</strong> and <strong>Vagish Nangia</strong> (a final-year student from IIT Delhi). The trend continues in the 99.99 percentile bracket as well, where 28 out of 29 candidates are engineers.
                        </p>

                        <h2 className="flex items-center gap-3 text-foreground mt-10 mb-4 font-heading text-2xl font-bold">
                            <TrendingUp className="w-6 h-6 text-primary" />
                            IIM Calcutta Placement Highlights
                        </h2>
                        <p className="text-muted-foreground">
                            Coinciding with the result declaration, IIM Calcutta also announced stellar placement figures for its 2025 batch:
                        </p>
                        <ul className="list-disc pl-6 space-y-2 text-muted-foreground marker:text-primary mt-2">
                            <li><strong>Highest Domestic CTC:</strong> ₹91.45 LPA</li>
                            <li><strong>Average CTC:</strong> ₹34.23 LPA</li>
                            <li><strong>Placement Rate:</strong> 100%</li>
                        </ul>

                        <div className="mt-12 p-6 bg-muted rounded-2xl border border-border">
                            <h3 className="text-xl font-bold mb-4 font-heading">Check Your Result</h3>
                            <p className="text-sm text-muted-foreground mb-4">
                                Download your official scorecard from the IIM CAT portal using your User ID and Password.
                            </p>
                            <div className="flex flex-wrap gap-4">
                                <Button asChild variant="default" className="gap-2">
                                    <Link href="https://iimcat.ac.in" target="_blank">
                                        <ExternalLink className="w-4 h-4" />
                                        Download Scorecard
                                    </Link>
                                </Button>
                            </div>
                        </div>
                    </article>

                    {/* Sidebar */}
                    <aside className="space-y-8">
                        <div className="sticky top-24">
                            <h3 className="text-lg font-bold font-heading mb-4 text-foreground">Related MBA News</h3>

                            <div className="flex flex-col gap-4">
                                {[
                                    {
                                        title: "XAT 2025 Admit Card Released; Exam on Jan 5",
                                        date: "Dec 20, 2024",
                                        tag: "Exam Alert"
                                    },
                                    {
                                        title: "IIM Ahmedabad Shortlist Criteria Revised for 2025-27",
                                        date: "Dec 15, 2024",
                                        tag: "Admission"
                                    },
                                    {
                                        title: "Top MBA Colleges with Low Fees & High ROI",
                                        date: "Dec 10, 2024",
                                        tag: "Guidance"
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

                            <div className="mt-8 p-6 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white text-center shadow-lg">
                                <h4 className="font-bold text-lg mb-2">MBA Counseling</h4>
                                <p className="text-sm opacity-90 mb-4">Unsure which college to apply to? Get expert advice.</p>
                                <Button variant="secondary" size="sm" className="w-full text-blue-700 font-bold hover:bg-white/90">
                                    Book Session
                                </Button>
                            </div>
                        </div>
                    </aside>

                </div>
            </div>
        </div>
    )
}
