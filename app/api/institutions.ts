import "server-only"
import institutionsListData from "@/institutions.json"
import { readFileSync } from "fs"
import { join } from "path"

/**
 * Get all institutions for listing (college cards)
 */
export function getInstitutionsList() {
    return institutionsListData.colleges
}

/**
 * Get institution details by slug, country, and type
 * Loads data from: institutions-data/[country]/[type]/[slug]/institution-details.json
 */
export function getInstitutionBySlug(
    slug: string,
    country: string,
    type: string
) {
    try {
        // Construct the path to the institution's data file
        const institutionPath = join(
            process.cwd(),
            "institutions-data",
            country,
            type,
            slug,
            "institution-details.json"
        )

        // Read and parse the JSON file
        const fileContent = readFileSync(institutionPath, "utf-8")
        const institutionData = JSON.parse(fileContent)

        return institutionData
    } catch (error) {
        console.error(
            `Error loading institution data for ${slug} (${country}/${type}):`,
            error
        )
        return null
    }
}

/**
 * Get all institutions (full details)
 * Note: This function will need to be updated if you want to load all institutions
 * from the new folder structure. For now, it returns an empty array.
 */
export function getAllInstitutions() {
    // TODO: Implement directory traversal to load all institutions
    // from the institutions-data folder structure
    console.warn("getAllInstitutions() needs to be implemented for new structure")
    return []
}

/**
 * Get institutions by country
 */
export function getInstitutionsByCountry(country: string) {
    // TODO: Implement directory traversal for specific country
    console.warn("getInstitutionsByCountry() needs to be implemented for new structure")
    return []
}

/**
 * Get institutions by type (college/university)
 */
export function getInstitutionsByType(type: string) {
    // TODO: Implement directory traversal for specific type
    console.warn("getInstitutionsByType() needs to be implemented for new structure")
    return []
}

/**
 * Search institutions by query
 */
export function searchInstitutions(query: string) {
    // TODO: Implement search across all institution folders
    console.warn("searchInstitutions() needs to be implemented for new structure")
    return []
}
