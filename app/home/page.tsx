import { HeroSection } from "@/components/home/hero-section"
import { StatsSection } from "@/components/home/stats-section"
import { CategoriesSection } from "@/components/home/categories-section"
import { CollegesSection } from "@/components/home/Colleges-and-university"
import { StudyPlace } from "@/components/home/study-place"
import { Subscribe } from "@/components/home/subscribe"
import { AdmissionGuide } from "@/components/home/admission-guide"
import { NewsBlogs } from "@/components/home/news-blogs"

export default function HomePage() {
    return (
        <>
            <HeroSection />
            <StatsSection />
            <CategoriesSection />
            <CollegesSection />
            <StudyPlace />
            <Subscribe />
            <AdmissionGuide />
            <NewsBlogs />
        </>
    )
}
