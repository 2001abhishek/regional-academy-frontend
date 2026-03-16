import Image from "next/image"
import { Metadata } from "next"
import { ArrowRight, Globe, MapPin, GraduationCap, TrendingUp, DollarSign, BookOpen, Building2, Heart, ShieldCheck, Microscope, Users, BookMarked, Lightbulb, School, Library, BarChart2, Globe2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export const metadata: Metadata = {
    title: "Education | Regional Academy",
    description: "Explore the vast field of Education, opportunities in India and abroad, top specializations, and best colleges.",
}

const specializations = [
    {
        title: "Curriculum Design",
        description: "Develop engaging, standards-aligned learning frameworks and syllabi that drive meaningful outcomes for students at every level.",
        icon: "/courses/education/curriculum.svg",
        isSvg: true,
    },
    {
        title: "Educational Psychology",
        description: "Apply psychological theories to understand how students learn, develop, and overcome barriers in diverse academic environments.",
        icon: "/courses/education/psychology.svg",
        isSvg: true,
    },
    {
        title: "Special Education",
        description: "Support students with diverse learning needs through inclusive strategies, individualised plans, and adaptive teaching methods.",
        icon: "/courses/education/special-ed.svg",
        isSvg: true,
    },
    {
        title: "EdTech & E-Learning",
        description: "Harness digital tools, AI, and online platforms to design next-generation learning experiences for the connected classroom.",
        icon: "/courses/education/edtech.svg",
        isSvg: true,
    },
    {
        title: "School Administration",
        description: "Lead educational institutions with strategic vision, operational efficiency, and a commitment to academic excellence.",
        icon: "/courses/education/School.svg",
        isSvg: true,
    },
    {
        title: "Early Childhood Education",
        description: "Shape young minds during their most formative years through play-based, research-backed pedagogical approaches.",
        icon: "/courses/education/early-childhood.svg",
        isSvg: true,
    },
    {
        title: "Educational Research",
        description: "Investigate learning theories, assess policy impacts, and generate evidence that drives reform in education systems worldwide.",
        icon: "/courses/education/research.svg",
        isSvg: true,
    },
    {
        title: "Policy & Governance",
        description: "Craft and evaluate educational policies that promote equity, access, and quality at district, national, and international levels.",
        icon: "/courses/education/policy.svg",
        isSvg: true,
    },
]

const topCollegesIndia = [
    "Lady Shri Ram College, University of Delhi",
    "Jamia Millia Islamia, New Delhi",
    "Tata Institute of Social Sciences, Mumbai",
    "Banaras Hindu University, Varanasi",
    "Amity Institute of Education, Noida",
    "Regional Institute of Education, Mysuru",
    "Andhra University College of Education, Visakhapatnam",
    "Bombay Teachers Training College, Mumbai",
    "Loreto College of Education, Kolkata",
    "Central Institute of Education, New Delhi",
]

const topCollegesWorld = [
    "Harvard Graduate School of Education, USA",
    "UCL Institute of Education, UK",
    "Stanford Graduate School of Education, USA",
    "University of Melbourne, Australia",
    "University of Toronto OISE, Canada",
    "University of Helsinki, Finland",
    "Teachers College, Columbia University, USA",
    "University of Cambridge Faculty of Education, UK",
]

export default function EducationPage() {
    return (
        <main className="min-h-screen bg-background">
            {/* Hero Section */}
            <section className="relative py-20 md:py-32 overflow-hidden bg-violet-50/60 dark:bg-violet-950/20">
                <div className="absolute inset-0 bg-grid-black/[0.02] -z-10" />
                {/* Subtle decorative book/pencil shapes */}
                <div className="absolute top-16 left-8 w-20 h-14 rounded-sm bg-violet-200/40 rotate-6 -z-10 hidden md:block" />
                <div className="absolute bottom-24 right-12 w-28 h-10 rounded-full bg-amber-200/30 -rotate-12 -z-10 hidden md:block" />
                <div className="absolute top-1/2 left-4 w-10 h-16 rounded-sm bg-indigo-300/30 rotate-12 -z-10 hidden md:block" />

                <div className="container px-4 md:px-6 mx-auto">
                    <div className="flex flex-col items-center text-center max-w-3xl mx-auto space-y-6">
                        <Badge variant="outline" className="px-4 py-1.5 text-sm border-violet-500/30 bg-violet-500/10 text-violet-700 dark:text-violet-400 rounded-full">
                            Education Futures
                        </Badge>
                        <h1 className="text-4xl md:text-6xl font-heading font-bold tracking-tight text-foreground">
                            The Shapers of <span className="text-violet-600 dark:text-violet-400">Tomorrow's World</span>
                        </h1>
                        <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                            Education is not just about classrooms; it's about transforming futures. From early childhood development to groundbreaking research, educators are at the heart of every great society.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 pt-4">
                            <Button size="lg" className="rounded-full px-8 bg-violet-600 hover:bg-violet-700 text-white">
                                Explore Courses <ArrowRight className="ml-2 h-4 w-4" />
                            </Button>
                            <Button size="lg" variant="outline" className="rounded-full px-8 border-violet-500/40 hover:bg-violet-50">
                                Get Counseling
                            </Button>
                        </div>
                    </div>
                </div>
            </section>

            {/* About Education */}
            <section className="py-16 md:py-24">
                <div className="container px-4 md:px-6 mx-auto">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div className="space-y-6">
                            <h2 className="text-3xl md:text-4xl font-heading font-bold">What is Education?</h2>
                            <div className="space-y-4 text-muted-foreground text-lg leading-relaxed">
                                <p>
                                    Education is the science and practice of facilitating learning — developing knowledge, skills, values, and critical thinking in individuals across every stage of life. It bridges the gap between human potential and societal progress, ensuring learning is equitable, effective, and transformative.
                                </p>
                                <p>
                                    In the 21st century, education has evolved far beyond the textbook. It now encompasses AI-powered personalised learning, global e-learning platforms, neuroscience-informed pedagogy, and inclusive policy reform. It is a field for the visionary, the empathetic, and the change-driven.
                                </p>
                            </div>
                            <div className="flex flex-wrap gap-4 pt-2">
                                <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                                    <div className="h-2 w-2 rounded-full bg-violet-500" />
                                    Student Development
                                </div>
                                <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                                    <div className="h-2 w-2 rounded-full bg-violet-500" />
                                    Learning Science
                                </div>
                                <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                                    <div className="h-2 w-2 rounded-full bg-violet-500" />
                                    Social Impact
                                </div>
                            </div>
                        </div>
                        <div className="relative h-[400px] w-full rounded-2xl overflow-hidden bg-muted shadow-2xl skew-y-1">
                            <div className="absolute inset-0 bg-gradient-to-br from-violet-500 to-indigo-800 flex items-center justify-center p-8">
                                <GraduationCap className="text-white/15 w-64 h-64" />
                                <div className="absolute inset-0 bg-black/10 backdrop-blur-[1px]" />
                                <div className="relative z-10 text-white text-center">
                                    <p className="text-5xl font-bold">96 Lakh+</p>
                                    <p className="text-xl opacity-80">Teachers Employed Across India's Schools</p>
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
                            The demand for skilled education professionals is growing rapidly worldwide. Whether you teach in India or lead institutions globally, the opportunities are boundless.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8">
                        {/* India Opportunities */}
                        <Card className="border-violet-500/10 shadow-lg hover:shadow-xl transition-all duration-300">
                            <CardHeader>
                                <div className="w-12 h-12 rounded-lg bg-orange-100 flex items-center justify-center mb-4 text-orange-600">
                                    <MapPin className="w-6 h-6" />
                                </div>
                                <CardTitle className="text-2xl font-bold">Opportunities in India</CardTitle>
                                <CardDescription>A Nation Investing in Knowledge</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <ul className="space-y-3">
                                    <li className="flex gap-3 items-start">
                                        <TrendingUp className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                                        <span className="text-muted-foreground">Surging demand in <strong>EdTech Startups, K-12 Teaching</strong>, and <strong>Higher Education Administration</strong> across urban and rural India.</span>
                                    </li>
                                    <li className="flex gap-3 items-start">
                                        <Building2 className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                                        <span className="text-muted-foreground">NEP 2020 driving massive expansion in <strong>Government Schools, Universities</strong>, and <strong>Skill Development Institutes</strong>.</span>
                                    </li>
                                    <li className="flex gap-3 items-start">
                                        <DollarSign className="w-5 h-5 text-yellow-500 shrink-0 mt-0.5" />
                                        <span className="text-muted-foreground">Competitive government pay scales and lucrative private sector roles (₹4–18 LPA for experienced professionals).</span>
                                    </li>
                                </ul>
                            </CardContent>
                        </Card>

                        {/* Worldwide Opportunities */}
                        <Card className="border-violet-500/10 shadow-lg hover:shadow-xl transition-all duration-300">
                            <CardHeader>
                                <div className="w-12 h-12 rounded-lg bg-violet-100 flex items-center justify-center mb-4 text-violet-600">
                                    <Globe className="w-6 h-6" />
                                </div>
                                <CardTitle className="text-2xl font-bold">Opportunities Worldwide</CardTitle>
                                <CardDescription>Innovation & Reform Leaders</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <ul className="space-y-3">
                                    <li className="flex gap-3 items-start">
                                        <BookOpen className="w-5 h-5 text-purple-500 shrink-0 mt-0.5" />
                                        <span className="text-muted-foreground">Leading education research and policy hubs in <strong>USA, Finland, and Singapore</strong> shaping global pedagogy.</span>
                                    </li>
                                    <li className="flex gap-3 items-start">
                                        <Heart className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                                        <span className="text-muted-foreground">Explosive growth in <strong>Online Learning Platforms</strong> and <strong>International School Networks</strong> across Europe and the Middle East.</span>
                                    </li>
                                    <li className="flex gap-3 items-start">
                                        <DollarSign className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                                        <span className="text-muted-foreground">High earning potential with global median wages exceeding <strong>$75,000/year</strong> for senior educators and administrators in the USA.</span>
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
                            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">Education Specializations</h2>
                            <p className="text-muted-foreground text-lg">
                                Discover the diverse branches that shape learning worldwide. Each field offers unique challenges and deeply rewarding career paths.
                            </p>
                        </div>
                        <Button variant="outline">View All Courses</Button>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {specializations.map((spec, index) => (
                            <Card key={index} className="group flex flex-col sm:flex-row overflow-hidden border-muted hover:border-violet-500/50 transition-all duration-300 hover:shadow-lg h-full">
                                {/* Image Section */}
                                <div className="w-full sm:w-2/5 min-h-[200px] sm:min-h-full bg-violet-50/50 dark:bg-violet-950/20 relative flex items-center justify-center p-6 group-hover:bg-violet-50 dark:group-hover:bg-violet-950/30 transition-colors">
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
                                        <spec.icon className="w-24 h-24 text-violet-600/70 group-hover:text-violet-600 transition-colors duration-300" strokeWidth={1} />
                                    )}
                                </div>

                                {/* Content Section */}
                                <div className="flex px-6 py-8 sm:w-3/5 flex-col justify-center">
                                    <CardHeader className="p-0 mb-4">
                                        <CardTitle className="text-2xl font-bold group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors">
                                            {spec.title}
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent className="p-0 space-y-6">
                                        <p className="text-muted-foreground leading-relaxed">
                                            {spec.description}
                                        </p>
                                        <div className="flex items-center text-sm font-semibold text-violet-600 dark:text-violet-400 hover:underline cursor-pointer group/link">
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
            <section className="py-20 bg-violet-700 text-white relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-10 mix-blend-overlay" />
                <div className="container px-4 md:px-6 mx-auto relative z-10">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-5xl font-heading font-bold mb-6">World-Class Education</h2>
                        <p className="text-white/80 max-w-2xl mx-auto text-lg">
                            Unlock your potential at the world's most prestigious education and pedagogy institutions.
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
                    <div className="bg-violet-900 rounded-3xl p-8 md:p-16 text-center text-white relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-16 opacity-10">
                            <GraduationCap className="w-64 h-64" />
                        </div>
                        <div className="relative z-10 max-w-3xl mx-auto space-y-8">
                            <h2 className="text-3xl md:text-5xl font-bold font-heading">Ready to Inspire the Next Generation?</h2>
                            <p className="text-lg md:text-xl text-white/80">
                                Get expert guidance on college selection, entrance exams like CTET, B.Ed, and NET, and career paths. Your journey to becoming an education professional starts here.
                            </p>
                            <Button size="lg" className="bg-white text-violet-900 hover:bg-gray-100 font-bold px-8 py-6 text-lg rounded-full">
                                Book Free Counseling
                            </Button>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    )
}