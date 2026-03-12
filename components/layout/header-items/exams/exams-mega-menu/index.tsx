import Link from "next/link"

// Popular exams data
export const popularExams = [
    {
        name: "JEE Main",
        href: "/exams/jee-main",
        links: [
            { label: "Eligibility", href: "/exams/jee-main#eligibility" },
            { label: "Syllabus", href: "/exams/jee-main#syllabus" },
            { label: "Exam Pattern", href: "/exams/jee-main#pattern" },
            { label: "Preparation Tips", href: "/exams/jee-main#prepTips" },
            { label: "Important Dates", href: "/exams/jee-main#dates" },
        ],
    },
    {
        name: "JEE Advanced",
        href: "/exams/jee-advanced",
        links: [
            { label: "Eligibility", href: "/exams/jee-advanced#eligibility" },
            { label: "Syllabus", href: "/exams/jee-advanced#syllabus" },
            { label: "Exam Pattern", href: "/exams/jee-advanced#pattern" },
            { label: "Preparation Tips", href: "/exams/jee-advanced#prepTips" },
            { label: "Important Dates", href: "/exams/jee-advanced#dates" },
        ],
    },
    {
        name: "GATE",
        href: "/exams/gate",
        links: [
            { label: "Eligibility", href: "/exams/gate#eligibility" },
            { label: "Syllabus", href: "/exams/gate#syllabus" },
            { label: "Exam Pattern", href: "/exams/gate#pattern" },
            { label: "Preparation Tips", href: "/exams/gate#prepTips" },
            { label: "Important Dates", href: "/exams/gate#dates" },
        ],
    },
    {
        name: "NEET",
        href: "/exams/neet",
        links: [
            { label: "Eligibility", href: "/exams/neet#eligibility" },
            { label: "Syllabus", href: "/exams/neet#syllabus" },
            { label: "Exam Pattern", href: "/exams/neet#pattern" },
            { label: "Preparation Tips", href: "/exams/neet#prepTips" },
            { label: "Important Dates", href: "/exams/neet#dates" },
        ],
    },
    {
        name: "CAT",
        href: "/exams/cat",
        links: [
            { label: "Eligibility", href: "/exams/cat#eligibility" },
            { label: "Syllabus", href: "/exams/cat#syllabus" },
            { label: "Exam Pattern", href: "/exams/cat#pattern" },
            { label: "Preparation Tips", href: "/exams/cat#prepTips" },
            { label: "Important Dates", href: "/exams/cat#dates" },
        ],
    },
    {
        name: "OJEE",
        href: "/exams/ojee",
        links: [
            { label: "Eligibility", href: "/exams/ojee#eligibility" },
            { label: "Syllabus", href: "/exams/ojee#syllabus" },
            { label: "Exam Pattern", href: "/exams/ojee#pattern" },
            { label: "Preparation Tips", href: "/exams/ojee#prepTips" },
            { label: "Important Dates", href: "/exams/ojee#dates" },
        ],
    },
    {
        name: "CUET",
        href: "/exams/cuet",
        links: [
            { label: "Eligibility", href: "/exams/cuet#eligibility" },
            { label: "Syllabus", href: "/exams/cuet#syllabus" },
            { label: "Exam Pattern", href: "/exams/cuet#pattern" },
            { label: "Preparation Tips", href: "/exams/cuet#prepTips" },
            { label: "Important Dates", href: "/exams/cuet#dates" },
        ],
    },
    {
        name: "CLAT",
        href: "/exams/clat",
        links: [
            { label: "Eligibility", href: "/exams/clat#eligibility" },
            { label: "Syllabus", href: "/exams/clat#syllabus" },
            { label: "Exam Pattern", href: "/exams/clat#pattern" },
            { label: "Preparation Tips", href: "/exams/clat#prepTips" },
            { label: "Important Dates", href: "/exams/clat#dates" },
        ],
    },
]

// Mega Menu Component
// Mega Menu Component
import { MegaMenu } from "../../mega-menu-modal-desktop"

export function ExamsMegaMenu() {
    return (
        <MegaMenu
            contentTitle="Popular Exams"
            viewAllHref="/exams"
            viewAllLabel="View all Exams"
            minWidth="900px"
        >
            <div className="grid grid-cols-4 gap-6">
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