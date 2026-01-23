"use client"

import { createContext, useContext, ReactNode, useEffect } from "react"
import { usePathname } from "next/navigation"

type ThemeVariant = "default" | "study-abroad"

interface ThemeContextType {
    variant: ThemeVariant
    isStudyAbroad: boolean
    country: string | null
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

export function ThemeProvider({ children }: { children: ReactNode }) {
    const pathname = usePathname()

    // Extract country from URL pattern: /{country}/{type}/{slug}
    const country = pathname?.split("/")[1] || null

    // Detect if we're on study abroad page (any country except India)
    // If URL starts with /india, use default theme
    // If URL starts with any other country, use study-abroad theme
    const isStudyAbroad =
        pathname?.startsWith("/home/study-abroad") ||
        (country !== null && country !== "india" && country !== "home" && country !== "")

    const variant: ThemeVariant = isStudyAbroad ? "study-abroad" : "default"

    // Set data-theme attribute on document root
    // This allows CSS to handle ALL theme changes - zero component re-renders!
    useEffect(() => {
        document.documentElement.setAttribute("data-theme", variant)
    }, [variant])

    return (
        <ThemeContext.Provider value={{ variant, isStudyAbroad, country }}>
            {children}
        </ThemeContext.Provider>
    )
}

export function useTheme() {
    const context = useContext(ThemeContext)
    if (context === undefined) {
        throw new Error("useTheme must be used within a ThemeProvider")
    }
    return context
}
