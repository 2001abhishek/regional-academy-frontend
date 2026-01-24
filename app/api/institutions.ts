import institutionsData from "@/institutions-details.json"
import institutionsListData from "@/institutions.json"

/**
 * Get all institutions for listing (college cards)
 */
export function getInstitutionsList() {
    return institutionsListData.colleges
}

/**
 * Get institution details by slug, country, and type
 */
export function getInstitutionBySlug(
    slug: string,
    country: string,
    type: string
) {
    return institutionsData.institutions.find(
        (inst) =>
            inst.slug === slug &&
            inst.country === country &&
            inst.type === type
    )
}

/**
 * Get all institutions (full details)
 */
export function getAllInstitutions() {
    return institutionsData.institutions
}

/**
 * Get institutions by country
 */
export function getInstitutionsByCountry(country: string) {
    return institutionsData.institutions.filter(
        (inst) => inst.country === country
    )
}

/**
 * Get institutions by type (college/university)
 */
export function getInstitutionsByType(type: string) {
    return institutionsData.institutions.filter(
        (inst) => inst.type === type
    )
}

/**
 * Search institutions by query
 */
export function searchInstitutions(query: string) {
    const lowerQuery = query.toLowerCase()
    return institutionsData.institutions.filter(
        (inst) =>
            inst.name.toLowerCase().includes(lowerQuery) ||
            inst.location.toLowerCase().includes(lowerQuery) ||
            inst.description.toLowerCase().includes(lowerQuery)
    )
}
