import {
    InstitutionBanner,
    DetailsContainer,
    LatestUpdate,
} from "@/components/institution-details"

export default function CollegePage() {
    // This would come from API/database based on slug
    const collegeData = {
        name: "IDP College",
        title: "IDP College Admission 2026: Dates, Courses, Applications Process & Fees",
        logo: "/colleges/idp-logo.png",
        rating: 4.5,
        totalReviews: 523,
        location: "Mumbai",
        established: "1985",
        totalStudents: "15000+ Students",
        type: "college" as const,
    }

    const updates = [
        {
            id: "1",
            title: "IDP College Admission 2026 Online Applications Open",
            date: "Jan 12, 2026",
            category: "Admission",
            link: "#",
        },
        {
            id: "2",
            title: "Campus Placement Drive 2026 Schedule Released",
            date: "Jan 8, 2026",
            category: "Placements",
            link: "#",
        },
    ]

    return (
        <main className="min-h-screen bg-background">
            {/* Banner Section */}
            <InstitutionBanner {...collegeData} />

            {/* Details Section */}
            <section className="py-8 md:py-12">
                <DetailsContainer>
                    <div className="space-y-6">
                        {/* Latest Updates */}
                        <LatestUpdate updates={updates} />

                        {/* Overview Section */}
                        <div className="bg-card rounded-xl border border-border p-6">
                            <h2 className="text-2xl font-bold text-foreground mb-4">About College</h2>
                            <div className="prose prose-gray max-w-none">
                                <p className="text-muted-foreground leading-relaxed">
                                    IDP College is a renowned institution established in 1985, dedicated to
                                    providing quality education and fostering academic excellence. With a student
                                    body of over 15,000, the college offers comprehensive programs across various
                                    disciplines.
                                </p>
                            </div>
                        </div>

                        {/* Quick Stats */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            {[
                                { label: "Programs", value: "50+" },
                                { label: "Faculty", value: "200+" },
                                { label: "Placement Rate", value: "92%" },
                                { label: "Alumni", value: "25K+" },
                            ].map((stat, index) => (
                                <div
                                    key={index}
                                    className="bg-card rounded-xl border border-border p-6 text-center"
                                >
                                    <div className="text-3xl font-bold text-primary mb-2">{stat.value}</div>
                                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </DetailsContainer>
            </section>
        </main>
    )
}