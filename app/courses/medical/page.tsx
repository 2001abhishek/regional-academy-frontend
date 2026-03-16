import Image from "next/image"
import { Metadata } from "next"
import { ArrowRight, Globe, MapPin, GraduationCap, TrendingUp, DollarSign, BookOpen, Building2, Heart, ShieldCheck, Microscope, Stethoscope, Activity, Syringe, FlaskConical, Brain, Scan } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export const metadata: Metadata = {
    title: "Medicine | Regional Academy",
    description: "Explore the vast field of Medicine, opportunities in India and abroad, top specializations, and best medical colleges.",
}

const specializations = [
    {
        title: "Cardiology",
        description: "Diagnose and treat diseases of the heart and blood vessels, from arrhythmias to complex cardiac interventions and transplant care.",
        icon: "/courses/medical/cardiology.svg",
        isSvg: true,
    },
    {
        title: "Neurology",
        description: "Investigate and manage disorders of the brain, spinal cord, and nervous system — from epilepsy to neurodegenerative diseases.",
        icon: "/courses/medical/neurology.svg",
        isSvg: true,
    },
    {
        title: "Oncology",
        description: "Lead the fight against cancer through precision diagnostics, chemotherapy, immunotherapy, and cutting-edge targeted treatments.",
        icon: "/courses/medical/oncology.svg",
        isSvg: true,
    },
    {
        title: "General Surgery",
        description: "Perform a wide range of operative procedures — from emergency trauma surgery to minimally invasive laparoscopic techniques.",
        icon: "/courses/medical/surgery.svg",
        isSvg: true,
    },
    {
        title: "Paediatrics",
        description: "Provide comprehensive medical care to infants, children, and adolescents, addressing both acute illness and long-term development.",
        icon: "/courses/medical/paediatrics.svg",
        isSvg: true,
    },
    {
        title: "Radiology & Imaging",
        description: "Harness the power of X-ray, MRI, CT, and ultrasound to diagnose conditions and guide minimally invasive interventional procedures.",
        icon: "/courses/medical/radiology.svg",
        isSvg: true,
    },
    {
        title: "Pathology",
        description: "Uncover the biological basis of disease through laboratory analysis, biopsy interpretation, and forensic medical investigation.",
        icon: "/courses/medical/pathology.svg",
        isSvg: true,
    },
    {
        title: "Public Health & Epidemiology",
        description: "Protect populations through disease surveillance, health policy, outbreak response, and evidence-based preventive medicine strategies.",
        icon: "/courses/medical/public-health.svg",
        isSvg: true,
    },
]

const topCollegesIndia = [
    "All India Institute of Medical Sciences (AIIMS), New Delhi",
    "Christian Medical College, Vellore",
    "Armed Forces Medical College, Pune",
    "Maulana Azad Medical College, New Delhi",
    "Grant Medical College & Sir JJ Hospital, Mumbai",
    "Kasturba Medical College, Manipal",
    "Sri Ramachandra Institute of Higher Education, Chennai",
    "King George's Medical University, Lucknow",
    "St. John's Medical College, Bengaluru",
    "Jawaharlal Institute of Postgraduate Medical Education (JIPMER), Puducherry",
]

const topCollegesWorld = [
    "Harvard Medical School, USA",
    "Johns Hopkins School of Medicine, USA",
    "University of Oxford Medical School, UK",
    "Karolinska Institutet, Sweden",
    "University of Toronto Faculty of Medicine, Canada",
    "Imperial College London School of Medicine, UK",
    "University of Melbourne Medical School, Australia",
    "Stanford University School of Medicine, USA",
]

