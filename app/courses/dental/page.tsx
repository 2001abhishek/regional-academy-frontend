import Image from "next/image"
import { Metadata } from "next"
import { ArrowRight, Globe, MapPin, GraduationCap, TrendingUp, DollarSign, BookOpen, Building2, Heart, ShieldCheck, Microscope, Stethoscope, Smile, Cross, Syringe, Clipboard } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export const metadata: Metadata = {
    title: "Dentistry | Regional Academy",
    description: "Explore the vast field of Dentistry, opportunities in India and abroad, top specializations, and best colleges.",
}

const specializations = [
    {
        title: "Orthodontics",
        description: "Correct misaligned teeth and jaws using braces, aligners, and other dental appliances to improve function and aesthetics.",
        icon: "/courses/dental/orthodontics.svg",
        isSvg: true,
    },
    {
        title: "Oral & Maxillofacial Surgery",
        description: "Perform complex surgical procedures on the mouth, jaw, face, and neck — from tooth extractions to reconstructive surgery.",
        icon: "/courses/dental/oral-surgery.svg",
        isSvg: true,
    },
    {
        title: "Periodontology",
        description: "Diagnose and treat gum diseases and conditions affecting the supporting structures of the teeth, including dental implants.",
        icon: "/courses/dental/periodontology.svg",
        isSvg: true,
    },
    {
        title: "Endodontics",
        description: "Specialise in root canal treatments and the study of dental pulp, saving natural teeth through advanced internal procedures.",
        icon: "/courses/dental/endodontics.svg",
        isSvg: true,
    },
    {
        title: "Prosthodontics",
        description: "Restore and replace damaged or missing teeth with crowns, bridges, dentures, and implant-supported prosthetics.",
        icon: "/courses/dental/prosthodontics.svg",
        isSvg: true,
    },
    {
        title: "Pedodontics",
        description: "Provide specialised dental care for children and adolescents, focusing on prevention, behaviour management, and early treatment.",
        icon: "/courses/dental/pedodontics.svg",
        isSvg: true,
    },
    {
        title: "Oral Pathology & Medicine",
        description: "Diagnose diseases affecting the oral and maxillofacial region through clinical, radiographic, and laboratory investigations.",
        icon: "/courses/dental/oral-pathology.svg",
        isSvg: true,
    },
    {
        title: "Public Health Dentistry",
        description: "Promote community oral health through epidemiology, policy, preventive programs, and population-level dental healthcare strategies.",
        icon: "/courses/dental/public-health.svg",
        isSvg: true,
    },
]

const topCollegesIndia = [
    "Maulana Azad Institute of Dental Sciences, New Delhi",
    "Manipal College of Dental Sciences, Manipal",
    "Faculty of Dental Sciences, BHU Varanasi",
    "Sri Ramachandra Institute of Dental Sciences, Chennai",
    "KLE VK Institute of Dental Sciences, Belagavi",
    "Nair Hospital Dental College, Mumbai",
    "SRM Dental College, Chennai",
    "Saveetha Dental College, Chennai",
    "Government Dental College and Hospital, Mumbai",
    "JSS Dental College, Mysuru",
]

const topCollegesWorld = [
    "Harvard School of Dental Medicine, USA",
    "University of Michigan School of Dentistry, USA",
    "King's College London Dental Institute, UK",
    "University of Sydney Faculty of Dentistry, Australia",
    "University of Toronto Faculty of Dentistry, Canada",
    "Karolinska Institutet, Sweden",
    "University of Hong Kong Faculty of Dentistry, HK",
    "University of Gothenburg, Sweden",
]

