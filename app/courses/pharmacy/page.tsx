import Image from "next/image"
import { Metadata } from "next"
import { ArrowRight, Globe, MapPin, GraduationCap, TrendingUp, DollarSign, BookOpen, FlaskConical, Building2, Heart, Pill, Microscope, ShieldCheck, Stethoscope, Leaf, Beaker, BriefcaseMedical } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export const metadata: Metadata = {
    title: "Pharmacy | Regional Academy",
    description: "Explore the vast field of Pharmacy, opportunities in India and abroad, top specializations, and best colleges.",
}

const specializations = [
    {
        title: "Clinical Pharmacy",
        description: "Work directly with patients and healthcare teams to optimize drug therapy, monitor outcomes, and ensure safe medication use.",
        icon: "/courses/pharmacy/clinical.svg",
        isSvg: true,
    },
    {
        title: "Pharmaceutical Chemistry",
        description: "Design and synthesize new drug molecules, analyse chemical properties and develop life-saving medicines from scratch.",
        icon: "/courses/pharmacy/chemistry.svg",
        isSvg: true,
    },
    {
        title: "Pharmacology",
        description: "Study how drugs interact with biological systems — understanding mechanisms, effects, and the science behind every medicine.",
        icon: "/courses/pharmacy/pharmacology.svg",
        isSvg: true,
    },
    {
        title: "Pharmaceutics",
        description: "Develop drug formulations and delivery systems — from tablets and capsules to cutting-edge nanoparticle carriers.",
        icon: "/courses/pharmacy/pharmaceutics.svg",
        isSvg: true,
    },
    {
        title: "Hospital Pharmacy",
        description: "Manage medication services within hospitals, collaborate with medical staff, and ensure patient safety at every step.",
        icon: "/courses/pharmacy/hospital.svg",
        isSvg: true,
    },
    {
        title: "Industrial Pharmacy",
        description: "Drive large-scale drug manufacturing, quality assurance, and regulatory affairs in the pharmaceutical industry.",
        icon: "/courses/pharmacy/Industrial.svg",
        isSvg: true,
    },
    {
        title: "Drug Regulatory Affairs",
        description: "Navigate complex global regulatory frameworks to bring new drugs safely to market and protect public health.",
        icon: ShieldCheck,
        isSvg: false,
    },
    {
        title: "Pharmacognosy",
        description: "Explore medicinal plants and natural products as sources for novel therapeutic compounds and herbal medicines.",
        icon: Leaf,
        isSvg: false,
    },
]

const topCollegesIndia = [
    "Jamia Hamdard, New Delhi",
    "Manipal College of Pharmaceutical Sciences",
    "JSS College of Pharmacy, Ooty",
    "PSG College of Pharmacy, Coimbatore",
    "Bombay College of Pharmacy, Mumbai",
    "Amrita School of Pharmacy, Kochi",
    "Institute of Chemical Technology, Mumbai",
    "NIPER Hyderabad",
    "KLE College of Pharmacy, Belgaum",
    "VIT School of Pharmaceutical Sciences",
]

const topCollegesWorld = [
    "University of California San Francisco (UCSF), USA",
    "University of North Carolina at Chapel Hill, USA",
    "University College London (UCL), UK",
    "Monash University, Australia",
    "University of Toronto, Canada",
    "Utrecht University, Netherlands",
    "Uppsala University, Sweden",
    "King's College London, UK",
]

