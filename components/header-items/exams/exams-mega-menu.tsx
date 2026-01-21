import Link from "next/link"

// Exam categories data
export const examCategories = [
    { name: "Engineering", href: "/exams/engineering" },
    { name: "Management", href: "/exams/management" },
    { name: "Commerce & Banking", href: "/exams/commerce" },
    { name: "Medical", href: "/exams/medical" },
    { name: "Sciences", href: "/exams/sciences" },
    { name: "Hotel Management", href: "/exams/hotel-management" },
    { name: "Information Technology", href: "/exams/it" },
    { name: "Arts & Humanities", href: "/exams/arts" },
    { name: "Mass Communication", href: "/exams/mass-comm" },
    { name: "Agriculture", href: "/exams/agriculture" },
    { name: "Design", href: "/exams/design" },
    { name: "Law", href: "/exams/law" },
    { name: "Pharmacy", href: "/exams/pharmacy" },
    { name: "Dental", href: "/exams/dental" },
    { name: "Performing Arts", href: "/exams/performing-arts" },
    { name: "Education", href: "/exams/education" },
]

// Popular exams data
export const popularExams = [
    {
        name: "JEE Mains",
        href: "/exams/jee-mains",
        links: [
            { label: "Eligibility", href: "/exams/jee-mains/eligibility" },
            { label: "Syllabus", href: "/exams/jee-mains/syllabus" },
            { label: "Exam Pattern", href: "/exams/jee-mains/pattern" },
            { label: "How to Prepare", href: "/exams/jee-mains/prepare" },
            { label: "Previous Year Papers", href: "/exams/jee-mains/papers" },
        ],
    },
    {
        name: "JEE Advanced",
        href: "/exams/jee-advanced",
        links: [
            { label: "Eligibility", href: "/exams/jee-advanced/eligibility" },
            { label: "Syllabus", href: "/exams/jee-advanced/syllabus" },
            { label: "Exam Pattern", href: "/exams/jee-advanced/pattern" },
            { label: "How to Prepare", href: "/exams/jee-advanced/prepare" },
            { label: "Previous Year Papers", href: "/exams/jee-advanced/papers" },
        ],
    },
    {
        name: "GATE",
        href: "/exams/gate",
        links: [
            { label: "Eligibility", href: "/exams/gate/eligibility" },
            { label: "Syllabus", href: "/exams/gate/syllabus" },
            { label: "Exam Pattern", href: "/exams/gate/pattern" },
            { label: "How to Prepare", href: "/exams/gate/prepare" },
            { label: "Previous Year Papers", href: "/exams/gate/papers" },
        ],
    },
    {
        name: "NEET",
        href: "/exams/neet",
        links: [
            { label: "Eligibility", href: "/exams/neet/eligibility" },
            { label: "Syllabus", href: "/exams/neet/syllabus" },
            { label: "Exam Pattern", href: "/exams/neet/pattern" },
            { label: "How to Prepare", href: "/exams/neet/prepare" },
            { label: "Previous Year Papers", href: "/exams/neet/papers" },
        ],
    },
    {
        name: "CAT",
        href: "/exams/cat",
        links: [
            { label: "Eligibility", href: "/exams/cat/eligibility" },
            { label: "Syllabus", href: "/exams/cat/syllabus" },
            { label: "Exam Pattern", href: "/exams/cat/pattern" },
            { label: "How to Prepare", href: "/exams/cat/prepare" },
            { label: "Previous Year Papers", href: "/exams/cat/papers" },
        ],
    },
]

// Mega Menu Component
export function ExamsMegaMenu() {
    return (
        <div className="flex bg-white rounded-lg shadow-2xl border overflow-hidden min-w-[900px]">
            {/* Left Sidebar - Categories */}
            <div className="w-[220px] bg-[#252641] text-white py-4 flex-shrink-0">
                <h3 className="text-xs font-semibold mb-3 px-4 text-white/60 uppercase tracking-wider">
                    Categories
                </h3>
                <ul className="space-y-0.5">
                    {examCategories.map((category) => (
                        <li key={category.name}>
                            <Link
                                href={category.href}
                                className="block py-2 px-4 text-sm text-white/80 hover:text-white hover:bg-white/10 transition-colors"
                            >
                                {category.name}
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>

            {/* Right Content - Popular Exams */}
            <div className="flex-1 p-6 bg-white">
                <h3 className="text-xs font-semibold mb-4 text-[#252641] uppercase tracking-wider">
                    Popular Exams
                </h3>
                <div className="grid grid-cols-5 gap-6">
                    {popularExams.map((exam) => (
                        <div key={exam.name}>
                            <Link
                                href={exam.href}
                                className="font-semibold text-[#252641] mb-3 text-sm block hover:text-[#5b72ee] transition-colors"
                            >
                                {exam.name}
                            </Link>
                            <ul className="space-y-2">
                                {exam.links.map((link) => (
                                    <li key={link.label}>
                                        <Link
                                            href={link.href}
                                            className="text-sm text-[#848d9b] hover:text-[#5b72ee] transition-colors"
                                        >
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
                {/* View All Link */}
                <div className="mt-6 pt-4 border-t border-gray-100">
                    <Link
                        href="/exams"
                        className="text-sm font-medium text-[#5b72ee] hover:text-[#4a61dd] transition-colors"
                    >
                        View all Exams →
                    </Link>
                </div>
            </div>
        </div>
    )
}
