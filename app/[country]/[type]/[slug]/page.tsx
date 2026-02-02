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
                    <div className="space-y-8">
                        {/* Breadcrumb */}
                        <nav className="text-sm text-muted-foreground">
                            <ol className="flex items-center flex-wrap gap-2">
                                {breadcrumbs.map((crumb: any, index: number) => (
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
                        <div className="bg-card rounded-xl border border-border p-6 shadow-sm">
                            <h2 className="text-2xl font-bold text-foreground mb-4">Overview</h2>
                            <p className="text-muted-foreground leading-relaxed mb-6 text-justify">
                                {institution.description}
                            </p>

                            <h3 className="text-lg font-semibold text-foreground mb-4">Key Highlights</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {institution.highlights.map((highlight: any, index: number) => (
                                    <div key={index} className="flex items-start gap-3 p-3 bg-muted/30 rounded-lg">
                                        <div className="mt-1 text-primary">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                                        </div>
                                        {typeof highlight === 'string' ? (
                                            <span className="text-sm text-muted-foreground">{highlight}</span>
                                        ) : (
                                            <div className="flex flex-col">
                                                <span className="text-xs font-medium text-foreground uppercase tracking-wide">{highlight.label}</span>
                                                <span className="text-sm text-muted-foreground mt-0.5">{highlight.value}</span>
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Rankings Section (New) */}
                        {institution.rankings && (
                            <div id="rankings" className="bg-card rounded-xl border border-border p-6 shadow-sm">
                                <h2 className="text-2xl font-bold text-foreground mb-6">Rankings & Accreditations</h2>
                                <div className="overflow-x-auto">
                                    <table className="w-full border-collapse text-sm">
                                        <thead>
                                            <tr className="border-b border-border bg-muted/40">
                                                <th className="py-3 px-4 text-left font-semibold text-foreground">Ranking Body</th>
                                                <th className="py-3 px-4 text-left font-semibold text-foreground">Category</th>
                                                <th className="py-3 px-4 text-left font-semibold text-foreground">Rank/Rating</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {institution.rankings.map((rank: any, index: number) => (
                                                <tr key={index} className="border-b border-border hover:bg-muted/10">
                                                    <td className="py-3 px-4 text-muted-foreground">{rank.body}</td>
                                                    <td className="py-3 px-4 text-foreground">{rank.category}</td>
                                                    <td className="py-3 px-4 text-primary font-medium">{rank.rank}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        )}

                        {/* Courses Section */}
                        <div id="courses" className="bg-card rounded-xl border border-border p-6 shadow-sm">
                            <h2 className="text-2xl font-bold text-foreground mb-6">Courses Offered</h2>
                            <div className="grid grid-cols-1 gap-6">
                                {institution.courses.map((course: any, index: number) => (
                                    <div
                                        key={index}
                                        className="p-5 rounded-lg bg-muted/20 hover:bg-muted/40 transition-colors border border-border"
                                    >
                                        <div className="flex flex-col md:flex-row justify-between md:items-start gap-4 mb-4">
                                            <div>
                                                <h3 className="text-xl font-bold text-foreground">{course.name}</h3>
                                                <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground mt-2">
                                                    <span className="flex items-center gap-1">
                                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
                                                        {course.duration}
                                                    </span>
                                                    {course.seats !== "Unavailable" && (
                                                        <span>Seats: {course.seats}</span>
                                                    )}
                                                </div>
                                            </div>
                                            <div className="bg-primary/10 px-4 py-2 rounded-md">
                                                <span className="text-primary font-bold block">{course.fee}</span>
                                                <span className="text-xs text-muted-foreground">Fee Structure</span>
                                            </div>
                                        </div>

                                        <div className="space-y-3">
                                            {course.eligibility && (
                                                <div className="text-sm">
                                                    <span className="font-semibold text-foreground">Eligibility: </span>
                                                    <span className="text-muted-foreground">{course.eligibility}</span>
                                                </div>
                                            )}

                                            {course.specializations.length > 0 && (
                                                <div>
                                                    <span className="text-sm font-semibold text-foreground block mb-2">Specializations:</span>
                                                    <div className="flex flex-wrap gap-2">
                                                        {course.specializations.map((spec: string, idx: number) => (
                                                            <span key={idx} className="px-2.5 py-1 bg-background border border-border text-xs rounded-full text-muted-foreground">
                                                                {spec}
                                                            </span>
                                                        ))}
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Admissions Section */}
                        <div id="admissions" className="bg-card rounded-xl border border-border p-6 shadow-sm">
                            <h2 className="text-2xl font-bold text-foreground mb-6">Admission Process</h2>

                            <div className="relative border-l-2 border-muted pl-8 space-y-8 mb-10 ml-4">
                                {institution.admissions.process.map((step: any, index: number) => (
                                    <div key={step.step} className="relative">
                                        <div className="absolute -left-[41px] bg-background p-1">
                                            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold shadow-sm text-sm">
                                                {step.step}
                                            </div>
                                        </div>
                                        <div>
                                            <h3 className="font-semibold text-lg text-foreground mb-1">{step.title}</h3>
                                            <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <h3 className="text-lg font-semibold text-foreground mb-4">Important Dates</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
                                {institution.admissions.importantDates.map((date: any, index: number) => (
                                    <div key={index} className="flex flex-col p-4 rounded-lg bg-muted/40 border border-border/50">
                                        <span className="text-foreground font-medium mb-1">{date.event}</span>
                                        <span className="text-primary text-sm font-semibold">{date.date}</span>
                                    </div>
                                ))}
                            </div>

                            {institution.admissions.documentsRequired && (
                                <>
                                    <h3 className="text-lg font-semibold text-foreground mb-4">Documents Required</h3>
                                    <div className="bg-muted/30 rounded-lg p-5 border border-border/50">
                                        <ul className="grid grid-cols-1 md:grid-cols-2 gap-y-3 gap-x-8">
                                            {institution.admissions.documentsRequired.map((doc: string, index: number) => (
                                                <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                                                    <span className="text-primary mt-1">
                                                        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                                                    </span>
                                                    {doc}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </>
                            )}
                        </div>

                        {/* Placements Section */}
                        <div id="placements" className="bg-card rounded-xl border border-border p-6 shadow-sm">
                            <h2 className="text-2xl font-bold text-foreground mb-6">
                                Placements {institution.placements.year}
                            </h2>

                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                                {Object.entries(institution.placements.stats).map(([key, value]: [string, any]) => (
                                    // Skip complex objects in stats loop (like departmentStats array)
                                    typeof value === 'string' && (
                                        <div key={key} className="text-center p-5 rounded-lg bg-gradient-to-b from-primary/5 to-transparent border border-primary/10">
                                            <div className="text-2xl font-bold text-primary mb-1">{value}</div>
                                            <div className="text-xs text-muted-foreground capitalize font-medium">
                                                {key.replace(/([A-Z])/g, " $1").trim()}
                                            </div>
                                        </div>
                                    )
                                ))}
                            </div>

                            {/* Department Placements Table */}
                            {institution.placements.departmentStats && (
                                <div className="mb-8">
                                    <h3 className="text-lg font-semibold text-foreground mb-4">Department-wise Statistics</h3>
                                    <div className="overflow-x-auto rounded-lg border border-border">
                                        <table className="w-full text-sm">
                                            <thead className="bg-muted/50">
                                                <tr>
                                                    <th className="py-3 px-4 text-left font-semibold text-foreground">Department</th>
                                                    <th className="py-3 px-4 text-left font-semibold text-foreground">Highest Package</th>
                                                    <th className="py-3 px-4 text-left font-semibold text-foreground">Average Package</th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-border">
                                                {institution.placements.departmentStats.map((dept: any, idx: number) => (
                                                    <tr key={idx} className="bg-card">
                                                        <td className="py-3 px-4 text-foreground">{dept.department}</td>
                                                        <td className="py-3 px-4 font-medium text-emerald-600">{dept.highest}</td>
                                                        <td className="py-3 px-4 text-muted-foreground">{dept.average}</td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            )}

                            {/* Other Placement Stats (e.g. M.Tech) */}
                            {institution.placements.otherPlacementStats && (
                                <div className="mb-8">
                                    <h3 className="text-lg font-semibold text-foreground mb-4">Course-wise Highlights</h3>
                                    <div className="grid grid-cols-1 gap-4">
                                        {institution.placements.otherPlacementStats.map((stat: any, idx: number) => (
                                            <div key={idx} className="p-4 rounded-lg bg-muted/20 border border-border">
                                                <h4 className="font-semibold text-foreground mb-2">{stat.category}</h4>
                                                <div className="flex flex-wrap gap-4 text-sm">
                                                    {stat.graduating && <div><span className="text-muted-foreground">Graduating:</span> <span className="font-medium">{stat.graduating}</span></div>}
                                                    {stat.placed && <div><span className="text-muted-foreground">Placed:</span> <span className="font-medium">{stat.placed}</span></div>}
                                                    {stat.medianPackage && <div><span className="text-muted-foreground">Median Package:</span> <span className="font-medium text-primary">{stat.medianPackage}</span></div>}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Placement Trends */}
                            {institution.placements.trends && (
                                <div className="mb-8">
                                    <h3 className="text-lg font-semibold text-foreground mb-4">Placement Trends (2-Year Comparison)</h3>
                                    <div className="overflow-x-auto rounded-lg border border-border">
                                        <table className="w-full text-sm">
                                            <thead className="bg-muted/50">
                                                <tr>
                                                    <th className="py-3 px-4 text-left font-semibold text-foreground">Year</th>
                                                    <th className="py-3 px-4 text-left font-semibold text-foreground">Students Placed / Total</th>
                                                    <th className="py-3 px-4 text-left font-semibold text-foreground">Median Package</th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-border">
                                                {institution.placements.trends.map((trend: any, idx: number) => (
                                                    <tr key={idx} className="bg-card">
                                                        <td className="py-3 px-4 font-medium text-foreground">{trend.year}</td>
                                                        <td className="py-3 px-4 text-muted-foreground">{trend.placed}</td>
                                                        <td className="py-3 px-4 text-primary">{trend.medianPackage || "N/A"}</td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            )}

                            <h3 className="text-lg font-semibold text-foreground mb-4">Top Recruiters</h3>
                            <div className="flex flex-wrap gap-2">
                                {institution.placements.topRecruiters.map((recruiter: string, index: number) => (
                                    <span key={index} className="px-4 py-2 bg-background border border-border text-foreground text-sm rounded-md shadow-sm">
                                        {recruiter}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Scholarships Section (New) */}
                        {institution.scholarships && (
                            <div id="scholarships" className="bg-card rounded-xl border border-border p-6 shadow-sm">
                                <h2 className="text-2xl font-bold text-foreground mb-6">Scholarships</h2>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {institution.scholarships.map((scholarship: any, index: number) => (
                                        <div key={index} className="p-4 rounded-lg border border-border bg-muted/10">
                                            <h3 className="font-bold text-foreground mb-2">{scholarship.name}</h3>
                                            <p className="text-sm text-muted-foreground mb-3">{scholarship.description}</p>
                                            <div className="text-xs bg-primary/10 text-primary p-2 rounded inline-block">
                                                <span className="font-semibold">Eligibility: </span>{scholarship.eligibility}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Facilities Section */}
                        <div id="facilities" className="bg-card rounded-xl border border-border p-6 shadow-sm">
                            <h2 className="text-2xl font-bold text-foreground mb-6">Facilities</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-8">
                                {institution.facilities.map((facility: string, index: number) => (
                                    <div key={index} className="flex items-start gap-3">
                                        <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                                        <span className="text-sm text-foreground leading-relaxed">{facility}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Contact Section */}
                        <div id="contact" className="bg-card rounded-xl border border-border p-6 shadow-sm">
                            <h2 className="text-2xl font-bold text-foreground mb-6">Contact Details</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
                                <div className="space-y-4">
                                    <div className="flex items-center gap-3">
                                        <span className="font-semibold w-20">Address:</span>
                                        <span className="text-muted-foreground">{institution.contact.address}</span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <span className="font-semibold w-20">Email:</span>
                                        <a href={`mailto:${institution.contact.email}`} className="text-primary hover:underline">{institution.contact.email}</a>
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    <div className="flex items-center gap-3">
                                        <span className="font-semibold w-20">Website:</span>
                                        <a href={institution.contact.website} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">{institution.contact.website}</a>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <span className="font-semibold w-20">Phone:</span>
                                        <span className="text-muted-foreground">{institution.contact.phone}</span>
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
