import { getInstitutionsList, getInstitutionBySlug } from "@/app/api/institutions"
import { Building, MapPin, Trophy, BookOpen, GraduationCap, DollarSign, Award, CheckCircle } from "lucide-react"
import Image from "next/image"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"

export default async function InstitutionsComparison({
    searchParams,
}: {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
    const params = await searchParams
    const college1Slug = params.college1 as string
    const college2Slug = params.college2 as string

    if (!college1Slug || !college2Slug) {
        return (
            <div className="container mx-auto py-20 text-center">
                <h1 className="text-3xl font-bold mb-4">Comparison</h1>
                <p className="text-muted-foreground">Please select two colleges to compare from the home page.</p>
            </div>
        )
    }

    const list = getInstitutionsList()
    const meta1 = list.find((c: any) => c.slug === college1Slug)
    const meta2 = list.find((c: any) => c.slug === college2Slug)

    if (!meta1 || !meta2) {
        return (
            <div className="container mx-auto py-20 text-center">
                <h1 className="text-3xl font-bold mb-4">College Not Found</h1>
                <p className="text-muted-foreground">One or both selected colleges could not be found.</p>
            </div>
        )
    }

    const data1 = getInstitutionBySlug(meta1.slug, meta1.country, meta1.type)
    const data2 = getInstitutionBySlug(meta2.slug, meta2.country, meta2.type)

    return (
        <div className="container max-w-screen-xl mx-auto px-4 py-10 md:py-16">
            <div className="text-center mb-12">
                <h1 className="text-3xl md:text-4xl font-bold mb-4">College Comparison</h1>
                <p className="text-muted-foreground">Detailed comparison between {data1.name} and {data2.name}</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
                <CollegeHeaderCard data={data1} meta={meta1} />
                <CollegeHeaderCard data={data2} meta={meta2} />
            </div>

            <div className="space-y-8">
                <ComparisonSection title="Overview" icon={<Building className="w-5 h-5" />}>
                    <ComparisonRow label="Established" val1={data1.established} val2={data2.established} />
                    <ComparisonRow label="Institute Type" val1={data1.highlights?.find((h: any) => h.label === "Institute Type")?.value} val2={data2.highlights?.find((h: any) => h.label === "Institute Type")?.value} />
                    <ComparisonRow label="Affiliation" val1={data1.affiliation} val2={data2.affiliation} />
                    <ComparisonRow label="Campus Size" val1={data1.highlights?.find((h: any) => h.label === "Campus Size")?.value} val2={data2.highlights?.find((h: any) => h.label === "Campus Size")?.value} />
                    <ComparisonRow label="Total Students" val1={data1.totalStudents} val2={data2.totalStudents} />
                    <ComparisonRow label="Gender Ratio" val1={data1.highlights?.find((h: any) => h.label === "Gender Ratio")?.value} val2={data2.highlights?.find((h: any) => h.label === "Gender Ratio")?.value} />
                    <ComparisonRow label="Website" val1={data1.contact?.website} val2={data2.contact?.website} isLink />
                </ComparisonSection>

                <ComparisonSection title="Rankings" icon={<Trophy className="w-5 h-5" />}>
                    <ComparisonRow
                        label="NIRF Rank"
                        val1={data1.nirf_rank}
                        val2={data2.nirf_rank}
                        highlight
                    />
                    <div className="grid grid-cols-3 text-sm border-t border-border">
                        <div className="p-4 font-medium text-muted-foreground bg-muted/10 flex items-center">Other Rankings</div>
                        <div className="p-4 border-l border-border">
                            <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                                {data1.rankings?.slice(0, 3).map((r: any, i: number) => (
                                    <li key={i}>{r.body} {r.category}: {r.rank}</li>
                                ))}
                                {!data1.rankings?.length && "N/A"}
                            </ul>
                        </div>
                        <div className="p-4 border-l border-border">
                            <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                                {data2.rankings?.slice(0, 3).map((r: any, i: number) => (
                                    <li key={i}>{r.body} {r.category}: {r.rank}</li>
                                ))}
                                {!data2.rankings?.length && "N/A"}
                            </ul>
                        </div>
                    </div>
                </ComparisonSection>

                <ComparisonSection title="Courses & Fees" icon={<BookOpen className="w-5 h-5" />}>
                    <ComparisonRow
                        label="Courses Offered"
                        val1={data1.courses?.length + " Courses"}
                        val2={data2.courses?.length + " Courses"}
                    />
                    <ComparisonRow
                        label="B.Tech Fee"
                        val1={data1.courses?.find((c: any) => c.name.includes("B.Tech"))?.fee || "N/A"}
                        val2={data2.courses?.find((c: any) => c.name.includes("B.Tech"))?.fee || "N/A"}
                    />
                    <ComparisonRow
                        label="MBA Fee"
                        val1={data1.courses?.find((c: any) => c.name === "MBA")?.fee || "N/A"}
                        val2={data2.courses?.find((c: any) => c.name === "MBA")?.fee || "N/A"}
                    />
                </ComparisonSection>

                <ComparisonSection title="Admissions" icon={<GraduationCap className="w-5 h-5" />}>
                    <ComparisonRow
                        label="Exams Accepted"
                        val1={data1.highlights?.find((h: any) => h.label === "Exam Accepted")?.value}
                        val2={data2.highlights?.find((h: any) => h.label === "Exam Accepted")?.value}
                    />
                    <ComparisonRow
                        label="Admission Process"
                        val1={`${data1.admissions?.process?.length || 0} Steps`}
                        val2={`${data2.admissions?.process?.length || 0} Steps`}
                    />
                    <ComparisonRow
                        label="Next Key Date"
                        val1={data1.admissions?.importantDates?.[0]?.event + ": " + data1.admissions?.importantDates?.[0]?.date || "N/A"}
                        val2={data2.admissions?.importantDates?.[0]?.event + ": " + data2.admissions?.importantDates?.[0]?.date || "N/A"}
                    />
                </ComparisonSection>

                <ComparisonSection title="Placements" icon={<DollarSign className="w-5 h-5" />}>
                    <ComparisonRow
                        label="Highest Package"
                        val1={data1.placements?.stats?.highestPackage}
                        val2={data2.placements?.stats?.highestPackage}
                        highlight
                    />
                    <ComparisonRow
                        label="Average Package"
                        val1={data1.placements?.stats?.averagePackage}
                        val2={data2.placements?.stats?.averagePackage}
                        highlight
                    />
                    <ComparisonRow
                        label="Median Package"
                        val1={data1.placements?.stats?.medianPackage}
                        val2={data2.placements?.stats?.medianPackage}
                    />
                    <ComparisonRow
                        label="Placement Rate"
                        val1={data1.placements?.stats?.placementRate}
                        val2={data2.placements?.stats?.placementRate}
                    />
                    <ComparisonRow
                        label="Top Recruiters"
                        val1={data1.placements?.topRecruiters?.slice(0, 3).join(", ") + (data1.placements?.topRecruiters?.length > 3 ? "..." : "") || "N/A"}
                        val2={data2.placements?.topRecruiters?.slice(0, 3).join(", ") + (data2.placements?.topRecruiters?.length > 3 ? "..." : "") || "N/A"}
                    />
                </ComparisonSection>

                <ComparisonSection title="Scholarships" icon={<Award className="w-5 h-5" />}>
                    <div className="grid grid-cols-3 text-sm">
                        <div className="p-4 font-medium text-muted-foreground bg-muted/10 flex items-center">Available Scholarships</div>
                        <div className="p-4 border-l border-border">
                            <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                                {data1.scholarships?.slice(0, 3).map((s: any, i: number) => (
                                    <li key={i} title={s.description}>{s.name}</li>
                                ))}
                                {data1.scholarships?.length > 3 && <li>+{data1.scholarships.length - 3} more</li>}
                                {!data1.scholarships?.length && "N/A"}
                            </ul>
                        </div>
                        <div className="p-4 border-l border-border">
                            <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                                {data2.scholarships?.slice(0, 3).map((s: any, i: number) => (
                                    <li key={i} title={s.description}>{s.name}</li>
                                ))}
                                {data2.scholarships?.length > 3 && <li>+{data2.scholarships.length - 3} more</li>}
                                {!data2.scholarships?.length && "N/A"}
                            </ul>
                        </div>
                    </div>
                </ComparisonSection>

                <ComparisonSection title="Facilities" icon={<CheckCircle className="w-5 h-5" />}>
                    <div className="grid grid-cols-2 gap-4 p-4">
                        <ul className="text-sm space-y-1 list-disc list-inside text-muted-foreground">
                            {data1.facilities?.slice(0, 8).map((f: string, i: number) => <li key={i}>{f}</li>)}
                            {data1.facilities?.length > 8 && <li>+{data1.facilities.length - 8} more</li>}
                        </ul>
                        <ul className="text-sm space-y-1 list-disc list-inside text-muted-foreground">
                            {data2.facilities?.slice(0, 8).map((f: string, i: number) => <li key={i}>{f}</li>)}
                            {data2.facilities?.length > 8 && <li>+{data2.facilities.length - 8} more</li>}
                        </ul>
                    </div>
                </ComparisonSection>
            </div>
        </div>
    )
}

function CollegeHeaderCard({ data, meta }: { data: any, meta: any }) {
    return (
        <Card className="overflow-hidden border-0 shadow-lg bg-card">
            <div className="relative h-48 bg-muted">
                <Image
                    src={meta.image || "/placeholder.svg"}
                    alt={data.name}
                    fill
                    className="object-cover"
                />
                <div className="absolute inset-0 bg-black/20" />
                <div className="absolute bottom-4 left-4 p-2 bg-white/90 backdrop-blur-sm rounded-lg shadow-sm">
                    <Image
                        src={data.logo || "/placeholder.svg"}
                        alt="Logo"
                        width={48}
                        height={48}
                        className="object-contain"
                    />
                </div>
            </div>
            <CardContent className="p-6">
                <h2 className="text-2xl font-bold mb-2 font-heading">{data.name}</h2>
                <div className="flex items-center gap-2 text-muted-foreground text-sm mb-4">
                    <MapPin className="w-4 h-4" />
                    {data.location}
                </div>
                <div className="flex flex-wrap gap-2">
                    {data.rating && (
                        <Badge variant="secondary" className="bg-amber-100 text-amber-800 hover:bg-amber-100">
                            ★ {data.rating}/5
                        </Badge>
                    )}
                    <Badge variant="outline">{data.type}</Badge>
                </div>
            </CardContent>
        </Card>
    )
}

function ComparisonSection({ title, icon, children }: { title: string, icon: React.ReactNode, children: React.ReactNode }) {
    return (
        <Card className="border border-border shadow-sm overflow-hidden">
            <div className="bg-muted/30 p-4 border-b border-border flex items-center gap-2 font-semibold">
                <div className="p-1.5 bg-primary/10 rounded-md text-primary">{icon}</div>
                {title}
            </div>
            <div className="divide-y divide-border">
                {children}
            </div>
        </Card>
    )
}

function ComparisonRow({ label, val1, val2, highlight = false, isLink = false }: { label: string, val1: string | undefined, val2: string | undefined, highlight?: boolean, isLink?: boolean }) {
    const v1 = val1 || "N/A"
    const v2 = val2 || "N/A"

    const content1 = isLink && val1 ? <a href={val1} target="_blank" rel="noreferrer" className="text-primary hover:underline truncate block max-w-[150px] md:max-w-xs">{val1}</a> : v1
    const content2 = isLink && val2 ? <a href={val2} target="_blank" rel="noreferrer" className="text-primary hover:underline truncate block max-w-[150px] md:max-w-xs">{val2}</a> : v2

    return (
        <div className="grid grid-cols-3 text-sm">
            <div className="p-4 font-medium text-muted-foreground bg-muted/10 flex items-center">
                {label}
            </div>
            <div className={`p-4 border-l border-border flex items-center ${highlight ? "font-semibold text-foreground" : "text-muted-foreground"}`}>
                {content1}
            </div>
            <div className={`p-4 border-l border-border flex items-center ${highlight ? "font-semibold text-foreground" : "text-muted-foreground"}`}>
                {content2}
            </div>
        </div>
    )
}