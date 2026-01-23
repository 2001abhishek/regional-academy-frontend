"use client"

import { ReactNode } from "react"

interface DetailsContainerProps {
    children: ReactNode
    className?: string
}

export function DetailsContainer({ children, className = "" }: DetailsContainerProps) {
    return (
        <div className={`container max-w-screen-xl mx-auto px-4 ${className}`}>
            {/* Main content grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
                {/* Left sidebar - Sticky navigation/quick links */}
                <aside className="lg:col-span-1 hidden lg:block">
                    <div className="sticky top-24 space-y-4">
                        <div className="bg-card rounded-xl p-6 border border-border">
                            <h3 className="font-semibold text-lg mb-4 text-foreground">Quick Links</h3>
                            <ul className="space-y-2 text-sm">
                                <li><a href="#overview" className="text-muted-foreground hover:text-primary transition-colors">Overview</a></li>
                                <li><a href="#courses" className="text-muted-foreground hover:text-primary transition-colors">Courses Offered</a></li>
                                <li><a href="#admissions" className="text-muted-foreground hover:text-primary transition-colors">Admissions</a></li>
                                <li><a href="#placements" className="text-muted-foreground hover:text-primary transition-colors">Placements</a></li>
                                <li><a href="#facilities" className="text-muted-foreground hover:text-primary transition-colors">Facilities</a></li>
                            </ul>
                        </div>
                    </div>
                </aside>

                {/* Main content area */}
                <main className="lg:col-span-2">
                    {children}
                </main>
            </div>
        </div>
    )
}
