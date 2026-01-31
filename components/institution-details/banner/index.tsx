"use client"

import { Star, MapPin, Building, Users, Download, Bookmark } from "lucide-react"
import Image from "next/image"
import { useState } from "react"
import { NavigationTabs } from "../navigation-tabs"

export interface InstitutionBannerProps {
    name: string
    title: string
    logo: string
    rating: number
    totalReviews: number
    location: string
    established: string
    totalStudents: string
    type: "college" | "university"
}

export function InstitutionBanner({
    name,
    title,
    logo,
    rating,
    totalReviews,
    location,
    established,
    totalStudents,
    type,
}: InstitutionBannerProps) {
    const [isSaved, setIsSaved] = useState(false)

    return (
        <section className="bg-background py-4 md:py-8">
            <div className="container max-w-screen-xl mx-auto px-4">
                {/* Main Banner Card - Fully rounded with extra bottom padding for overlap */}
                <div className="relative bg-gradient-to-r from-[var(--banner-gradient-start)] via-[var(--banner-gradient-middle)] to-[var(--banner-gradient-end)] rounded-2xl md:rounded-3xl p-6 md:p-8 pb-16 md:pb-20 shadow-sm">
                    <div className="flex flex-col md:flex-row gap-6">
                        {/* Logo Box */}
                        <div className="flex-shrink-0">
                            <div className="w-24 h-24 md:w-32 md:h-32 bg-card rounded-xl shadow-sm border border-border flex items-center justify-center p-4">
                                <Image
                                    src={logo || "/placeholder.svg"}
                                    alt={name}
                                    width={100}
                                    height={100}
                                    className="object-contain w-full h-full"
                                />
                            </div>
                        </div>

                        {/* Content Info */}
                        <div className="flex-1">
                            <div className="flex flex-col md:flex-row justify-between items-start gap-4">
                                <div className="flex-1 space-y-3">
                                    <h1 className="font-heading text-xl md:text-2xl lg:text-3xl font-bold text-foreground leading-tight">
                                        {title}
                                    </h1>

                                    {/* Meta Items with Icons */}
                                    <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground font-medium">
                                        <div className="flex items-center gap-1.5">
                                            <MapPin className="w-4 h-4 text-gray" />
                                            {location}
                                        </div>
                                        <div className="hidden md:block text-border">|</div>
                                        <div className="flex items-center gap-1.5">
                                            <div className="w-4 h-4 flex items-center justify-center">
                                                <Building className="w-3.5 h-3.5 text-gray" />
                                            </div>
                                            Estd {established}
                                        </div>
                                        <div className="hidden md:block text-border">|</div>
                                        <div className="flex items-center gap-1.5">
                                            <Users className="w-4 h-4 text-gray" />
                                            {totalStudents}
                                        </div>
                                    </div>

                                    {/* Action Buttons */}
                                    <div className="flex flex-wrap items-center gap-3 pt-2">
                                        <button
                                            onClick={() => setIsSaved(!isSaved)}
                                            className="flex items-center gap-2 px-5 py-2 rounded-md bg-primary text-primary-foreground font-medium text-sm hover:bg-[var(--blue-hover)] transition-colors shadow-sm"
                                        >
                                            <Bookmark className="w-4 h-4" />
                                            {isSaved ? "Saved" : "Save"}
                                        </button>

                                        <button className="flex items-center gap-2 px-5 py-2 rounded-md bg-primary text-primary-foreground font-medium text-sm hover:bg-[var(--blue-hover)] transition-colors shadow-sm">
                                            <Download className="w-4 h-4" />
                                            Download Brochure
                                        </button>
                                    </div>
                                </div>

                                {/* Rating Badge */}
                                <div className="flex-shrink-0 self-start md:self-auto">
                                    <div className="flex items-center gap-1.5 text-foreground font-semibold bg-transparent">
                                        <Star className="w-5 h-5 text-[var(--chart-1)] fill-[var(--chart-1)]" />
                                        <span className="text-lg">{rating}/5</span>
                                        <span className="text-muted-foreground font-normal text-sm ml-1">{totalReviews} Reviews</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Navigation Tabs - Overlapping the banner bottom, narrower width */}
                <div className="-mt-7 md:-mt-7 px-6 md:px-12 relative z-10">
                    <NavigationTabs />
                </div>
            </div>
        </section>
    )
}
