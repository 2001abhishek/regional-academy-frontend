"use client"

import { createContext, useContext, ReactNode, useEffect } from "react"
import { usePathname } from "next/navigation"

type ThemeVariant = "default" | "study-abroad"

interface ThemeContextType {
    variant: ThemeVariant
    isStudyAbroad: boolean
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

export function ThemeProvider({ children }: { children: ReactNode }) {
    const pathname = usePathname()

    // Detect if we're on study abroad page
    const isStudyAbroad = pathname?.startsWith("/home/study-abroad") ?? false
    const variant: ThemeVariant = isStudyAbroad ? "study-abroad" : "default"

    // Set data-theme attribute on document root
    // This allows CSS to handle ALL theme changes - zero component re-renders!
    useEffect(() => {
        document.documentElement.setAttribute("data-theme", variant)
    }, [variant])

    return (
        <ThemeContext.Provider value={{ variant, isStudyAbroad }}>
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
