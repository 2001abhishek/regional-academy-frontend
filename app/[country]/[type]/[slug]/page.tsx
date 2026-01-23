import {
    InstitutionBanner,
    DetailsContainer,
    LatestUpdate,
} from "@/components/institution-details"

interface PageProps {
    params: Promise<{
        country: string
        type: string
        slug: string
    }>
}

export default async function InstitutionPage({ params }: PageProps) {
    const { country, type, slug } = await params

    // This would come from API/database based on country, type, and slug
    // Example: /india/college/iit-delhi-new-delhi
    // Example: /germany/university/tu-munich-munich

    const institutionData = {
        name: "IIT Delhi", // Would be fetched from DB
        title: "IIT Delhi Admission 2026: Dates, Courses, Applications Process & Fees",
        logo: "/institutions/iit-delhi-logo.png",
        rating: 4.8,
        totalReviews: 1250,
        location: "New Delhi",
        established: "1961",
        totalStudents: "11000+ Students",
        type: type as "college" | "university",
    }

    const updates = [
        {
            id: "1",
            title: `${institutionData.name} Admission 2026 Application Form Released`,
            date: "Jan 15, 2026",
            category: "Admission",
            link: "#",
        },
        {
            id: "2",
            title: "JEE Advanced 2026 Exam Dates Announced",
            date: "Jan 10, 2026",
            category: "Exam",
            link: "#",
        },
        {
            id: "3",
            title: "New B.Tech Programs in AI & Quantum Computing Launched",
            date: "Dec 28, 2025",
            category: "Courses",
            link: "#",
        },
    ]

    return (
        <main className="min-h-screen bg-background">
            {/* Banner Section */}
            <InstitutionBanner {...institutionData} />

            {/* Details Section */}
            <section className="py-8 md:py-12">
                <DetailsContainer>
                    <div className="space-y-6">
                        {/* Breadcrumb */}
                        <nav className="text-sm text-muted-foreground">
                            <ol className="flex items-center gap-2">
                                <li><a href="/" className="hover:text-primary">Home</a></li>
                                <li>/</li>
                                <li><a href={`/${country}`} className="hover:text-primary capitalize">{country}</a></li>
                                <li>/</li>
                                <li><a href={`/${country}/${type}`} className="hover:text-primary capitalize">{type}</a></li>
                                <li>/</li>
                                <li className="text-foreground font-medium">{slug.replace(/-/g, ' ')}</li>
                            </ol>
                        </nav>

                        {/* Latest Updates */}
                        <LatestUpdate updates={updates} />

                        {/* Overview Section */}
                        <div className="bg-card rounded-xl border border-border p-6">
                            <h2 className="text-2xl font-bold text-foreground mb-4">Overview</h2>
                            <div className="prose prose-gray max-w-none">
                                <p className="text-muted-foreground leading-relaxed">
                                    {institutionData.name} is a premier educational institution in {country.toUpperCase()},
                                    offering world-class education in various disciplines. With over {institutionData.totalStudents},
                                    the institution maintains a strong focus on academic excellence, research, and holistic development.
                                </p>
                            </div>
                        </div>

                        {/* Courses Section */}
                        <div id="courses" className="bg-card rounded-xl border border-border p-6">
                            <h2 className="text-2xl font-bold text-foreground mb-4">Courses Offered</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {[
                                    "B.Tech in Computer Science",
                                    "B.Tech in Electrical Engineering",
                                    "B.Tech in Mechanical Engineering",
                                    "M.Tech in AI & ML",
                                    "MBA",
                                    "Ph.D Programs",
                                ].map((course, index) => (
                                    <div
                                        key={index}
                                        className="flex items-center gap-3 p-4 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
                                    >
                                        <div className="w-2 h-2 rounded-full bg-primary" />
                                        <span className="text-foreground font-medium">{course}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Admissions Section */}
                        <div id="admissions" className="bg-card rounded-xl border border-border p-6">
                            <h2 className="text-2xl font-bold text-foreground mb-4">Admission Process</h2>
                            <div className="space-y-4">
                                <div className="flex items-start gap-3">
                                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                                        1
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-foreground mb-1">Fill Application Form</h3>
                                        <p className="text-sm text-muted-foreground">
                                            Complete the online application form with accurate details
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                                        2
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-foreground mb-1">Submit Documents</h3>
                                        <p className="text-sm text-muted-foreground">
                                            Upload required documents and certificates
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                                        3
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-foreground mb-1">Entrance Exam</h3>
                                        <p className="text-sm text-muted-foreground">
                                            Appear for the entrance examination (JEE Advanced for India)
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </DetailsContainer>
            </section>
        </main>
    )
}
