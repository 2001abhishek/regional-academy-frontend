"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Target, Lightbulb } from "lucide-react"

export function MissionVision() {
    return (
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
    )
}
