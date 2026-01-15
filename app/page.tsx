import { TopBar } from "@/components/top-bar"
import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { StatsSection } from "@/components/stats-section"
import { CategoriesSection } from "@/components/categories-section"
import { CollegesSection } from "@/components/Colleges-and-university"
import { StudyPlace } from "@/components/study-place"
import { Subscribe } from "@/components/subscribe"
import { AdmissionGuide } from "@/components/admission-guide"
import { NewsBlogs } from "@/components/news-blogs"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <TopBar />
      <Header />
      <HeroSection />
      <StatsSection />
      <CategoriesSection />
      <CollegesSection />
      <StudyPlace />
      <Subscribe />
      <AdmissionGuide />
      <NewsBlogs />
      <Footer />
    </main>
  )
}
