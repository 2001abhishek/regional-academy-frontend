import { Metadata } from "next"
import { Search, SlidersHorizontal, GraduationCap } from "lucide-react"
import { CollegeWideCard, CollegeCardData } from "@/components/popular-colleges/college-wide-card"

export const metadata: Metadata = {
    title: "Popular Colleges & Universities | Regional Academy",
    description:
        "Explore top colleges and universities across India. Compare courses, fees, placements, and more. Find the right institution for your career.",
}

// All colleges data — will grow as you add more
const allColleges: CollegeCardData[] = [
    {
        name: "KIIT University",
        location: "Bhubaneswar, Odisha | UGC",
        duration: "4 Years",
        students: "30,000+ Students",
        salary: "Avg. 6-8 LPA",
        image: "/popular-colleges/KIIT-UNIVERSITY.png",
        slug: "kiit-university-bhubaneswar",
        country: "india",
        type: "university",
        rating: 4.5,
        affiliation: "NAAC A++",
        description:
            "Kalinga Institute of Industrial Technology (KIIT) is a premier deemed-to-be university ranked 27th overall by NIRF 2025, offering world-class education across engineering, management, law, and medical sciences.",
        tags: ["Deemed University", "NIRF #27"],
    },
    {
        name: "SOA University (Siksha 'O' Anusandhan)",
        location: "Bhubaneswar, Odisha | UGC",
        duration: "4 Years",
        students: "20,000+ Students",
        salary: "Avg. 4-6 LPA",
        image: "/popular-colleges/SOA-UNIVERSITY.png",
        slug: "soa-university-bhubaneswar",
        country: "india",
        type: "university",
        rating: 4.2,
        affiliation: "NAAC A++",
        description:
            "Siksha 'O' Anusandhan (SOA) is a deemed-to-be university known for its strong emphasis on research and innovation, offering programs in engineering, medicine, pharmacy, and management.",
        tags: ["Deemed University", "Research Focused"],
    },
    {
        name: "Birla Global University",
        location: "Bhubaneswar, Odisha | UGC",
        duration: "4 Years",
        students: "5,000+ Students",
        salary: "Avg. 5-7 LPA",
        image: "/popular-colleges/BIRLA-GLOBAL-UNIVERSITY.png",
        slug: "birla-global-university",
        country: "india",
        type: "university",
        rating: 4.0,
        affiliation: "NAAC B",
        description:
            "Birla Global University (BGU), Bhubaneswar focuses on management, law, communication, and engineering with a fully residential campus and strong corporate connections.",
        tags: ["Private University"],
    },
    {
        name: "C V Raman Global University",
        location: "Bhubaneswar, Odisha | UGC",
        duration: "4 Years",
        students: "10,000+ Students",
        salary: "Avg. 4.5-6.5 LPA",
        image: "/popular-colleges/C-V-RAMANA-GLOBAL-UNIVERSITY.png",
        slug: "c-v-raman-global-university",
        country: "india",
        type: "university",
        rating: 3.8,
        affiliation: "UGC",
        description:
            "C.V. Raman Global University offers a wide range of technical and management programs with a focus on building industry-ready professionals.",
        tags: ["Private University"],
    },
    {
        name: "Silicon University",
        location: "Bhubaneswar, Odisha | UGC",
        duration: "4 Years",
        students: "8,000+ Students",
        salary: "Avg. 5-8 LPA",
        image: "/popular-colleges/SILICON-UNIVERSITY.png",
        slug: "silicon-university",
        country: "india",
        type: "university",
        rating: 4.1,
        affiliation: "UGC",
        description:
            "Silicon University is a well-regarded technology-focused institution in Odisha known for strong placement records and modern campus facilities.",
        tags: ["Private University", "Tech Focused"],
    },
    {
        name: "DRIEMS University",
        location: "Cuttack, Odisha | UGC",
        duration: "4 Years",
        students: "5,000+ Students",
        salary: "Avg. 3.5-5 LPA",
        image: "/popular-colleges/DRIMS-UNIVERSITY.png",
        slug: "driems-university",
        country: "india",
        type: "university",
        rating: 4.0,
        affiliation: "NAAC A",
        description:
            "DRIEMS University is a premier private technical university in Cuttack with a sprawling 160-acre campus, known for its Knowledge Garden library and Career Advisory Cell.",
        tags: ["Private University", "NAAC A"],
    },
    {
        name: "Lovely Professional University",
        location: "Jalandhar, Punjab | UGC",
        duration: "4 Years",
        students: "50,000+ Students",
        salary: "Avg. 6-10 LPA",
        image: "/popular-colleges/LPU.png",
        slug: "lovely-professional-university",
        country: "india",
        type: "university",
        rating: 4.3,
        affiliation: "NAAC A++",
        description:
            "Lovely Professional University (LPU) is one of the largest single-campus universities in India, offering 150+ programs across engineering, management, design, sciences, and more. Known for its vibrant campus life and world-class placement record.",
        tags: ["Private University", "NIRF Ranked", "Mega Campus"],
    },
]

export default function PopularCollegesPage() {
    return (
        <section className="min-h-screen bg-[var(--section-bg)]">
            {/* Hero Banner */}
            <div className="relative bg-gradient-to-br from-[var(--navy)] via-[var(--dark-blue)] to-[var(--deep-blue)] overflow-hidden">
                {/* Decorative elements */}
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-10 left-10 w-72 h-72 bg-primary rounded-full blur-[120px]" />
                    <div className="absolute bottom-0 right-20 w-96 h-96 bg-secondary rounded-full blur-[150px]" />
                </div>

                <div className="container max-w-screen-xl mx-auto px-4 py-16 md:py-24 relative z-10">
                    <div className="max-w-3xl">
                        <div className="flex items-center gap-2 mb-4">
                            <GraduationCap className="w-5 h-5 text-secondary" />
                            <span className="text-secondary text-sm font-medium tracking-wide uppercase">
                                College Directory
                            </span>
                        </div>
                        <h1 className="font-heading text-3xl md:text-4xl lg:text-5xl text-white font-bold mb-4 leading-tight">
                            Popular Colleges &amp; Universities
                        </h1>
                        <p className="text-white/70 text-base md:text-lg max-w-2xl leading-relaxed">
                            Discover top institutions across India. Compare courses, fees,
                            placements, and campus life — all in one place.
                        </p>

                        {/* Search bar (visual for now) */}
                        <div className="mt-8 flex items-center gap-3 max-w-xl">
                            <div className="flex-1 flex items-center gap-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-5 py-3">
                                <Search className="w-5 h-5 text-white/50 shrink-0" />
                                <input
                                    type="text"
                                    placeholder="Search colleges by name, location..."
                                    className="bg-transparent text-white placeholder:text-white/40 text-sm w-full outline-none"
                                    readOnly
                                />
                            </div>
                            <button className="shrink-0 w-12 h-12 rounded-full bg-white/10 border border-white/20 flex items-center justify-center hover:bg-white/20 transition-colors">
                                <SlidersHorizontal className="w-5 h-5 text-white/70" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Results header */}
            <div className="container max-w-screen-xl mx-auto px-4 py-8">
                <div className="flex items-center justify-between mb-6">
                    <p className="text-muted-foreground text-sm">
                        Showing <span className="font-semibold text-foreground">{allColleges.length}</span> institutions
                    </p>
                </div>

                {/* College cards list */}
                <div className="flex flex-col gap-6">
                    {allColleges.map((college, index) => (
                        <CollegeWideCard key={index} college={college} index={index} />
                    ))}
                </div>
            </div>
        </section>
    )
}