export default function PharmacyPage() {
    return (
        <main className="min-h-screen bg-background">
            {/* Hero Section */}
            <section className="relative py-20 md:py-32 overflow-hidden bg-emerald-50/60 dark:bg-emerald-950/20">
                <div className="absolute inset-0 bg-grid-black/[0.02] -z-10" />
                {/* Subtle decorative pill shapes */}
                <div className="absolute top-16 left-8 w-20 h-8 rounded-full bg-emerald-200/40 rotate-45 -z-10 hidden md:block" />
                <div className="absolute bottom-24 right-12 w-32 h-10 rounded-full bg-teal-200/30 -rotate-12 -z-10 hidden md:block" />
                <div className="absolute top-1/2 left-4 w-12 h-5 rounded-full bg-green-300/30 rotate-12 -z-10 hidden md:block" />

                <div className="container px-4 md:px-6 mx-auto">
                    <div className="flex flex-col items-center text-center max-w-3xl mx-auto space-y-6">
                        <Badge variant="outline" className="px-4 py-1.5 text-sm border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 rounded-full">
                            Pharmacy Futures
                        </Badge>
                        <h1 className="text-4xl md:text-6xl font-heading font-bold tracking-tight text-foreground">
                            The Guardians of <span className="text-emerald-600 dark:text-emerald-400">Healthcare</span>
                        </h1>
                        <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                            Pharmacy is not just about dispensing medicines; it's about safeguarding lives. From molecules that heal to policies that protect, pharmacists are at the heart of global health.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 pt-4">
                            <Button size="lg" className="rounded-full px-8 bg-emerald-600 hover:bg-emerald-700 text-white">
                                Explore Courses <ArrowRight className="ml-2 h-4 w-4" />
                            </Button>
                            <Button size="lg" variant="outline" className="rounded-full px-8 border-emerald-500/40 hover:bg-emerald-50">
                                Get Counseling
                            </Button>
                        </div>
                    </div>
                </div>
            </section>

            {/* About Pharmacy */}
            <section className="py-16 md:py-24">
                <div className="container px-4 md:px-6 mx-auto">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div className="space-y-6">
                            <h2 className="text-3xl md:text-4xl font-heading font-bold">What is Pharmacy?</h2>
                            <div className="space-y-4 text-muted-foreground text-lg leading-relaxed">
                                <p>
                                    Pharmacy is the science and practice of discovering, producing, preparing, dispensing, reviewing, and monitoring medications. It bridges the gap between medical science and patients, ensuring treatments are safe, effective, and accessible.
                                </p>
                                <p>
                                    In the 21st century, pharmacy has evolved far beyond the counter. It now encompasses drug discovery through AI, personalised medicine, biopharmaceuticals, and global health policy. It is a field for the compassionate, the scientific, and the impact-driven.
                                </p>
                            </div>
                            <div className="flex flex-wrap gap-4 pt-2">
                                <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                                    <div className="h-2 w-2 rounded-full bg-emerald-500" />
                                    Patient Care
                                </div>
                                <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                                    <div className="h-2 w-2 rounded-full bg-emerald-500" />
                                    Drug Science
                                </div>
                                <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                                    <div className="h-2 w-2 rounded-full bg-emerald-500" />
                                    Public Health
                                </div>
                            </div>
                        </div>
                        <div className="relative h-[400px] w-full rounded-2xl overflow-hidden bg-muted shadow-2xl skew-y-1">
                            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500 to-teal-800 flex items-center justify-center p-8">
                                <Pill className="text-white/15 w-64 h-64" />
                                <div className="absolute inset-0 bg-black/10 backdrop-blur-[1px]" />
                                <div className="relative z-10 text-white text-center">
                                    <p className="text-5xl font-bold">85,000+</p>
                                    <p className="text-xl opacity-80">Pharmacists Registered in India Annually</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Scope & Opportunities */}
            <section className="py-16 bg-muted/30">
                <div className="container px-4 md:px-6 mx-auto">
                    <div className="text-center max-w-2xl mx-auto mb-16">
                        <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">Global Scope & Opportunities</h2>
                        <p className="text-muted-foreground">
                            The demand for skilled pharmacists and pharmaceutical professionals is growing worldwide. Whether you stay in India or explore global markets, the opportunities are immense.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8">
                        {/* India Opportunities */}
                        <Card className="border-emerald-500/10 shadow-lg hover:shadow-xl transition-all duration-300">
                            <CardHeader>
                                <div className="w-12 h-12 rounded-lg bg-orange-100 flex items-center justify-center mb-4 text-orange-600">
                                    <MapPin className="w-6 h-6" />
                                </div>
                                <CardTitle className="text-2xl font-bold">Opportunities in India</CardTitle>
                                <CardDescription>The World's Largest Pharma Supplier</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <ul className="space-y-3">
                                    <li className="flex gap-3 items-start">
                                        <TrendingUp className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                                        <span className="text-muted-foreground">Booming demand in <strong>Generic Drug Manufacturing, Biotech</strong>, and <strong>Pharmaceutical R&amp;D</strong>.</span>
                                    </li>
                                    <li className="flex gap-3 items-start">
                                        <Building2 className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                                        <span className="text-muted-foreground">Expanding hospital networks and retail pharmacy chains creating thousands of <strong>Clinical</strong> and <strong>Community</strong> roles.</span>
                                    </li>
                                    <li className="flex gap-3 items-start">
                                        <DollarSign className="w-5 h-5 text-yellow-500 shrink-0 mt-0.5" />
                                        <span className="text-muted-foreground">Competitive starting salaries in <strong>Pharma Industry</strong> roles (₹4–15 LPA for top tier grads).</span>
                                    </li>
                                </ul>
                            </CardContent>
                        </Card>

                        {/* Worldwide Opportunities */}
                        <Card className="border-emerald-500/10 shadow-lg hover:shadow-xl transition-all duration-300">
                            <CardHeader>
                                <div className="w-12 h-12 rounded-lg bg-emerald-100 flex items-center justify-center mb-4 text-emerald-600">
                                    <Globe className="w-6 h-6" />
                                </div>
                                <CardTitle className="text-2xl font-bold">Opportunities Worldwide</CardTitle>
                                <CardDescription>Innovation &amp; Research Leaders</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <ul className="space-y-3">
                                    <li className="flex gap-3 items-start">
                                        <BookOpen className="w-5 h-5 text-purple-500 shrink-0 mt-0.5" />
                                        <span className="text-muted-foreground">Leading pharmaceutical R&amp;D hubs in <strong>USA, Germany, and Switzerland</strong> for drug innovation.</span>
                                    </li>
                                    <li className="flex gap-3 items-start">
                                        <Heart className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                                        <span className="text-muted-foreground">Explosive growth in <strong>Personalised Medicine</strong> and <strong>mRNA Therapeutics</strong> across Europe and North America.</span>
                                    </li>
                                    <li className="flex gap-3 items-start">
                                        <DollarSign className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                                        <span className="text-muted-foreground">High earning potential with global median wages exceeding <strong>$128,000/year</strong> for clinical pharmacists in the USA.</span>
                                    </li>
                                </ul>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </section>

            {/* Specializations */}
            <section className="py-20 md:py-32">
                <div className="container px-4 md:px-6 mx-auto">
                    <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-16">
                        <div className="max-w-2xl">
                            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">Pharmacy Specializations</h2>
                            <p className="text-muted-foreground text-lg">
                                Discover the diverse branches that heal our world. Each field offers unique challenges and global opportunities.
                            </p>
                        </div>
                        <Button variant="outline">View All Courses</Button>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {specializations.map((spec, index) => (
                            <Card key={index} className="group flex flex-col sm:flex-row overflow-hidden border-muted hover:border-emerald-500/50 transition-all duration-300 hover:shadow-lg h-full">
                                {/* Image Section */}
                                <div className="w-full sm:w-2/5 min-h-[200px] sm:min-h-full bg-emerald-50/50 dark:bg-emerald-950/20 relative flex items-center justify-center p-6 group-hover:bg-emerald-50 dark:group-hover:bg-emerald-950/30 transition-colors">
                                    {spec.isSvg ? (
                                        <div className="relative w-full h-40 sm:h-full">
                                            <Image
                                                src={spec.icon as string}
                                                alt={spec.title}
                                                fill
                                                className="object-contain p-2 transition-transform duration-500 group-hover:scale-105"
                                            />
                                        </div>
                                    ) : (
                                        // @ts-ignore
                                        <spec.icon className="w-24 h-24 text-emerald-600/70 group-hover:text-emerald-600 transition-colors duration-300" strokeWidth={1} />
                                    )}
                                </div>

                                {/* Content Section */}
                                <div className="flex px-6 py-8 sm:w-3/5 flex-col justify-center">
                                    <CardHeader className="p-0 mb-4">
                                        <CardTitle className="text-2xl font-bold group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                                            {spec.title}
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent className="p-0 space-y-6">
                                        <p className="text-muted-foreground leading-relaxed">
                                            {spec.description}
                                        </p>
                                        <div className="flex items-center text-sm font-semibold text-emerald-600 dark:text-emerald-400 hover:underline cursor-pointer group/link">
                                            Explore {spec.title.split(' ')[0]}
                                            <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover/link:translate-x-1" />
                                        </div>
                                    </CardContent>
                                </div>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* Top Colleges */}
            <section className="py-20 bg-emerald-700 text-white relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1563213126-a4273aed2016?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-10 mix-blend-overlay" />
                <div className="container px-4 md:px-6 mx-auto relative z-10">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-5xl font-heading font-bold mb-6">World-Class Education</h2>
                        <p className="text-white/80 max-w-2xl mx-auto text-lg">
                            Unlock your potential at the world's most prestigious pharmacy and pharmaceutical sciences institutions.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-12 lg:gap-24">
                        {/* India List */}
                        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20">
                            <div className="flex items-center gap-3 mb-8">
                                <div className="p-3 bg-white/20 rounded-lg">
                                    <span className="text-2xl">🇮🇳</span>
                                </div>
                                <h3 className="text-2xl font-bold">Top Colleges in India</h3>
                            </div>
                            <ul className="grid gap-3">
                                {topCollegesIndia.map((college, idx) => (
                                    <li key={idx} className="flex items-center gap-3 text-lg font-medium">
                                        <div className="h-1.5 w-1.5 rounded-full bg-white/80" />
                                        {college}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* World List */}
                        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20">
                            <div className="flex items-center gap-3 mb-8">
                                <div className="p-3 bg-white/20 rounded-lg">
                                    <span className="text-2xl">🌍</span>
                                </div>
                                <h3 className="text-2xl font-bold">Top Colleges Worldwide</h3>
                            </div>
                            <ul className="grid gap-3">
                                {topCollegesWorld.map((college, idx) => (
                                    <li key={idx} className="flex items-center gap-3 text-lg font-medium">
                                        <div className="h-1.5 w-1.5 rounded-full bg-white/80" />
                                        {college}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-24">
                <div className="container px-4 md:px-6 mx-auto">
                    <div className="bg-emerald-900 rounded-3xl p-8 md:p-16 text-center text-white relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-16 opacity-10">
                            <GraduationCap className="w-64 h-64" />
                        </div>
                        <div className="relative z-10 max-w-3xl mx-auto space-y-8">
                            <h2 className="text-3xl md:text-5xl font-bold font-heading">Ready to Prescribe Your Future?</h2>
                            <p className="text-lg md:text-xl text-white/80">
                                Get expert guidance on college selection, entrance exams like GPAT and NIPER JEE, and career paths. Your journey to becoming a pharmacy professional starts here.
                            </p>
                            <Button size="lg" className="bg-white text-emerald-900 hover:bg-gray-100 font-bold px-8 py-6 text-lg rounded-full">
                                Book Free Counseling
                            </Button>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    )
}