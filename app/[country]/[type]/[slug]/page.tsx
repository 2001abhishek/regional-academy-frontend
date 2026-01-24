import {
    InstitutionBanner,
    DetailsContainer,
    LatestUpdate,
} from "@/components/institution-details"
import { getInstitutionPageData } from "@/app/api/institutions-details"
import { notFound } from "next/navigation"
import Link from "next/link"

interface PageProps {
    params: Promise<{
        country: string
        type: string
        slug: string
    }>
}

export default async function InstitutionPage({ params }: PageProps) {
    const { country, type, slug } = await params

    // Get all page data using API
    const pageData = getInstitutionPageData(slug, country, type)

    // If institution not found, show 404
    if (!pageData) {
        notFound()
    }

    const { institution, bannerData, updates, breadcrumbs } = pageData

    return (
        <main className="min-h-screen bg-background">
            {/* Banner Section */}
            <InstitutionBanner {...bannerData} />

            {/* Details Section */}
            <section className="py-8 md:py-12">
                <DetailsContainer>
                    <div className="space-y-6">
                        {/* Breadcrumb */}
                        <nav className="text-sm text-muted-foreground">
                            <ol className="flex items-center flex-wrap gap-2">
                                {breadcrumbs.map((crumb, index) => (
                                    <li key={index} className="flex items-center gap-2">
                                        {index > 0 && <span>/</span>}
                                        {crumb.active ? (
                                            <span className="text-foreground font-medium capitalize">
                                                {crumb.label}
                                            </span>
                                        ) : (
                                            <Link href={crumb.href} className="hover:text-primary capitalize">
                                                {crumb.label}
                                            </Link>
                                        )}
                                    </li>
                                ))}
                            </ol>
                        </nav>

                        {/* Latest Updates */}
                        <LatestUpdate updates={updates} />

                        {/* Overview Section */}
                        <div className="bg-card rounded-xl border border-border p-6">
                            <h2 className="text-2xl font-bold text-foreground mb-4">Overview</h2>
                            <p className="text-muted-foreground leading-relaxed mb-6">
                                {institution.description}
                            </p>
                            <h3 className="text-lg font-semibold text-foreground mb-3">Key Highlights</h3>
                            <ul className="space-y-2">
                                {institution.highlights.map((highlight, index) => (
                                    <li key={index} className="flex items-start gap-2">
                                        <span className="text-primary mt-1">✓</span>
                                        <span className="text-muted-foreground">{highlight}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Courses Section */}
                        <div id="courses" className="bg-card rounded-xl border border-border p-6">
                            <h2 className="text-2xl font-bold text-foreground mb-4">Courses Offered</h2>
                            <div className="grid grid-cols-1 gap-4">
                                {institution.courses.map((course, index) => (
                                    <div
                                        key={index}
                                        className="p-4 rounded-lg bg-muted/50 hover:bg-muted transition-colors border border-border"
                                    >
                                        <h3 className="text-lg font-semibold text-foreground mb-2">{course.name}</h3>
                                        <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground mb-3">
                                            <span>Duration: {course.duration}</span>
                                            <span>Seats: {course.seats}</span>
                                            <span className="text-primary font-semibold">Fee: {course.fee}</span>
                                        </div>
                                        {course.specializations.length > 0 && (
                                            <div>
                                                <span className="text-sm font-medium text-foreground">Specializations: </span>
                                                <span className="text-sm text-muted-foreground">
                                                    {course.specializations.join(", ")}
                                                </span>
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Admissions Section */}
                        <div id="admissions" className="bg-card rounded-xl border border-border p-6">
                            <h2 className="text-2xl font-bold text-foreground mb-6">Admission Process</h2>
                            <div className="space-y-4 mb-8">
                                {institution.admissions.process.map((step) => (
                                    <div key={step.step} className="flex items-start gap-3">
                                        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                                            {step.step}
                                        </div>
                                        <div>
                                            <h3 className="font-semibold text-foreground mb-1">{step.title}</h3>
                                            <p className="text-sm text-muted-foreground">{step.description}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <h3 className="text-lg font-semibold text-foreground mb-4">Important Dates 2026</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                {institution.admissions.importantDates.map((date, index) => (
                                    <div key={index} className="flex justify-between p-3 rounded-lg bg-muted/50">
                                        <span className="text-foreground font-medium">{date.event}</span>
                                        <span className="text-primary font-semibold">{date.date}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Placements Section */}
                        <div id="placements" className="bg-card rounded-xl border border-border p-6">
                            <h2 className="text-2xl font-bold text-foreground mb-6">
                                Placements {institution.placements.year}
                            </h2>

                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                                {Object.entries(institution.placements.stats).map(([key, value]) => (
                                    <div key={key} className="text-center p-4 rounded-lg bg-primary/5">
                                        <div className="text-2xl font-bold text-primary">{value}</div>
                                        <div className="text-sm text-muted-foreground mt-1 capitalize">
                                            {key.replace(/([A-Z])/g, " $1").trim()}
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <h3 className="text-lg font-semibold text-foreground mb-3">Top Recruiters</h3>
                            <div className="flex flex-wrap gap-2">
                                {institution.placements.topRecruiters.map((recruiter, index) => (
                                    <span key={index} className="px-3 py-1.5 bg-muted text-foreground text-sm rounded-md">
                                        {recruiter}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Facilities Section */}
                        <div id="facilities" className="bg-card rounded-xl border border-border p-6">
                            <h2 className="text-2xl font-bold text-foreground mb-4">Facilities</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                {institution.facilities.map((facility, index) => (
                                    <div key={index} className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                                        <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0" />
                                        <span className="text-foreground">{facility}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </DetailsContainer>
            </section>
        </main>
    )
}
