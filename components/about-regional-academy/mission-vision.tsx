"use client"

import Image from "next/image"
import { Target, Lightbulb } from "lucide-react"

export function MissionVision() {
    return (
        <section className="py-16 md:py-24 bg-white overflow-hidden">
            <div className="container mx-auto px-4 max-w-6xl">
                <div className="flex flex-col gap-12 md:gap-24">

                    {/* Mission Card */}
                    <div className="group relative flex flex-col md:flex-row items-center gap-8 md:gap-16">
                        {/* Illustration Side */}
                        <div className="w-full md:w-1/2 relative">
                            <div className="absolute inset-0 bg-blue-100/50 rounded-full blur-3xl transform -translate-x-10 scale-90" />
                            <div className="relative z-10 p-4 transition-transform duration-500 group-hover:scale-105">
                                <Image
                                    src="/about/Business mission-bro.svg"
                                    alt="Our Mission Illustration"
                                    width={500}
                                    height={400}
                                    className="w-full h-auto drop-shadow-lg"
                                />
                            </div>
                        </div>

                        {/* Content Side */}
                        <div className="w-full md:w-1/2 space-y-6">
                            <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-600 rounded-full text-sm font-semibold tracking-wide border border-blue-100">
                                <Target className="w-4 h-4" />
                                <span>OUR MISSION</span>
                            </div>

                            <h2 className="text-3xl md:text-5xl font-heading font-bold text-slate-900 leading-tight">
                                Guiding Dreams to Reality with <span className="text-blue-600">Unparalleled Expertise!</span>
                            </h2>

                            <p className="text-lg text-slate-600 leading-relaxed">
                                At Regional Academy, our mission is to connect with aspiring students and parents, transforming educational aspirations into tangible realities. We are committed to providing comprehensive information about colleges, engaging in personalized curriculum discussions, and crafting budget-friendly plans that align with individual goals.
                            </p>

                            {/* Decorative line */}
                            <div className="w-20 h-1.5 bg-gradient-to-r from-blue-600 to-cyan-400 rounded-full" />
                        </div>
                    </div>

                    {/* Vision Card (Reversed Layout) */}
                    <div className="group relative flex flex-col md:flex-row-reverse items-center gap-8 md:gap-16">
                        {/* Illustration Side */}
                        <div className="w-full md:w-1/2 relative">
                            <div className="absolute inset-0 bg-emerald-100/50 rounded-full blur-3xl transform translate-x-10 scale-90" />
                            <div className="relative z-10 p-4 transition-transform duration-500 group-hover:scale-105">
                                <Image
                                    src="/about/House restyling-bro.svg"
                                    alt="Our Vision Illustration"
                                    width={500}
                                    height={400}
                                    className="w-full h-auto drop-shadow-lg"
                                />
                            </div>
                        </div>

                        {/* Content Side */}
                        <div className="w-full md:w-1/2 space-y-6">
                            <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-50 text-emerald-600 rounded-full text-sm font-semibold tracking-wide border border-emerald-100">
                                <Lightbulb className="w-4 h-4" />
                                <span>OUR VISION</span>
                            </div>

                            <h2 className="text-3xl md:text-5xl font-heading font-bold text-slate-900 leading-tight">
                                Igniting dreams, building paths, <span className="text-emerald-600">shaping futures together.</span>
                            </h2>

                            <p className="text-lg text-slate-600 leading-relaxed">
                                We envision a world where education is not just a destination, but a vibrant journey paved with empowered choices and limitless possibilities. We see every student as a spark ready to ignite, and ourselves as the guides, fanning flames of passion and illuminating the path to their ideal college.
                            </p>

                            {/* Decorative line */}
                            <div className="w-20 h-1.5 bg-gradient-to-r from-emerald-500 to-lime-400 rounded-full" />
                        </div>
                    </div>

                </div>
            </div>
        </section>
    )
}
