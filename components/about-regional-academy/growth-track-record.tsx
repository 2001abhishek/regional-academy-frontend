"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Users, Building2, Award, TrendingUp } from "lucide-react"

export function GrowthTrackRecord() {
    return (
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
    )
}
