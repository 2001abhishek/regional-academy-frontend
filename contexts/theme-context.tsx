"use client"

import { createContext, useContext, ReactNode } from "react"
import { usePathname } from "next/navigation"

type ThemeVariant = "default" | "study-abroad"

interface ThemeContextType {
    variant: ThemeVariant
    isStudyAbroad: boolean
    colors: {
        primary: string
        primaryHover: string
        secondary: string
    }
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

export function ThemeProvider({ children }: { children: ReactNode }) {
    const pathname = usePathname()

    // Detect if we're on study abroad page
    const isStudyAbroad = pathname?.startsWith("/home/study-abroad") ?? false

    const variant: ThemeVariant = isStudyAbroad ? "study-abroad" : "default"

    // Define color mappings
    const colors = isStudyAbroad
        ? {
            primary: "var(--study-abroad-primary)",
            primaryHover: "var(--study-abroad-accent)",
            secondary: "var(--study-abroad-secondary)",
        }
        : {
            primary: "var(--primary)",
            primaryHover: "var(--blue-hover)",
            secondary: "var(--secondary)",
        }

    return (
        <ThemeContext.Provider value={{ variant, isStudyAbroad, colors }}>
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
