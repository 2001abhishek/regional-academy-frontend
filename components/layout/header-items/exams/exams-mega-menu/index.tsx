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
        name: "JEE Main",
        href: "/exams/jee-main",
        links: [
            { label: "Eligibility", href: "/exams/jee-main/eligibility" },
            { label: "Syllabus", href: "/exams/jee-main/syllabus" },
            { label: "Exam Pattern", href: "/exams/jee-main/pattern" },
            { label: "How to Prepare", href: "/exams/jee-main/prepare" },
            { label: "Previous Year Papers", href: "/exams/jee-main/papers" },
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
// Mega Menu Component
import { MegaMenu } from "../../mega-menu-modal-desktop"

export function ExamsMegaMenu() {
    return (
        <MegaMenu
            sidebarTitle="Categories"
            sidebarItems={examCategories}
            contentTitle="Popular Exams"
            viewAllHref="/exams"
            viewAllLabel="View all Exams"
            minWidth="900px"
        >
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
                                    <Link href={link.href} className="mega-menu-exam-link">
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </MegaMenu>
    )
}
