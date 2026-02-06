// Study Abroad specific components
import { StudyAbroadHero } from "@/components/home/study-abroad/hero-section"
import { ForeignUniversities } from "@/components/home/study-abroad/foreign-institutions-cards"

// Shared components from home
import { StatsSection } from "@/components/home/stats-section"
import { CategoriesSection } from "@/components/home/top-categories-section"
import Subscribe from "@/components/home/subscribe"
import { AdmissionGuide } from "@/components/home/admission-guide"
import { NewsBlogs } from "@/components/home/news-blogs"
import { CareerPlacements } from "@/components/home/career-placements"

export default function StudyAbroad() {

    return (
        <>
            {/* Study Abroad Specific Sections */}
            <StudyAbroadHero />
            <StatsSection />
            <ForeignUniversities />

            {/* Shared Sections from Home */}
            <CategoriesSection />
            <CareerPlacements />
            <Subscribe />
            <AdmissionGuide />
            <NewsBlogs />
        </>
    )
}