export default function DentistryPage() {
    return (
        <main className="min-h-screen bg-background">
            {/* Hero Section */}
            <section className="relative py-20 md:py-32 overflow-hidden bg-sky-50/60 dark:bg-sky-950/20">
                <div className="absolute inset-0 bg-grid-black/[0.02] -z-10" />
                {/* Subtle decorative tooth shapes */}
                <div className="absolute top-16 left-8 w-16 h-20 rounded-t-full bg-sky-200/40 -z-10 hidden md:block" />
                <div className="absolute bottom-24 right-12 w-24 h-14 rounded-full bg-cyan-200/30 -rotate-12 -z-10 hidden md:block" />
                <div className="absolute top-1/2 left-4 w-10 h-14 rounded-t-full bg-blue-300/30 rotate-12 -z-10 hidden md:block" />

                <div className="container px-4 md:px-6 mx-auto">
                    <div className="flex flex-col items-center text-center max-w-3xl mx-auto space-y-6">
                        <Badge variant="outline" className="px-4 py-1.5 text-sm border-sky-500/30 bg-sky-500/10 text-sky-700 dark:text-sky-400 rounded-full">
                            Dentistry Futures
                        </Badge>
                        <h1 className="text-4xl md:text-6xl font-heading font-bold tracking-tight text-foreground">
                            The Architects of a <span className="text-sky-600 dark:text-sky-400">Healthy Smile</span>
                        </h1>
                        <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                            Dentistry is not just about teeth; it's about transforming lives. From preventive care that protects communities to advanced surgery that restores confidence, dentists are at the forefront of global oral health.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 pt-4">
                            <Button size="lg" className="rounded-full px-8 bg-sky-600 hover:bg-sky-700 text-white">
                                Explore Courses <ArrowRight className="ml-2 h-4 w-4" />
                            </Button>
                            <Button size="lg" variant="outline" className="rounded-full px-8 border-sky-500/40 hover:bg-sky-50">
                                Get Counseling
                            </Button>
                        </div>
                    </div>
                </div>
            </section>

            {/* About Dentistry */}
            <section className="py-16 md:py-24">
                <div className="container px-4 md:px-6 mx-auto">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div className="space-y-6">
                            <h2 className="text-3xl md:text-4xl font-heading font-bold">What is Dentistry?</h2>
                            <div className="space-y-4 text-muted-foreground text-lg leading-relaxed">
                                <p>
                                    Dentistry is the science and practice of diagnosing, preventing, and treating diseases and conditions of the oral cavity. It bridges the gap between overall systemic health and patient well-being, ensuring oral care is safe, effective, and accessible to all.
                                </p>
                                <p>
                                    In the 21st century, dentistry has evolved far beyond the drill. It now encompasses digital imaging, CAD/CAM restorations, laser dentistry, implantology, cosmetic procedures, and AI-driven diagnostics. It is a field for the skilled, the compassionate, and the innovation-driven.
                                </p>
                            </div>
                            <div className="flex flex-wrap gap-4 pt-2">
                                <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                                    <div className="h-2 w-2 rounded-full bg-sky-500" />
                                    Patient Care
                                </div>
                                <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                                    <div className="h-2 w-2 rounded-full bg-sky-500" />
                                    Oral Science
                                </div>
                                <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                                    <div className="h-2 w-2 rounded-full bg-sky-500" />
                                    Public Health
                                </div>
                            </div>
                        </div>
                        <div className="relative h-[400px] w-full rounded-2xl overflow-hidden bg-muted shadow-2xl skew-y-1">
                            <div className="absolute inset-0 bg-gradient-to-br from-sky-500 to-cyan-800 flex items-center justify-center p-8">
                                <Smile className="text-white/15 w-64 h-64" />
                                <div className="absolute inset-0 bg-black/10 backdrop-blur-[1px]" />
                                <div className="relative z-10 text-white text-center">
                                    <p className="text-5xl font-bold">2.5 Lakh+</p>
                                    <p className="text-xl opacity-80">Registered Dentists Practising in India</p>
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
                            The demand for skilled dental professionals is growing rapidly worldwide. Whether you build a practice in India or pursue specialisation globally, the opportunities are extraordinary.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8">
                        {/* India Opportunities */}
                        <Card className="border-sky-500/10 shadow-lg hover:shadow-xl transition-all duration-300">
                            <CardHeader>
                                <div className="w-12 h-12 rounded-lg bg-orange-100 flex items-center justify-center mb-4 text-orange-600">
                                    <MapPin className="w-6 h-6" />
                                </div>
                                <CardTitle className="text-2xl font-bold">Opportunities in India</CardTitle>
                                <CardDescription>A Rapidly Growing Dental Market</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <ul className="space-y-3">
                                    <li className="flex gap-3 items-start">
                                        <TrendingUp className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                                        <span className="text-muted-foreground">Surging demand in <strong>Cosmetic Dentistry, Dental Implants</strong>, and <strong>Orthodontics</strong> across Tier-1 and Tier-2 cities.</span>
                                    </li>
                                    <li className="flex gap-3 items-start">
                                        <Building2 className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                                        <span className="text-muted-foreground">Expanding corporate dental chains and multi-specialty hospitals creating thousands of <strong>Clinical</strong> and <strong>Specialist</strong> roles.</span>
                                    </li>
                                    <li className="flex gap-3 items-start">
                                        <DollarSign className="w-5 h-5 text-yellow-500 shrink-0 mt-0.5" />
                                        <span className="text-muted-foreground">Competitive starting salaries and lucrative private practice potential (₹6–20 LPA for experienced practitioners).</span>
                                    </li>
                                </ul>
                            </CardContent>
                        </Card>

                        {/* Worldwide Opportunities */}
                        <Card className="border-sky-500/10 shadow-lg hover:shadow-xl transition-all duration-300">
                            <CardHeader>
                                <div className="w-12 h-12 rounded-lg bg-sky-100 flex items-center justify-center mb-4 text-sky-600">
                                    <Globe className="w-6 h-6" />
                                </div>
                                <CardTitle className="text-2xl font-bold">Opportunities Worldwide</CardTitle>
                                <CardDescription>Innovation & Specialist Demand</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <ul className="space-y-3">
                                    <li className="flex gap-3 items-start">
                                        <BookOpen className="w-5 h-5 text-purple-500 shrink-0 mt-0.5" />
                                        <span className="text-muted-foreground">Leading dental research and innovation hubs in <strong>USA, Germany, and Scandinavia</strong> driving next-generation treatments.</span>
                                    </li>
                                    <li className="flex gap-3 items-start">
                                        <Heart className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                                        <span className="text-muted-foreground">Explosive growth in <strong>Digital Dentistry</strong> and <strong>Biocompatible Implant Technology</strong> across Europe and North America.</span>
                                    </li>
                                    <li className="flex gap-3 items-start">
                                        <DollarSign className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                                        <span className="text-muted-foreground">High earning potential with global median wages exceeding <strong>$160,000/year</strong> for specialist dentists in the USA.</span>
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
                            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">Dental Specializations</h2>
                            <p className="text-muted-foreground text-lg">
                                Discover the diverse branches that shape oral health worldwide. Each field offers unique challenges and rewarding career paths.
                            </p>
                        </div>
                        <Button variant="outline">View All Courses</Button>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {specializations.map((spec, index) => (
                            <Card key={index} className="group flex flex-col sm:flex-row overflow-hidden border-muted hover:border-sky-500/50 transition-all duration-300 hover:shadow-lg h-full">
                                {/* Image Section */}
                                <div className="w-full sm:w-2/5 min-h-[200px] sm:min-h-full bg-sky-50/50 dark:bg-sky-950/20 relative flex items-center justify-center p-6 group-hover:bg-sky-50 dark:group-hover:bg-sky-950/30 transition-colors">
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
                                        <spec.icon className="w-24 h-24 text-sky-600/70 group-hover:text-sky-600 transition-colors duration-300" strokeWidth={1} />
                                    )}
                                </div>

                                {/* Content Section */}
                                <div className="flex px-6 py-8 sm:w-3/5 flex-col justify-center">
                                    <CardHeader className="p-0 mb-4">
                                        <CardTitle className="text-2xl font-bold group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors">
                                            {spec.title}
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent className="p-0 space-y-6">
                                        <p className="text-muted-foreground leading-relaxed">
                                            {spec.description}
                                        </p>
                                        <div className="flex items-center text-sm font-semibold text-sky-600 dark:text-sky-400 hover:underline cursor-pointer group/link">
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
            <section className="py-20 bg-sky-700 text-white relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1606811971618-4486d14f3f99?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-10 mix-blend-overlay" />
                <div className="container px-4 md:px-6 mx-auto relative z-10">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-5xl font-heading font-bold mb-6">World-Class Education</h2>
                        <p className="text-white/80 max-w-2xl mx-auto text-lg">
                            Unlock your potential at the world's most prestigious dental and oral health sciences institutions.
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
                    <div className="bg-sky-900 rounded-3xl p-8 md:p-16 text-center text-white relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-16 opacity-10">
                            <GraduationCap className="w-64 h-64" />
                        </div>
                        <div className="relative z-10 max-w-3xl mx-auto space-y-8">
                            <h2 className="text-3xl md:text-5xl font-bold font-heading">Ready to Shape Your Dental Career?</h2>
                            <p className="text-lg md:text-xl text-white/80">
                                Get expert guidance on college selection, entrance exams like NEET MDS and AIIMS MDS, and career paths. Your journey to becoming a dental professional starts here.
                            </p>
                            <Button size="lg" className="bg-white text-sky-900 hover:bg-gray-100 font-bold px-8 py-6 text-lg rounded-full">
                                Book Free Counseling
                            </Button>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    )
}