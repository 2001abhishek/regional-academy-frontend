"use client"

import Image from "next/image"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Target, Lightbulb, TrendingUp, Users, GraduationCap, Building2, Quote, Award, CheckCircle2 } from "lucide-react"
import { WhyRegionalAcademy } from "@/components/home/WhyRegionalAcademy"

export default function AboutRegionalAcademy() {
    return (
        <div className="min-h-screen bg-background animate-fade-in">

            {/* ================= HERO SECTION ================= */}
            {/* ================= HERO SECTION ================= */}
            <section className="relative py-20 md:py-32 overflow-hidden border-b border-border">
                {/* Background Image & Overlay */}
                <div className="absolute inset-0 z-0">
                    <Image
                        src="/about/about-section-banner.png"
                        alt="About Regional Academy"
                        fill
                        className="object-cover blur-[2px]"
                        priority
                    />
                    <div className="absolute inset-0 bg-black/60" />
                </div>

                <div className="container mx-auto px-4 relative z-10 text-center text-white">
                    <Badge className="mb-6 px-4 py-1.5 text-sm font-medium bg-white/10 text-white hover:bg-white/20 transition-colors border-white/20 backdrop-blur-sm">
                        Empowering Futures Since 2015
                    </Badge>
                    <h1 className="text-4xl md:text-6xl font-bold font-heading text-primary mb-6 leading-tight drop-shadow-md">
                        About <span className="text-primary-foreground">Regional Academy</span>
                    </h1>
                    <p className="text-lg md:text-xl text-white/90 max-w-3xl mx-auto leading-relaxed drop-shadow-sm font-medium">
                        A trusted partner in shaping bright futures. We navigate your educational journey with personalized guidance and tailored solutions.
                    </p>
                </div>
            </section>

            {/* ================= CEO MESSAGE ================= */}
            <section className="py-16 md:py-24 bg-white relative">
                <div className="container mx-auto px-4 max-w-6xl">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        {/* Image Side - Order 2 on mobile to be below text, or Order 1? Usually text first or image first? 
                Let's put Text on Left (Order 1) and Image on Right (Order 2) for standard layout.
            */}
                        <div className="relative order-2 md:order-2">
                            <div className="relative h-[500px] w-full rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
                                {/* Provide a fallback if image is missing, but user said it exists */}
                                <Image
                                    src="/about/sanjay_kumar_sahoo.jpeg"
                                    alt="Sanjay Kumar Sahoo, CEO"
                                    fill
                                    className="object-cover object-top"
                                />
                                <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/80 to-transparent p-6 pt-20">
                                    <p className="text-white font-bold text-xl">Sanjay Kumar Sahoo</p>
                                    <p className="text-white/80 text-sm">CEO, Regional Academy</p>
                                </div>
                            </div>
                            {/* Decorative Element */}
                            <div className="absolute -z-10 top-10 -right-10 w-full h-full border-2 border-primary/20 rounded-2xl hidden md:block" />
                        </div>

                        {/* Text Side */}
                        <div className="order-1 md:order-1 relative w-full flex justify-center md:block">
                            {/* Letter Paper Container */}
                            <div
                                className="bg-[#fffdf5] w-full p-8 md:p-10 shadow-xl border border-stone-100 relative mx-auto md:mx-0 max-w-lg md:max-w-none rotate-1 md:rotate-2 hover:rotate-0 transition-transform duration-500 origin-center z-10"
                                style={{ fontFamily: 'var(--font-dancing), cursive' }}
                            >
                                {/* Pin or Tape visual (Optional, keeping simple for now) */}

                                <div className="text-stone-800 text-lg md:text-xl space-y-4 leading-relaxed">
                                    <p className="font-bold text-2xl md:text-3xl text-primary/80 mb-4 not-italic">
                                        Dear Future Student,
                                    </p>
                                    <p>
                                        Before you set sail on your career journey, I urge you to once visit Regional Academy. Our doors are open, waiting to welcome you with personalized guidance and tailored solutions.
                                    </p>
                                    <p>
                                        At Regional Academy, we don't just map out careers; we sculpt them. Our team of experts is dedicated to understanding your aspirations, charting your course, and steering you toward success.
                                    </p>
                                    <p>
                                        So, before you take the plunge into the unknown, drop by Regional Academy. Let us be your compass in the sea of career possibilities.
                                    </p>

                                    <div className="pt-6 mt-4 border-t border-stone-200/50">
                                        <p className="font-bold text-xl md:text-2xl">See you soon!</p>
                                        <p className="text-stone-600">Warm regards,</p>
                                        {/* Signature visual could go here if image available */}
                                        <p className="mt-2 font-heading font-bold text-lg not-italic text-primary">Sanjay Kumar Sahoo</p>
                                        <p className="text-sm font-sans text-muted-foreground not-italic">CEO, Regional Academy</p>
                                    </div>
                                </div>
                            </div>

                            {/* Backing paper effect for depth */}
                            <div className="absolute top-0 left-0 w-full h-full bg-white border border-stone-200 shadow-sm -rotate-2 scale-[1.02] -z-10 rounded-sm" />
                        </div>
                    </div>
                </div>
            </section>

                        <WhyRegionalAcademy/>        
            

            {/* ================= GROWTH & TRACK RECORD ================= */}
            <section className="py-16 md:py-24 bg-muted/30">
                <div className="container mx-auto px-4 max-w-6xl">
                    <div className="flex flex-col md:flex-row items-end justify-between mb-12 gap-6">
                        <div>
                            <h2 className="text-3xl font-heading font-bold text-foreground mb-4">Our Growth Story</h2>
                            <p className="text-muted-foreground max-w-xl">
                                From our inception in 2015 to becoming a beacon of guidance in 2025.
                            </p>
                        </div>
                    </div>

                    {/* Animated Progress / Timeline */}
                    <div className="mb-16 bg-white p-8 rounded-2xl shadow-sm border border-border">
                        <div className="relative pt-8 pb-4">
                            {/* Timeline Line */}
                            <div className="absolute top-1/2 left-0 w-full h-1 bg-gray-100 -translate-y-1/2 rounded-full overflow-hidden">
                                <div className="h-full bg-gradient-to-r from-primary to-secondary w-full origin-left animate-[width_2s_ease-out]" />
                            </div>

                            {/* Points */}
                            <div className="relative flex justify-between w-full">
                                <div className="flex flex-col items-center gap-4">
                                    <div className="w-4 h-4 rounded-full bg-primary ring-4 ring-white shadow-md z-10" />
                                    <div className="text-center">
                                        <span className="font-bold text-foreground block">2015</span>
                                        <span className="text-xs text-muted-foreground">Inception</span>
                                    </div>
                                </div>
                                <div className="flex flex-col items-center gap-4">
                                    <div className="w-4 h-4 rounded-full bg-primary ring-4 ring-white shadow-md z-10" />
                                    <div className="text-center">
                                        <span className="font-bold text-foreground block">10,000+</span>
                                        <span className="text-xs text-muted-foreground">Admissions</span>
                                    </div>
                                </div>
                                <div className="flex flex-col items-center gap-4">
                                    <div className="w-4 h-4 rounded-full bg-primary ring-4 ring-white shadow-md z-10" />
                                    <div className="text-center">
                                        <span className="font-bold text-foreground block">250+</span>
                                        <span className="text-xs text-muted-foreground">Colleges</span>
                                    </div>
                                </div>
                                <div className="flex flex-col items-center gap-4">
                                    <div className="w-4 h-4 rounded-full bg-primary ring-4 ring-white shadow-md z-10" />
                                    <div className="text-center">
                                        <span className="font-bold text-foreground block">2025</span>
                                        <span className="text-xs text-muted-foreground">Global Network</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Stats Grid */}
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                        <Card className="border-none shadow-md bg-gradient-to-br from-primary/5 to-transparent">
                            <CardContent className="p-6 text-center space-y-2">
                                <Users className="w-8 h-8 text-primary mx-auto mb-2" />
                                <h3 className="text-3xl font-bold text-foreground">10,000+</h3>
                                <p className="text-sm text-muted-foreground font-medium">Successful Admissions</p>
                            </CardContent>
                        </Card>
                        <Card className="border-none shadow-md bg-gradient-to-br from-indigo-50 to-transparent">
                            <CardContent className="p-6 text-center space-y-2">
                                <Building2 className="w-8 h-8 text-indigo-500 mx-auto mb-2" />
                                <h3 className="text-3xl font-bold text-foreground">250+</h3>
                                <p className="text-sm text-muted-foreground font-medium">Partner Colleges</p>
                            </CardContent>
                        </Card>
                        <Card className="border-none shadow-md bg-gradient-to-br from-pink-50 to-transparent">
                            <CardContent className="p-6 text-center space-y-2">
                                <Award className="w-8 h-8 text-pink-500 mx-auto mb-2" />
                                <h3 className="text-3xl font-bold text-foreground">10+</h3>
                                <p className="text-sm text-muted-foreground font-medium">Years of Excellence</p>
                            </CardContent>
                        </Card>
                        <Card className="border-none shadow-md bg-gradient-to-br from-orange-50 to-transparent">
                            <CardContent className="p-6 text-center space-y-2">
                                <TrendingUp className="w-8 h-8 text-orange-500 mx-auto mb-2" />
                                <h3 className="text-3xl font-bold text-foreground">98%</h3>
                                <p className="text-sm text-muted-foreground font-medium">Student Satisfaction</p>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </section>

            {/* ================= MISSION & VISION ================= */}
            <section className="py-16 md:py-24 bg-white">
                <div className="container mx-auto px-4 max-w-6xl">
                    <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
                        {/* Mission */}
                        <Card className="overflow-hidden border-none shadow-xl bg-gradient-to-br from-cyan-500 to-blue-600 text-white relative">
                            <CardContent className="p-8 md:p-12 relative z-10">
                                <div className="bg-white/20 p-3 rounded-xl w-fit mb-6">
                                    <Target className="w-8 h-8 text-white" />
                                </div>
                                <h3 className="text-3xl font-heading font-bold mb-4">Our Mission</h3>
                                <h4 className="text-xl font-medium mb-4 opacity-90">
                                    Guiding Dreams to Reality with Unparalleled Expertise!
                                </h4>
                                <p className="leading-relaxed opacity-90">
                                    At Regional Academy, our mission is to connect with aspiring students and parents, transforming educational aspirations into tangible realities. We are committed to providing comprehensive information about colleges, engaging in personalized curriculum discussions, and crafting budget-friendly plans that align with individual goals.
                                </p>
                            </CardContent>
                            {/* Decorative */}
                            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
                        </Card>

                        {/* Vision */}
                        <Card className="overflow-hidden border-none shadow-xl bg-gradient-to-br from-lime-500 to-green-600 text-white relative">
                            <CardContent className="p-8 md:p-12 relative z-10">
                                <div className="bg-white/20 p-3 rounded-xl w-fit mb-6">
                                    <Lightbulb className="w-8 h-8 text-white" />
                                </div>
                                <h3 className="text-3xl font-heading font-bold mb-4">Our Vision</h3>
                                <h4 className="text-xl font-medium mb-4 opacity-90">
                                    Igniting dreams, building paths, shaping futures together.
                                </h4>
                                <p className="leading-relaxed opacity-90">
                                    We envision a world where education is not just a destination, but a vibrant journey paved with empowered choices and limitless possibilities. We see every student as a spark ready to ignite, and ourselves as the guides, fanning flames of passion and illuminating the path to their ideal college.
                                </p>
                            </CardContent>
                            {/* Decorative */}
                            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
                        </Card>
                    </div>
                </div>
            </section>

            {/* ================= PARTNERS / WHO WE WORK WITH ================= */}
            <section className="py-16 md:py-24 bg-muted/20 border-t border-b border-border">
                <div className="container mx-auto px-4 max-w-7xl text-center">
                    <h2 className="text-3xl font-heading font-bold text-foreground mb-8">Who We Work With</h2>
                    <p className="text-muted-foreground max-w-2xl mx-auto mb-12">
                        We have established strong partnerships with prestigious universities and colleges across India and abroad.
                    </p>

                    {/* Partner Logos Grid (Placeholders for now, using names) */}
                    <div className="flex flex-wrap justify-center gap-4 md:gap-8 opacity-70">
                        {[
                            "Kalinga Institute of Industrial Technology (KIIT)",
                            "Siksha 'O' Anusandhan (SOA)",
                            "Centurion University",
                            "C. V. Raman Global University",
                            "GIET University",
                            "Gandhi Institute for Technology (GIFT)",
                            "Silicon Institute of Technology",
                            "Trident Academy of Technology",
                            "NIST Berhampur",
                            "Sri Sri University"
                        ].map((name, i) => (
                            <div key={i} className="bg-white px-6 py-3 rounded-full border border-border shadow-sm flex items-center gap-2 font-medium text-sm text-foreground hover:shadow-md hover:scale-105 transition-all cursor-default">
                                <Building2 className="w-4 h-4 text-primary/50" />
                                {name}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ================= VALUES / APPROACH ================= */}
            <section className="py-16 md:py-24 bg-white">
                <div className="container mx-auto px-4 max-w-6xl">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-heading font-bold text-foreground mb-4">Our Core Values</h2>
                        <p className="text-muted-foreground">The pillars that define our approach and success.</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            {
                                title: "Student-First Approach",
                                desc: "Every decision we make is centered around the student's best interest, ensuring their career goals are prioritized.",
                                icon: GraduationCap
                            },
                            {
                                title: "Transparency & Integrity",
                                desc: "We maintain 100% transparency in our admission guidance and fee structures, building lasting trust with families.",
                                icon: CheckCircle2
                            },
                            {
                                title: "Personalized Guidance",
                                desc: "We understand that every student is unique. Our solutions are tailored to individual strengths and aspirations.",
                                icon: Users
                            }
                        ].map((val, i) => (
                            <Card key={i} className="group hover:border-primary/50 hover:shadow-lg transition-all duration-300">
                                <CardContent className="p-8 text-center space-y-4">
                                    <div className="w-16 h-16 mx-auto bg-primary/5 rounded-full flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                                        <val.icon className="w-8 h-8 text-primary" />
                                    </div>
                                    <h3 className="text-xl font-bold text-foreground">{val.title}</h3>
                                    <p className="text-muted-foreground leading-relaxed text-sm">
                                        {val.desc}
                                    </p>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* ================= CTA ================= */}

        </div>
    )
}