export default function MedicinePage() {
    return (
        <main className="min-h-screen bg-background">
            {/* Hero Section */}
            <section className="relative py-20 md:py-32 overflow-hidden bg-rose-50/60 dark:bg-rose-950/20">
                <div className="absolute inset-0 bg-grid-black/[0.02] -z-10" />
                {/* Subtle decorative medical cross / pulse shapes */}
                <div className="absolute top-16 left-8 w-14 h-14 rounded-sm bg-rose-200/40 rotate-45 -z-10 hidden md:block" />
                <div className="absolute bottom-24 right-12 w-32 h-6 rounded-full bg-red-200/30 -rotate-12 -z-10 hidden md:block" />
                <div className="absolute top-1/2 left-4 w-8 h-20 rounded-sm bg-pink-300/30 rotate-12 -z-10 hidden md:block" />

                <div className="container px-4 md:px-6 mx-auto">
                    <div className="flex flex-col items-center text-center max-w-3xl mx-auto space-y-6">
                        <Badge variant="outline" className="px-4 py-1.5 text-sm border-rose-500/30 bg-rose-500/10 text-rose-700 dark:text-rose-400 rounded-full">
                            Medicine Futures
                        </Badge>
                        <h1 className="text-4xl md:text-6xl font-heading font-bold tracking-tight text-foreground">
                            The Healers at the <span className="text-rose-600 dark:text-rose-400">Heart of Humanity</span>
                        </h1>
                        <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                            Medicine is not just about treating illness; it's about restoring hope. From emergency rooms that save lives in seconds to research labs engineering tomorrow's cures, doctors stand at the forefront of human progress.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 pt-4">
                            <Button size="lg" className="rounded-full px-8 bg-rose-600 hover:bg-rose-700 text-white">
                                Explore Courses <ArrowRight className="ml-2 h-4 w-4" />
                            </Button>
                            <Button size="lg" variant="outline" className="rounded-full px-8 border-rose-500/40 hover:bg-rose-50">
                                Get Counseling
                            </Button>
                        </div>
                    </div>
                </div>
            </section>

            {/* About Medicine */}
            <section className="py-16 md:py-24">
                <div className="container px-4 md:px-6 mx-auto">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div className="space-y-6">
                            <h2 className="text-3xl md:text-4xl font-heading font-bold">What is Medicine?</h2>
                            <div className="space-y-4 text-muted-foreground text-lg leading-relaxed">
                                <p>
                                    Medicine is the science and practice of diagnosing, treating, and preventing disease and injury in human beings. It bridges the gap between biological understanding and compassionate patient care, ensuring every individual has access to safe, evidence-based, and life-saving treatment.
                                </p>
                                <p>
                                    In the 21st century, medicine has evolved far beyond the clinic. It now encompasses genomic medicine, robotic surgery, AI-driven diagnostics, regenerative therapies, and global health policy. It is a field for the dedicated, the curious, and the profoundly human.
                                </p>
                            </div>
                            <div className="flex flex-wrap gap-4 pt-2">
                                <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                                    <div className="h-2 w-2 rounded-full bg-rose-500" />
                                    Patient Care
                                </div>
                                <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                                    <div className="h-2 w-2 rounded-full bg-rose-500" />
                                    Clinical Science
                                </div>
                                <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                                    <div className="h-2 w-2 rounded-full bg-rose-500" />
                                    Global Health
                                </div>
                            </div>
                        </div>
                        <div className="relative h-[400px] w-full rounded-2xl overflow-hidden bg-muted shadow-2xl skew-y-1">
                            <div className="absolute inset-0 bg-gradient-to-br from-rose-500 to-red-800 flex items-center justify-center p-8">
                                <Stethoscope className="text-white/15 w-64 h-64" />
                                <div className="absolute inset-0 bg-black/10 backdrop-blur-[1px]" />
                                <div className="relative z-10 text-white text-center">
                                    <p className="text-5xl font-bold">13 Lakh+</p>
                                    <p className="text-xl opacity-80">Registered Doctors Practising in India</p>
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
                            The demand for skilled medical professionals is growing at an unprecedented pace worldwide. Whether you practise in India or specialise globally, the opportunities are immense and deeply impactful.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8">
                        {/* India Opportunities */}
                        <Card className="border-rose-500/10 shadow-lg hover:shadow-xl transition-all duration-300">
                            <CardHeader>
                                <div className="w-12 h-12 rounded-lg bg-orange-100 flex items-center justify-center mb-4 text-orange-600">
                                    <MapPin className="w-6 h-6" />
                                </div>
                                <CardTitle className="text-2xl font-bold">Opportunities in India</CardTitle>
                                <CardDescription>A Nation Expanding Its Healthcare Footprint</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <ul className="space-y-3">
                                    <li className="flex gap-3 items-start">
                                        <TrendingUp className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                                        <span className="text-muted-foreground">Surging demand in <strong>Specialist Care, Medical Research</strong>, and <strong>Telemedicine</strong> across urban and rural India alike.</span>
                                    </li>
                                    <li className="flex gap-3 items-start">
                                        <Building2 className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                                        <span className="text-muted-foreground">Rapid expansion of <strong>AIIMS campuses, Corporate Hospital Chains</strong>, and <strong>Ayushman Bharat</strong> healthcare infrastructure nationwide.</span>
                                    </li>
                                    <li className="flex gap-3 items-start">
                                        <DollarSign className="w-5 h-5 text-yellow-500 shrink-0 mt-0.5" />
                                        <span className="text-muted-foreground">Strong earning trajectory from government service to private practice (₹8–40 LPA for experienced specialists).</span>
                                    </li>
                                </ul>
                            </CardContent>
                        </Card>

                        {/* Worldwide Opportunities */}
                        <Card className="border-rose-500/10 shadow-lg hover:shadow-xl transition-all duration-300">
                            <CardHeader>
                                <div className="w-12 h-12 rounded-lg bg-rose-100 flex items-center justify-center mb-4 text-rose-600">
                                    <Globe className="w-6 h-6" />
                                </div>
                                <CardTitle className="text-2xl font-bold">Opportunities Worldwide</CardTitle>
                                <CardDescription>Innovation & Specialist Excellence</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <ul className="space-y-3">
                                    <li className="flex gap-3 items-start">
                                        <BookOpen className="w-5 h-5 text-purple-500 shrink-0 mt-0.5" />
                                        <span className="text-muted-foreground">World-leading medical research institutions in <strong>USA, Germany, and the UK</strong> pioneering breakthroughs in oncology, genetics, and immunology.</span>
                                    </li>
                                    <li className="flex gap-3 items-start">
                                        <Heart className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                                        <span className="text-muted-foreground">Explosive growth in <strong>Precision Medicine</strong> and <strong>Gene Therapy</strong> research and clinical practice across North America and Europe.</span>
                                    </li>
                                    <li className="flex gap-3 items-start">
                                        <DollarSign className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                                        <span className="text-muted-foreground">Exceptional earning potential with global median wages exceeding <strong>$220,000/year</strong> for specialist physicians in the USA.</span>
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
                            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">Medical Specializations</h2>
                            <p className="text-muted-foreground text-lg">
                                Discover the diverse disciplines that save and transform lives every day. Each specialty offers unique challenges and extraordinary purpose.
                            </p>
                        </div>
                        <Button variant="outline">View All Courses</Button>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {specializations.map((spec, index) => (
                            <Card key={index} className="group flex flex-col sm:flex-row overflow-hidden border-muted hover:border-rose-500/50 transition-all duration-300 hover:shadow-lg h-full">
                                {/* Image Section */}
                                <div className="w-full sm:w-2/5 min-h-[200px] sm:min-h-full bg-rose-50/50 dark:bg-rose-950/20 relative flex items-center justify-center p-6 group-hover:bg-rose-50 dark:group-hover:bg-rose-950/30 transition-colors">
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
                                        <spec.icon className="w-24 h-24 text-rose-600/70 group-hover:text-rose-600 transition-colors duration-300" strokeWidth={1} />
                                    )}
                                </div>

                                {/* Content Section */}
                                <div className="flex px-6 py-8 sm:w-3/5 flex-col justify-center">
                                    <CardHeader className="p-0 mb-4">
                                        <CardTitle className="text-2xl font-bold group-hover:text-rose-600 dark:group-hover:text-rose-400 transition-colors">
                                            {spec.title}
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent className="p-0 space-y-6">
                                        <p className="text-muted-foreground leading-relaxed">
                                            {spec.description}
                                        </p>
                                        <div className="flex items-center text-sm font-semibold text-rose-600 dark:text-rose-400 hover:underline cursor-pointer group/link">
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
            <section className="py-20 bg-rose-700 text-white relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1551190822-a9333d879b1f?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-10 mix-blend-overlay" />
                <div className="container px-4 md:px-6 mx-auto relative z-10">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-5xl font-heading font-bold mb-6">World-Class Medical Education</h2>
                        <p className="text-white/80 max-w-2xl mx-auto text-lg">
                            Unlock your potential at the world's most prestigious medical schools and clinical training institutions.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-12 lg:gap-24">
                        {/* India List */}
                        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20">
                            <div className="flex items-center gap-3 mb-8">
                                <div className="p-3 bg-white/20 rounded-lg">
                                    <span className="text-2xl">🇮🇳</span>
                                </div>
                                <h3 className="text-2xl font-bold">Top Medical Colleges in India</h3>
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
                                <h3 className="text-2xl font-bold">Top Medical Schools Worldwide</h3>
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
                    <div className="bg-rose-900 rounded-3xl p-8 md:p-16 text-center text-white relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-16 opacity-10">
                            <GraduationCap className="w-64 h-64" />
                        </div>
                        <div className="relative z-10 max-w-3xl mx-auto space-y-8">
                            <h2 className="text-3xl md:text-5xl font-bold font-heading">Ready to Begin Your Medical Journey?</h2>
                            <p className="text-lg md:text-xl text-white/80">
                                Get expert guidance on college selection, entrance exams like NEET UG, NEET PG, and USMLE, and career paths. Your journey to becoming a medical professional starts here.
                            </p>
                            <Button size="lg" className="bg-white text-rose-900 hover:bg-gray-100 font-bold px-8 py-6 text-lg rounded-full">
                                Book Free Counseling
                            </Button>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    )
}