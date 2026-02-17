"use client"

import Image from "next/image"
import Link from "next/link"
import { MapPin, Clock, Users, Briefcase, Download, ArrowRight, Star } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

export interface CollegeCardData {
    name: string
    location: string
    duration: string
    students: string
    salary: string
    image: string
    slug?: string
    country?: string
    type?: string
    rating?: number
    affiliation?: string
    description?: string
    tags?: string[]
}

interface CollegeWideCardProps {
    college: CollegeCardData
    index: number
}

export function CollegeWideCard({ college, index }: CollegeWideCardProps) {
    const detailLink = college.slug && college.country && college.type
        ? `/${college.country}/${college.type}/${college.slug}`
        : "#"

    return (
        <Card className="group relative overflow-hidden rounded-2xl border border-border/60 shadow-sm hover:shadow-xl transition-all duration-500 p-0 gap-0 bg-card">
            <div className="flex flex-col md:flex-row h-full">
                {/* Image Section */}
                <div className="relative w-full md:w-[340px] lg:w-[400px] h-52 md:h-auto shrink-0 overflow-hidden">
                    <Image
                        src={college.image}
                        alt={college.name}
                        fill
                        sizes="(max-width: 768px) 100vw, 400px"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    {/* Overlay gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                    {/* Rank badge */}
                    <div className="absolute top-3 left-3">
                        <Badge className="bg-white/90 backdrop-blur-sm text-foreground shadow-md border-none font-bold text-sm px-3 py-1">
                            #{index + 1}
                        </Badge>
                    </div>

                    {/* Download brochure button */}
                    <Button
                        size="sm"
                        className="absolute bottom-3 left-3 gap-2 h-auto py-1.5 px-3 bg-gradient-to-br from-gray-900/90 via-indigo-950/90 to-primary/90 backdrop-blur-sm border-none shadow-lg hover:opacity-90 transition-opacity text-white cursor-pointer"
                    >
                        <Download className="w-3.5 h-3.5" />
                        <span className="text-xs font-medium">Download Brochure</span>
                    </Button>
                </div>

                {/* Content Section */}
                <div className="flex flex-col flex-1 p-5 md:p-6 lg:p-8 justify-between min-h-0">
                    {/* Top: Title & Location */}
                    <div>
                        {/* Tags row */}
                        <div className="flex flex-wrap items-center gap-2 mb-3">
                            {college.tags?.map((tag, i) => (
                                <Badge key={i} variant="secondary" className="text-[10px] uppercase tracking-wider font-semibold rounded-full px-2.5 py-0.5 bg-primary/5 text-primary border-primary/15">
                                    {tag}
                                </Badge>
                            ))}
                            {college.affiliation && (
                                <Badge variant="secondary" className="text-[10px] uppercase tracking-wider font-semibold rounded-full px-2.5 py-0.5 bg-emerald-500/5 text-emerald-600 border-emerald-500/15">
                                    {college.affiliation}
                                </Badge>
                            )}
                        </div>

                        <Link href={detailLink}>
                            <h3 className="font-heading text-lg md:text-xl lg:text-2xl font-bold text-foreground group-hover:text-primary transition-colors duration-300 mb-2 line-clamp-2">
                                {college.name}
                            </h3>
                        </Link>

                        <div className="flex items-center gap-1.5 text-sm text-muted-foreground mb-3">
                            <MapPin className="w-3.5 h-3.5 shrink-0" />
                            <span>{college.location}</span>
                        </div>

                        {college.description && (
                            <p className="text-sm text-muted-foreground/80 leading-relaxed line-clamp-2 mb-4 hidden md:block">
                                {college.description}
                            </p>
                        )}

                        {/* Rating */}
                        {college.rating && (
                            <div className="flex items-center gap-1 mb-4">
                                {[...Array(5)].map((_, i) => (
                                    <Star
                                        key={i}
                                        className={`w-3.5 h-3.5 ${i < Math.floor(college.rating!)
                                            ? 'fill-amber-400 text-amber-400'
                                            : 'fill-muted text-muted'
                                            }`}
                                    />
                                ))}
                                <span className="text-xs text-muted-foreground ml-1">
                                    ({college.rating}/5)
                                </span>
                            </div>
                        )}
                    </div>

                    {/* Bottom: Stats & CTA */}
                    <div>
                        {/* Stats row */}
                        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 py-4 border-t border-border/50">
                            <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                                <Clock className="w-4 h-4 text-primary/70" />
                                <span>{college.duration}</span>
                            </div>
                            <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                                <Users className="w-4 h-4 text-primary/70" />
                                <span>{college.students}</span>
                            </div>
                            <Badge
                                variant="secondary"
                                className="flex items-center gap-1.5 text-xs font-semibold text-emerald-600 bg-emerald-50 hover:bg-emerald-100 rounded-full py-1 px-3 border-none"
                            >
                                <Briefcase className="w-3 h-3" />
                                {college.salary}
                            </Badge>
                        </div>

                        {/* Action row */}
                        <div className="flex items-center gap-3 mt-3">
                            <Link href={detailLink} className="flex-1 sm:flex-none">
                                <Button className="w-full sm:w-auto gap-2 rounded-full px-6 bg-primary hover:bg-primary/90 cursor-pointer">
                                    View Details
                                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                                </Button>
                            </Link>
                            <Button variant="outline" className="rounded-full px-5 hidden sm:flex cursor-pointer">
                                Compare
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </Card>
    )
}
