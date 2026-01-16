import { TopBar } from "@/components/home/top-bar"
import { Header } from "@/components/home/header"
import { HeroSection } from "@/components/home/hero-section"
import { StatsSection } from "@/components/home/stats-section"
import { CategoriesSection } from "@/components/home/categories-section"
import { CollegesSection } from "@/components/home/Colleges-and-university"
import { StudyPlace } from "@/components/home/study-place"
import { Subscribe } from "@/components/home/subscribe"
import { AdmissionGuide } from "@/components/home/admission-guide"
import { NewsBlogs } from "@/components/home/news-blogs"
import { Footer } from "@/components/home/footer"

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
