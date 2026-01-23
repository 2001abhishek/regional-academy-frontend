import {
    InstitutionBanner,
    DetailsContainer,
    LatestUpdate,
} from "@/components/institution-details"

export default function UniversityPage() {
    // This would come from API/database based on slug
    const universityData = {
        name: "Medicaps University",
        title: "Medicaps Indore Admission 2026: Dates, Courses, Applications Process & Fees",
        logo: "/universities/medicaps-logo.png",
        rating: 4.6,
        totalReviews: 700,
        location: "Indore",
        established: "1961",
        totalStudents: "20000+ Students",
        type: "university" as const,
    }

    const updates = [
        {
            id: "1",
            title: "Medicaps University Admission 2026 Application Form Released",
            date: "Jan 15, 2026",
            category: "Admission",
            link: "#",
        },
        {
            id: "2",
            title: "MBA Entrance Exam Dates Announced for 2026",
            date: "Jan 10, 2026",
            category: "Exam",
            link: "#",
        },
        {
            id: "3",
            title: "New B.Tech Programs in AI & Data Science Launched",
            date: "Dec 28, 2025",
            category: "Courses",
            link: "#",
        },
    ]

    return (
        <main className="min-h-screen bg-background">
            {/* Banner Section */}
            <InstitutionBanner {...universityData} />

            {/* Details Section */}
            <section className="py-8 md:py-12">
                <DetailsContainer>
                    <div className="space-y-6">
                        {/* Latest Updates */}
                        <LatestUpdate updates={updates} />

                        {/* Overview Section */}
                        <div className="bg-card rounded-xl border border-border p-6">
                            <h2 className="text-2xl font-bold text-foreground mb-4">Overview</h2>
                            <div className="prose prose-gray max-w-none">
                                <p className="text-muted-foreground leading-relaxed">
                                    Medicaps University is a premier educational institution established in 1961,
                                    offering world-class education in various disciplines including Engineering,
                                    Management, Pharmacy, and more. With over 20,000 students, the university
                                    maintains a strong focus on academic excellence, research, and holistic development.
                                </p>
                            </div>
                        </div>

                        {/* Courses Section */}
                        <div id="courses" className="bg-card rounded-xl border border-border p-6">
                            <h2 className="text-2xl font-bold text-foreground mb-4">Courses Offered</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {[
                                    "B.Tech in Computer Science",
                                    "MBA in Marketing",
                                    "B.Pharm",
                                    "M.Tech in AI & ML",
                                    "BBA",
                                    "B.Com",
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
                                            Appear for the university entrance examination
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