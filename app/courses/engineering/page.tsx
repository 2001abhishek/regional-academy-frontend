import Image from "next/image"
import { Metadata } from "next"
import { ArrowRight, Globe, MapPin, GraduationCap, TrendingUp, DollarSign, BookOpen, Cpu, Building2, FlaskConical, Plane, Cog, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export const metadata: Metadata = {
    title: "Engineering | Regional Academy",
    description: "Explore the vast field of Engineering, opportunities in India and abroad, top specializations, and best colleges.",
}

const specializations = [
    {
        title: "Computer Science Engineering",
        description: "Design and build software, AI systems, and digital infrastructure that powers the modern world.",
        icon: "/courses/engineering/computerscience.svg",
        isSvg: true,
    },
    {
        title: "Mechanical Engineering",
        description: "The study of machines, thermodynamics, and robotics. Design everything from engines to manufacturing units.",
        icon: "/courses/engineering/mechanical.svg",
        isSvg: true,
    },
    {
        title: "Electrical Engineering",
        description: "Innovate in power systems, renewable energy, electronics, and telecommunications.",
        icon: "/courses/engineering/electrical.svg",
        isSvg: true,
    },
    {
        title: "Chemical Engineering",
        description: "Transform raw materials into useful products like medicine, fuel, and manufacturing capability.",
        icon: "/courses/engineering/chemical.svg",
        isSvg: true,
    },
    {
        title: "Aeronautical Engineering",
        description: "Design aircraft, spacecraft, and satellites. Push the boundaries of flight and exploration.",
        icon: "/courses/engineering/aeronotical.svg",
        isSvg: true,
    },
    {
        title: "Civil Engineering",
        description: "Plan, design, and oversee construction of infrastructure like roads, bridges, and buildings.",
        icon: Building2,
        isSvg: false,
    },
    {
        title: "Electronics & Communication",
        description: "Develop electronic circuits, processors, and communication networks.",
        icon: Cpu,
        isSvg: false,
    },
    {
        title: "Biotechnological Engineering",
        description: "Merge biology and technology to create healthcare and agricultural breakthroughs.",
        icon: FlaskConical,
        isSvg: false,
    },
]

const topCollegesIndia = [
    "IIT Madras", "IIT Delhi", "IIT Bombay", "IIT Kanpur", "IIT Kharagpur", "IIT Roorkee", "BITS Pilani", "NIT Trichy", "IISc Bangalore", "VIT Vellore"
]

const topCollegesWorld = [
    "Massachusetts Institute of Technology (MIT), USA",
    "Stanford University, USA",
    "University of Oxford, UK",
    "University of Cambridge, UK",
    "ETH Zurich, Switzerland",
    "National University of Singapore (NUS)",
    "University of California, Berkeley (UCB), USA",
    "Imperial College London, UK"
]

export default function EngineeringPage() {
    return (
        <main className="min-h-screen bg-background">
            {/* Hero Section */}
            <section className="relative py-20 md:py-32 overflow-hidden bg-primary/5">
                <div className="absolute inset-0 bg-grid-black/[0.02] -z-10" />
                <div className="container px-4 md:px-6 mx-auto">
                    <div className="flex flex-col items-center text-center max-w-3xl mx-auto space-y-6">
                        <Badge variant="outline" className="px-4 py-1.5 text-sm border-primary/20 bg-primary/10 text-primary rounded-full">
                            Engineering Futures
                        </Badge>
                        <h1 className="text-4xl md:text-6xl font-heading font-bold tracking-tight text-foreground">
                            The Architects of <span className="text-primary">Innovation</span>
                        </h1>
                        <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                            Engineering is not just about degrees; it's about solving real-world problems. From AI that thinks to bridges that connect nations, engineers build the future.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 pt-4">
                            <Button size="lg" className="rounded-full px-8">
                                Explore Courses <ArrowRight className="ml-2 h-4 w-4" />
                            </Button>
                            <Button size="lg" variant="outline" className="rounded-full px-8">
                                Get Counseling
                            </Button>
                        </div>
                    </div>
                </div>
            </section>

            {/* About Engineering */}
            <section className="py-16 md:py-24">
                <div className="container px-4 md:px-6 mx-auto">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div className="space-y-6">
                            <h2 className="text-3xl md:text-4xl font-heading font-bold">What is Engineering?</h2>
                            <div className="space-y-4 text-muted-foreground text-lg leading-relaxed">
                                <p>
                                    Engineering is the application of scientific and mathematical principles to design, analyze, and build systems that solve specific problems. It is the bridge between scientific discovery and practical application.
                                </p>
                                <p>
                                    In the 21st century, engineering has evolved beyond traditional machinery. It now encompasses genetic editing, artificial intelligence, sustainable energy, and space colonization. It is a field for the curious, the creative, and the ambitious.
                                </p>
                            </div>
                            <div className="flex gap-4 pt-2">
                                <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                                    <div className="h-2 w-2 rounded-full bg-primary" />
                                    Problem Solving
                                </div>
                                <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                                    <div className="h-2 w-2 rounded-full bg-primary" />
                                    Innovation
                                </div>
                                <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                                    <div className="h-2 w-2 rounded-full bg-primary" />
                                    Impact
                                </div>
                            </div>
                        </div>
                        <div className="relative h-[400px] w-full rounded-2xl overflow-hidden bg-muted shadow-2xl skew-y-1">
                            {/* Placeholder for a generic engineering image if available, using a gradient for now */}
                            <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-indigo-900 flex items-center justify-center p-8">
                                <Cog className="text-white/20 w-64 h-64 animate-spin-slow" />
                                <div className="absolute inset-0 bg-black/10 backdrop-blur-[1px]" />
                                <div className="relative z-10 text-white text-center">
                                    <p className="text-5xl font-bold">1.5M+</p>
                                    <p className="text-xl opacity-80">Engineers Graduate in India Annually</p>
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
                            The demand for skilled engineers is surging globally. Whether you choose to stay in India or explore the world, the opportunities are limitless.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8">
                        {/* India Opportunities */}
                        <Card className="border-primary/10 shadow-lg hover:shadow-xl transition-all duration-300">
                            <CardHeader>
                                <div className="w-12 h-12 rounded-lg bg-orange-100 flex items-center justify-center mb-4 text-orange-600">
                                    <MapPin className="w-6 h-6" />
                                </div>
                                <CardTitle className="text-2xl font-bold">Opportunities in India</CardTitle>
                                <CardDescription>The World's Fastest Growing Tech Hub</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <ul className="space-y-3">
                                    <li className="flex gap-3 items-start">
                                        <TrendingUp className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                                        <span className="text-muted-foreground">High demand in <strong>AI, Data Science, and Semiconductor</strong> manufacturing.</span>
                                    </li>
                                    <li className="flex gap-3 items-start">
                                        <Building2 className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                                        <span className="text-muted-foreground">Massive infrastructure projects creating thousands of jobs in <strong>Civil</strong> and <strong>Mechanical</strong> sectors.</span>
                                    </li>
                                    <li className="flex gap-3 items-start">
                                        <DollarSign className="w-5 h-5 text-yellow-500 shrink-0 mt-0.5" />
                                        <span className="text-muted-foreground">Competitive starting salaries for <strong>Tech & Software</strong> roles (₹7–20 LPA for top tier grads).</span>
                                    </li>
                                </ul>
                            </CardContent>
                        </Card>

                        {/* Worldwide Opportunities */}
                        <Card className="border-blue-500/10 shadow-lg hover:shadow-xl transition-all duration-300">
                            <CardHeader>
                                <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center mb-4 text-blue-600">
                                    <Globe className="w-6 h-6" />
                                </div>
                                <CardTitle className="text-2xl font-bold">Opportunities Worldwide</CardTitle>
                                <CardDescription>Innovation & Research Leaders</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <ul className="space-y-3">
                                    <li className="flex gap-3 items-start">
                                        <BookOpen className="w-5 h-5 text-purple-500 shrink-0 mt-0.5" />
                                        <span className="text-muted-foreground">Leading R&D hubs in <strong>USA, Germany, and UK</strong> for specialized engineering.</span>
                                    </li>
                                    <li className="flex gap-3 items-start">
                                        <Zap className="w-5 h-5 text-yellow-500 shrink-0 mt-0.5" />
                                        <span className="text-muted-foreground">Explosive growth in <strong>Green Energy</strong> and <strong>EV</strong> sectors in Europe and China.</span>
                                    </li>
                                    <li className="flex gap-3 items-start">
                                        <DollarSign className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                                        <span className="text-muted-foreground">High earning potential with global median wages exceeding <strong>$97,000/year</strong>.</span>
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
                            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">Engineering Specializations</h2>
                            <p className="text-muted-foreground text-lg">
                                Discover the diverse branches that shape our world. Each field offers unique challenges and global opportunities.
                            </p>
                        </div>
                        <Button variant="outline">View All Courses</Button>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {specializations.map((spec, index) => (
                            <Card key={index} className="group flex flex-col sm:flex-row overflow-hidden border-muted hover:border-primary/50 transition-all duration-300 hover:shadow-lg h-full">
                                {/* Image Section */}
                                <div className="w-full sm:w-2/5 min-h-[200px] sm:min-h-full bg-muted/30 relative flex items-center justify-center p-6 group-hover:bg-primary/5 transition-colors">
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
                                        <spec.icon className="w-24 h-24 text-primary/80 group-hover:text-primary transition-colors duration-300" strokeWidth={1} />
                                    )}
                                </div>

                                {/* Content Section */}
                                <div className="flex px-6 py-8 sm:w-3/5 flex-col justify-center">
                                    <CardHeader className="p-0 mb-4">
                                        <CardTitle className="text-2xl font-bold group-hover:text-primary transition-colors">
                                            {spec.title}
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent className="p-0 space-y-6">
                                        <p className="text-muted-foreground leading-relaxed">
                                            {spec.description}
                                        </p>
                                        <div className="flex items-center text-sm font-semibold text-primary hover:underline cursor-pointer group/link">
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
            <section className="py-20 bg-primary text-primary-foreground relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-10 mix-blend-overlay" />
                <div className="container px-4 md:px-6 mx-auto relative z-10">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-5xl font-heading font-bold mb-6">World-Class Education</h2>
                        <p className="text-primary-foreground/80 max-w-2xl mx-auto text-lg">
                            Unlock your potential at the world's most prestigious institutions.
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
                    <div className="bg-[var(--dark-blue)] rounded-3xl p-8 md:p-16 text-center text-white relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-16 opacity-10">
                            <GraduationCap className="w-64 h-64" />
                        </div>
                        <div className="relative z-10 max-w-3xl mx-auto space-y-8">
                            <h2 className="text-3xl md:text-5xl font-bold font-heading">Ready to Engineer Your Future?</h2>
                            <p className="text-lg md:text-xl text-white/80">
                                Get expert guidance on college selection, entrance exams, and career paths. Your journey to becoming an engineer starts here.
                            </p>
                            <Button size="lg" className="bg-white text-[var(--dark-blue)] hover:bg-gray-100 font-bold px-8 py-6 text-lg rounded-full">
                                Book Free Counseling
                            </Button>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    )
}
