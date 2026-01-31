"use client"

import { Calendar, ArrowRight } from "lucide-react"
import Link from "next/link"

interface Update {
    id: string
    title: string
    date: string
    category: string
    link: string
}

interface LatestUpdateProps {
    updates?: Update[]
}

export function LatestUpdate({ updates = [] }: LatestUpdateProps) {
    // Sample data if none provided
    const defaultUpdates: Update[] = [
        {
            id: "1",
            title: "Admission 2026 Application Form Released",
            date: "Jan 15, 2026",
            category: "Admission",
            link: "#",
        },
        {
            id: "2",
            title: "MBA Entrance Exam Dates Announced",
            date: "Jan 10, 2026",
            category: "Exam",
            link: "#",
        },
        {
            id: "3",
            title: "New Engineering Programs Launched",
            date: "Dec 28, 2025",
            category: "Courses",
            link: "#",
        },
    ]

    const displayUpdates = updates.length > 0 ? updates : defaultUpdates

    return (
        <section className="bg-card rounded-xl border border-border p-6">
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-foreground">Latest Updates</h2>
                <Link
                    href="#all-updates"
                    className="text-sm text-primary hover:underline flex items-center gap-1"
                >
                    View All
                    <ArrowRight className="w-4 h-4" />
                </Link>
            </div>

            <div className="space-y-4">
                {displayUpdates.map((update) => (
                    <div
                        key={update.id}
                        className="flex gap-4 p-4 rounded-lg bg-muted hover:bg-muted/80 transition-colors cursor-pointer group"
                    >
                        <div className="flex-shrink-0">
                            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                                <Calendar className="w-6 h-6 text-primary" />
                            </div>
                        </div>

                        <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-2">
                                <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-2">
                                    {update.title}
                                </h3>
                                <span className="text-xs text-primary bg-primary/10 px-2 py-1 rounded-full whitespace-nowrap">
                                    {update.category}
                                </span>
                            </div>
                            <p className="text-sm text-muted-foreground mt-1">{update.date}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}
