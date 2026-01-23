"use client"

import { useState } from "react"

export function NavigationTabs() {
    const [activeTab, setActiveTab] = useState("Info")

    const tabs = [
        "Info",
        "Courses",
        "Distance Education",
        "Admission",
        "Reviews",
        "Faculty",
        "Ranking",
        "Gallery",
        "News & Articles",
    ]

    return (
        <div className="w-full">
            {/* Fully rounded tabs bar */}
            <div className="bg-gradient-to-r from-secondary to-primary rounded-2xl md:rounded-xl shadow-lg overflow-hidden">
                <div className="overflow-x-auto no-scrollbar">
                    <div className="flex items-center min-w-max px-2 md:px-4">
                        {tabs.map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`relative px-4 md:px-6 py-4 text-primary-foreground text-sm md:text-base font-medium transition-colors whitespace-nowrap outline-none
                  ${activeTab === tab ? "text-primary-foreground" : "text-primary-foreground/80 hover:text-primary-foreground hover:bg-white/10"}
                `}
                            >
                                {tab}
                                {activeTab === tab && (
                                    <div className="absolute bottom-0 left-0 w-full h-1 bg-primary-foreground rounded-t-full" />
                                )}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}
