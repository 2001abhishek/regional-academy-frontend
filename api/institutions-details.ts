import { getInstitutionBySlug } from "./institutions"

/**
 * Transform institution data for banner display
 */
export function getInstitutionBannerData(institution: any) {
    return {
        name: institution.name,
        title: institution.fullTitle,
        logo: institution.logo,
        rating: institution.rating,
        totalReviews: institution.totalReviews,
        location: institution.location,
        established: institution.established,
        totalStudents: institution.totalStudents,
        type: institution.type as "college" | "university",
    }
}

/**
 * Generate latest updates for institution
 */
export function getInstitutionUpdates(institution: any) {
    return [
        {
            id: "1",
            title: `${institution.name} Admission 2026 Application Form Released`,
            date: institution.admissions.importantDates[0]?.date || "Jan 2026",
            category: "Admission",
            link: "#admissions",
        },
        {
            id: "2",
            title: `${institution.name} Entrance Exam Dates Announced`,
            date: institution.admissions.importantDates[2]?.date || "May 2026",
            category: "Exam",
            link: "#admissions",
        },
        {
            id: "3",
            title: "New Programs and Specializations Launched",
            date: "Dec 2025",
            category: "Courses",
            link: "#courses",
        },
    ]
}

/**
 * Get breadcrumb items for institution page
 */
export function getInstitutionBreadcrumbs(
    country: string,
    type: string,
    institutionName: string
) {
    return [
        { label: "Home", href: "/", active: false },
        { label: country, href: `/${country}`, active: false },
        { label: type, href: `/${country}/${type}`, active: false },
        { label: institutionName, href: "#", active: true },
    ]
}

/**
 * Get complete institution page data
 */
export function getInstitutionPageData(
    slug: string,
    country: string,
    type: string
) {
    const institution = getInstitutionBySlug(slug, country, type)

    if (!institution) {
        return null
    }

    return {
        institution,
        bannerData: getInstitutionBannerData(institution),
        updates: getInstitutionUpdates(institution),
        breadcrumbs: getInstitutionBreadcrumbs(country, type, institution.name),
    }
}
