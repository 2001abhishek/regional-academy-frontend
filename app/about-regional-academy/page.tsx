"use client"

import { AboutHero } from "@/components/about-regional-academy/about-hero"
import { CeoMessage } from "@/components/about-regional-academy/ceo-message"
import { GrowthTrackRecord } from "@/components/about-regional-academy/growth-track-record"
import { MissionVision } from "@/components/about-regional-academy/mission-vision"
import { Partners } from "@/components/about-regional-academy/partners"
import { CoreValues } from "@/components/about-regional-academy/core-values"
import { WhyRegionalAcademy } from "@/components/about-regional-academy/why-regional-academy"

export default function AboutRegionalAcademy() {
    return (
        <div className="min-h-screen bg-background animate-fade-in">
            <AboutHero />
            <CeoMessage />
            <WhyRegionalAcademy />
            <GrowthTrackRecord />
            <MissionVision />
            <Partners />
            <CoreValues />
        </div>
    )
}