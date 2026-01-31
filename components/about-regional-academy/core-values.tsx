"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Users, GraduationCap, CheckCircle2 } from "lucide-react"

export function CoreValues() {
    return (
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
    )
}
