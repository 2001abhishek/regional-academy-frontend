import { MapPin } from "lucide-react"
import { Suspense } from "react"
import { getCategories } from "@/lib/api/categories"
import { getCategoryCourses } from "@/lib/api/category-courses"
import { CounsellingClientContent } from "./counselling-client"

export default async function GetFreeCounsellingPage() {
    // HYBRID FETCHING: Get data on Server Side (SSR/SSG)
    // This talks directly to NestJS (Backend API Base)
    const [initialCategories, initialCourses] = await Promise.all([
        getCategories(),
        getCategoryCourses()
    ]);

    return (
        <Suspense fallback={
            <div className="min-h-screen bg-muted/30 py-12 md:py-20 flex items-center justify-center">
                <MapPin className="h-10 w-10 text-muted-foreground animate-pulse" />
            </div>
        }>
            <CounsellingClientContent 
                initialCategories={initialCategories} 
                initialCourses={initialCourses} 
            />
        </Suspense>
    )
}