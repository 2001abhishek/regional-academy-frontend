import Link from "next/link"
import { MegaMenu } from "../mega-menu"

// Course categories data (Sidebar)
export const courseCategories = [
    { name: "Engineering", href: "/courses/engineering" },
    { name: "Management", href: "/courses/management" },
    { name: "Commerce & Banking", href: "/courses/commerce" },
    { name: "Medical", href: "/courses/medical" },
    { name: "Sciences", href: "/courses/sciences" },
    { name: "Hotel Management", href: "/courses/hotel-management" },
    { name: "Information Technology", href: "/courses/it" },
    { name: "Arts & Humanities", href: "/courses/arts" },
    { name: "Mass Communication", href: "/courses/mass-comm" },
    { name: "Agriculture", href: "/courses/agriculture" },
    { name: "Design", href: "/courses/design" },
    { name: "Law", href: "/courses/law" },
    { name: "Pharmacy", href: "/courses/pharmacy" },
    { name: "Dental", href: "/courses/dental" },
    { name: "Education", href: "/courses/education" },
]

// Popular courses data (Main Content)
// Grouping by major streams for better display in the grid
export const popularCourses = [
    {
        category: "Engineering",
        courses: [
            { name: "B.Tech", href: "/courses/btech" },
            { name: "M.Tech", href: "/courses/mtech" },
            { name: "Diploma in Engg", href: "/courses/diploma-engineering" },
        ]
    },
    {
        category: "Management",
        courses: [
            { name: "MBA", href: "/courses/mba" },
            { name: "BBA", href: "/courses/bba" },
            { name: "PGDM", href: "/courses/pgdm" },
        ]
    },
    {
        category: "Medical",
        courses: [
            { name: "MBBS", href: "/courses/mbbs" },
            { name: "BDS", href: "/courses/bds" },
            { name: "BAMS", href: "/courses/bams" },
        ]
    },
    {
        category: "Science",
        courses: [
            { name: "B.Sc", href: "/courses/bsc" },
            { name: "M.Sc", href: "/courses/msc" },
            { name: "B.Sc Nursing", href: "/courses/bsc-nursing" },
        ]
    },
    {
        category: "Commerce",
        courses: [
            { name: "B.Com", href: "/courses/bcom" },
            { name: "M.Com", href: "/courses/mcom" },
            { name: "CA", href: "/courses/ca" },
        ]
    },
    {
        category: "Arts",
        courses: [
            { name: "BA", href: "/courses/ba" },
            { name: "MA", href: "/courses/ma" },
            { name: "BFA", href: "/courses/bfa" },
        ]
    },
    {
        category: "Computer Application",
        courses: [
            { name: "BCA", href: "/courses/bca" },
            { name: "MCA", href: "/courses/mca" },
        ]
    },
    {
        category: "Law",
        courses: [
            { name: "LLB", href: "/courses/llb" },
            { name: "LLM", href: "/courses/llm" },
            { name: "BA LLB", href: "/courses/ba-llb" },
        ]
    },
    {
        category: "Pharmacy",
        courses: [
            { name: "B.Pharma", href: "/courses/b-pharma" },
            { name: "M.Pharma", href: "/courses/m-pharma" },
        ]
    },
    {
        category: "Design",
        courses: [
            { name: "B.Des", href: "/courses/b-des" },
            { name: "M.Des", href: "/courses/m-des" },
        ]
    }
]

export function CoursesMenu() {
    return (
        <MegaMenu
            sidebarTitle="Categories"
            sidebarItems={courseCategories}
            contentTitle="Popular Courses"
            viewAllHref="/courses"
            viewAllLabel="View all Courses"
            minWidth="950px"
        >
            <div className="grid grid-cols-5 gap-6">
                {popularCourses.map((group) => (
                    <div key={group.category}>
                        <h4 className="font-semibold text-[#252641] mb-3 text-sm">
                            {group.category}
                        </h4>
                        <ul className="space-y-2">
                            {group.courses.map((course) => (
                                <li key={course.name}>
                                    <Link
                                        href={course.href}
                                        className="text-sm text-[#848d9b] hover:text-[#5b72ee] transition-colors"
                                    >
                                        {course.name}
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
