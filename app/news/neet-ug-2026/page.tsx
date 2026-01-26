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
    CheckCircle2,
    Stethoscope,
    Info
} from "lucide-react"

export default function NeetUgNewsPage() {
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
                        <Badge variant="secondary" className="px-3 py-1 font-medium bg-green-100 text-green-700 hover:bg-green-200 border-green-200">
                            Medical Entrance
                        </Badge>
                        <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                            <Calendar className="w-4 h-4" />
                            <span>Jan 26, 2026</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                            <Clock className="w-4 h-4" />
                            <span>4 min read</span>
                        </div>
                    </div>

                    <h1 className="text-3xl md:text-5xl font-heading font-bold text-foreground leading-tight mb-6">
                        NEET UG 2026 Tentatively Scheduled for May 3rd; Notification Expected Soon
                    </h1>

                    <p className="text-xl text-muted-foreground leading-relaxed max-w-3xl">
                        National Testing Agency (NTA) is gearing up to conduct the country's single largest medical entrance exam. Here's everything you need to know about dates, eligibility, and pattern.
                    </p>
                </header>

                {/* Featured Image */}
                <div className="relative w-full aspect-video md:aspect-[21/9] rounded-3xl overflow-hidden mb-12 shadow-2xl border border-border/50 bg-muted">
                    <Image
                        src="/news/neet-ug.png"
                        alt="NEET UG 2026 Preparation"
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
                            The buzz around <strong>NEET UG 2026</strong> has begun. While the official calendar is yet to be released, sources suggest the exam will likely be conducted on <strong>May 3, 2026 (Sunday)</strong>. This aligns with the NTA's tradition of holding the exam on the first Sunday of May.
                        </p>

                        <h2 className="flex items-center gap-3 text-foreground mt-8 mb-4 font-heading text-2xl font-bold">
                            <Calendar className="w-6 h-6 text-primary" />
                            Key Tentative Dates
                        </h2>
                        <div className="overflow-hidden rounded-xl border border-border">
                            <table className="w-full text-sm text-left">
                                <thead className="bg-muted text-muted-foreground font-semibold">
                                    <tr>
                                        <th className="px-4 py-3">Event</th>
                                        <th className="px-4 py-3">Tentative Timeline</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-border">
                                    <tr className="bg-card">
                                        <td className="px-4 py-3 font-medium">Official Notification</td>
                                        <td className="px-4 py-3">February 2026 (1st Week)</td>
                                    </tr>
                                    <tr className="bg-card">
                                        <td className="px-4 py-3 font-medium">Application Start</td>
                                        <td className="px-4 py-3">February 2026 (2nd Week)</td>
                                    </tr>
                                    <tr className="bg-card">
                                        <td className="px-4 py-3 font-medium">Admit Card Release</td>
                                        <td className="px-4 py-3">April 2026 (Last Week)</td>
                                    </tr>
                                    <tr className="bg-primary/5">
                                        <td className="px-4 py-3 font-bold text-primary">Exam Date</td>
                                        <td className="px-4 py-3 font-bold text-primary">May 3, 2026</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        <h2 className="flex items-center gap-3 text-foreground mt-10 mb-4 font-heading text-2xl font-bold">
                            <Stethoscope className="w-6 h-6 text-primary" />
                            Eligibility Criteria at a Glance
                        </h2>
                        <p className="text-muted-foreground">
                            Before applying, ensure you meet the mandatory requirements:
                        </p>
                        <ul className="list-none space-y-3 pl-0 text-muted-foreground mt-4">
                            <li className="flex items-start gap-3">
                                <CheckCircle2 className="w-5 h-5 text-[var(--success)] mt-1 flex-shrink-0" />
                                <span><strong>Age Limit:</strong> Completed 17 years by Dec 31, 2026. No upper age limit.</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <CheckCircle2 className="w-5 h-5 text-[var(--success)] mt-1 flex-shrink-0" />
                                <span><strong>Qualification:</strong> Passed Class 12 with PCB and English.</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <CheckCircle2 className="w-5 h-5 text-[var(--success)] mt-1 flex-shrink-0" />
                                <span><strong>Minimum Marks:</strong> 50% aggregate in PCB (General), 40% (Reserved).</span>
                            </li>
                        </ul>

                        <Card className="my-8 bg-muted border-border">
                            <CardContent className="pt-6">
                                <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                                    <Info className="w-5 h-5 text-blue-500" />
                                    Application Fees (Expected)
                                </h4>
                                <p className="text-sm text-muted-foreground">
                                    ~₹1700 for General, ~₹1600 for OBC/EWS, and ~₹1000 for SC/ST/PwD candidates.
                                </p>
                            </CardContent>
                        </Card>

                        <div className="mt-12 p-6 bg-muted rounded-2xl border border-border">
                            <h3 className="text-xl font-bold mb-4 font-heading">Official Resources</h3>
                            <div className="flex flex-wrap gap-4">
                                <Button asChild variant="outline" className="gap-2 bg-background hover:bg-background/80">
                                    <Link href="https://neet.nta.nic.in" target="_blank">
                                        <ExternalLink className="w-4 h-4" />
                                        NEET Official Website
                                    </Link>
                                </Button>
                                <Button asChild className="gap-2 text-white">
                                    <Link href="https://nmc.org.in" target="_blank">
                                        <Stethoscope className="w-4 h-4" />
                                        NMC Portal
                                    </Link>
                                </Button>
                            </div>
                        </div>
                    </article>

                    {/* Sidebar */}
                    <aside className="space-y-8">
                        <div className="sticky top-24">
                            <h3 className="text-lg font-bold font-heading mb-4 text-foreground">Latest Updates</h3>

                            <div className="flex flex-col gap-4">
                                {[
                                    {
                                        title: "NEET SS 2025 Counseling Schedule Revised",
                                        date: "Jan 22, 2026",
                                        tag: "PG Medical"
                                    },
                                    {
                                        title: "Top Medical Colleges in India: NIRF 2025 Rankings",
                                        date: "Jan 15, 2026",
                                        tag: "Colleges"
                                    },
                                    {
                                        title: "New Govt Medical Colleges Approved in UP & Bihar",
                                        date: "Jan 10, 2026",
                                        tag: "Education"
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

                            <div className="mt-8 p-6 rounded-2xl bg-gradient-to-br from-green-600 to-emerald-600 text-white text-center shadow-lg">
                                <h4 className="font-bold text-lg mb-2">Crack NEET 2026!</h4>
                                <p className="text-sm opacity-90 mb-4">Join our intensive crash course with expert faculty.</p>
                                <Button variant="secondary" size="sm" className="w-full text-green-700 font-bold hover:bg-white/90">
                                    View Course Details
                                </Button>
                            </div>
                        </div>
                    </aside>

                </div>
            </div>
        </div>
    )
}
