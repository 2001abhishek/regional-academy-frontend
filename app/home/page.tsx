import type { Metadata } from "next"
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
import { getInstitutionsList } from "@/app/api/institutions"
import { SponsorsSection } from "@/components/home/sponsors-section"

export const metadata: Metadata = {
    title: "Regional Academy - Your Gateway to Top Colleges | Career Counseling & Admission Guidance",
    description: "Regional Academy is a student-focused admission consulting initiative dedicated to guiding learners toward the right academic paths. Premier career counseling & admission guidance for Engineering, Medical, Management & Law colleges in India & Abroad.",
    keywords: ["Regional Academy", "Career Counseling", "College Admission", "Engineering Admission", "Medical Admission", "Study Abroad", "Education Consultants", "Direct Admission", "Bhubaneswar", "Odisha"],
    alternates: {
        canonical: "https://regionalacademy.co.in/home",
    },
    openGraph: {
        title: "Regional Academy - Your Gateway to Top Colleges",
        description: "Premier career counseling & admission guidance for Engineering, Medical, Management & Law colleges in India & Abroad. Your gateway to top institutions.",
        url: "https://regionalacademy.co.in/home",
        siteName: "Regional Academy",
        images: [
            {
                url: "/opengraph-image.png",
                width: 1200,
                height: 630,
                alt: "Regional Academy - Gateway to Success",
            },
        ],
        locale: "en_US",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: "Regional Academy - Your Gateway to Top Colleges",
        description: "Premier career counseling & admission guidance for Engineering, Medical, Management & Law colleges in India & Abroad.",
        images: ["/opengraph-image.png"],
    },
}

const jsonLd = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: "Regional Academy",
    url: "https://regionalacademy.co.in",
    logo: "https://regionalacademy.co.in/favicon.png",
    description: "Regional Academy is a student-focused admission consulting initiative dedicated to guiding learners toward the right academic paths with clarity.",
    address: {
        "@type": "PostalAddress",
        streetAddress: "613/5636, Shining Villa, 1st Floor Jagamara",
        addressLocality: "Bhubaneswar",
        addressRegion: "Odisha",
        postalCode: "751030",
        addressCountry: "IN",
    },
    sameAs: [
        "https://www.linkedin.com/company/regional-academy",
        "https://www.facebook.com/regionalacademy",
    ],
}

export default function HomePage() {
    // Fetch data on the server
    const colleges = getInstitutionsList()

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <HeroSection />
            <StatsSection />
            <CategoriesSection />
            <CollegesSection colleges={colleges} />
            <StudyPlace />
            <CompareColleges availableColleges={colleges} />
            <CareerPlacements />
            <Subscribe />
            <AdmissionGuide />
            <StudentsReview />
            <SponsorsSection />
            <NewsBlogs />
        </>
    )
}
