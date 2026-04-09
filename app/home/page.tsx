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
    return (
        <div style={{ minHeight: "80vh", display: "flex", justifyContent: "center", alignItems: "center" }}>
            <img
                src="/out-of-service/d14b75220b82b1484e35273c7dd7128fcae530f32eb2e0038f74b9e14209976d.jpeg"
                alt="Out of Service JPEG"
                style={{ maxWidth: "45vw", height: "auto", marginRight: "2vw", objectFit: "contain" }}
            />
            <img
                src="/out-of-service/1166a2efb41d6fd5ce58fde976fb30a46a9c1a5ae053fb88b90d9f7ea5754dbc.gif"
                alt="Out of Service GIF"
                style={{ maxWidth: "45vw", height: "auto", objectFit: "contain" }}
            />
        </div>
    )
}
