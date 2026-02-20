import { HeroSection } from "@/components/home/hero-section"
import { StatsSection } from "@/components/home/stats-section"
import { CategoriesSection } from "@/components/home/top-categories-section"
import { CollegesSection } from "@/components/home/Colleges-and-university"
import { StudyPlace } from "@/components/home/study-place"
import Subscribe from "@/components/home/subscribe"
import { AdmissionGuide } from "@/components/home/admission-guide"
import { NewsBlogs } from "@/components/home/news-blogs"
import CompareColleges from "@/components/home/compare-colleges"
import { StudentsReview } from "@/components/home/students-review"
import { CareerPlacements } from "@/components/home/career-placements"
import { SponsorsSection } from "@/components/home/sponsors-section"

export default function HomePage() {
    return (
        <>
            <HeroSection />
            <StatsSection />
            <CategoriesSection />
            <CollegesSection />
            <StudyPlace />
            <CompareColleges />
            <CareerPlacements />
            <Subscribe />
            <AdmissionGuide />
            <StudentsReview />
            <SponsorsSection />
            <NewsBlogs />
        </>
    )
}
