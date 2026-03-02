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

export default function NeetEligibility2026NewsPage() {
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
                            Medical Updates
                        </Badge>

                        <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                            <Calendar className="w-4 h-4" />
                            <span>Feb 05, 2026</span>
                        </div>

                        <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                            <Clock className="w-4 h-4" />
                            <span>4 min read</span>
                        </div>
                    </div>

                    <h1 className="text-3xl md:text-5xl font-heading font-bold text-foreground leading-tight mb-6">
                        NMC Updates NEET 2026 Eligibility Criteria
                    </h1>

                    <p className="text-xl text-muted-foreground leading-relaxed max-w-3xl">
                        The National Medical Commission (NMC) has revised the 
                        <strong> eligibility criteria for NEET UG 2026</strong>. 
                        Aspirants planning to appear for the medical entrance exam 
                        should carefully review the updated norms.
                    </p>
                </header>

                {/* Featured Image */}
                <div className="relative w-full aspect-video md:aspect-[21/9] rounded-3xl overflow-hidden mb-12 shadow-2xl border border-border/50">
                    <Image
                        src="/news/nmc.png"
                        alt="NEET 2026 Eligibility Update"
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
                            NEET UG is the single entrance examination for admission 
                            to MBBS, BDS, and other undergraduate medical programs 
                            across India. The updated eligibility criteria aim to 
                            standardize academic qualifications and ensure transparency.
                        </p>

                        <h2 className="flex items-center gap-3 text-foreground mt-8 mb-4 font-heading text-2xl font-bold">
                            <UserCheck className="w-6 h-6 text-primary" />
                            Updated Eligibility Details
                        </h2>

                        <p className="text-muted-foreground">
                            As per the latest notification, candidates must meet 
                            specific academic requirements in Physics, Chemistry, 
                            and Biology at the Class 12 level. The changes may 
                            also clarify minimum qualifying marks and documentation requirements.
                        </p>

                        <Card className="my-6 bg-primary/5 border-primary/20">
                            <CardContent className="pt-6">
                                <h4 className="font-semibold text-primary mb-2 flex items-center gap-2">
                                    <CheckCircle2 className="w-5 h-5" />
                                    Key Eligibility Points
                                </h4>
                                <ul className="space-y-2 text-sm text-muted-foreground">
                                    <li>• <strong>Minimum Qualification:</strong> 10+2 with PCB subjects</li>
                                    <li>• <strong>Minimum Age:</strong> 17 years as of 31 December 2026</li>
                                    <li>• <strong>Minimum Marks:</strong> As per category-wise criteria</li>
                                    <li>• <strong>Nationality:</strong> Indian & eligible foreign nationals</li>
                                </ul>
                            </CardContent>
                        </Card>

                        <h3 className="text-xl font-bold font-heading mt-6 mb-3">
                            Why the Update Matters
                        </h3>

                        <ul className="list-disc pl-6 space-y-2 text-muted-foreground marker:text-primary">
                            <li>Ensures uniform admission standards nationwide.</li>
                            <li>Clarifies academic requirements for applicants.</li>
                            <li>Helps avoid confusion during the application process.</li>
                            <li>Improves transparency in medical admissions.</li>
                        </ul>

                        <h2 className="text-foreground mt-10 mb-4 font-heading text-2xl font-bold">
                            NEET 2026 Application & Exam Timeline
                        </h2>

                        <p className="text-muted-foreground">
                            The NEET 2026 application form is expected to be released 
                            in the first quarter of 2026. The examination is 
                            tentatively scheduled for May 2026.
                        </p>

                        <h2 className="flex items-center gap-3 text-foreground mt-10 mb-4 font-heading text-2xl font-bold">
                            <AlertTriangle className="w-6 h-6 text-destructive" />
                            Important Note
                        </h2>

                        <p className="text-muted-foreground">
                            Candidates are advised to refer only to the official 
                            NMC and NTA websites for authentic and updated 
                            eligibility information before applying.
                        </p>

                        <div className="mt-12 p-6 bg-muted rounded-2xl border border-border">
                            <h3 className="text-xl font-bold mb-4 font-heading">
                                Official Resources
                            </h3>

                            <div className="flex flex-wrap gap-4">
                                <Button asChild variant="outline" className="gap-2 bg-background hover:bg-background/80">
                                    <Link href="#" target="_blank">
                                        <ExternalLink className="w-4 h-4" />
                                        Visit Official Website
                                    </Link>
                                </Button>

                                <Button asChild className="gap-2 text-white bg-red-600 hover:bg-red-700">
                                    <Link href="#" target="_blank">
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

                            <h3 className="text-lg font-bold font-heading mb-4 text-foreground">
                                Related News
                            </h3>

                            <div className="flex flex-col gap-4">
                                {[
                                    {
                                        title: "CBSE Board Exam 2026 Dates Announced",
                                        date: "Jan 15, 2026",
                                        tag: "Board Exams"
                                    },
                                    {
                                        title: "UPSC Civil Services 2026 Notification Released",
                                        date: "Feb 10, 2026",
                                        tag: "Government Exams"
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
                                    Need NEET Guidance?
                                </h4>
                                <p className="text-sm opacity-90 mb-4">
                                    Get expert support for medical entrance preparation.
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