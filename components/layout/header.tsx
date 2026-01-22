"use client"

import { useState } from "react"
import Link from "next/link"
import { User, Menu, X, ChevronDown } from "lucide-react"
import { ExamsMegaMenu } from "../header-items/exams/exams-mega-menu"
import { MobileMenu } from "../header-items/exams/mobile-menu"
import { useTheme } from "@/contexts/theme-context"

// Navigation items - can be moved to a constants file later
const navItems = [
  { label: "Home", href: "/home", active: true },
  { label: "Exams", href: "/exams", hasMegaMenu: true },
  { label: "Courses", href: "/courses" },
  { label: "Categories", href: "/categories" },
  { label: "Careers", href: "/careers" },
  { label: "Blog", href: "/blog" },
  { label: "About Us", href: "/about" },
]

export function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [isExamsOpen, setIsExamsOpen] = useState(false)
  const { colors, isStudyAbroad } = useTheme()

  return (
    <header className="bg-background border-b border-border sticky top-0 z-50 transition-all duration-300">
      <div className="w-full px-4 md:px-8 py-1 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center">
          <img
            src="/REGIONAL-ACADEMY-LOGO.svg"
            alt="Regional Academy"
            className="h-10 md:h-14 lg:h-17 w-auto"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
          {navItems.map((item) => (
            <div key={item.label} className="relative">
              {item.hasMegaMenu ? (
                <div
                  className="relative"
                  onMouseEnter={() => setIsExamsOpen(true)}
                  onMouseLeave={() => setIsExamsOpen(false)}
                >
                  <button
                    className="text-base font-poppins transition-colors py-4 block text-foreground"
                    style={{
                      color: isExamsOpen ? colors.primary : undefined,
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = colors.primary
                    }}
                    onMouseLeave={(e) => {
                      if (!isExamsOpen) {
                        e.currentTarget.style.color = ""
                      }
                    }}
                    aria-expanded={isExamsOpen}
                    aria-haspopup="true"
                  >
                    <span className="flex items-center gap-1">
                      {item.label}
                      <ChevronDown
                        className={`h-4 w-4 transition-transform ${isExamsOpen ? "rotate-180" : ""}`}
                      />
                    </span>
                  </button>

                  {/* Mega Menu Dropdown */}
                  <div
                    className={`absolute top-full left-1/2 -translate-x-1/2 pt-2 transition-all duration-200 ${isExamsOpen
                        ? "opacity-100 visible translate-y-0"
                        : "opacity-0 invisible -translate-y-2"
                      }`}
                  >
                    <ExamsMegaMenu />
                  </div>
                </div>
              ) : (
                <Link
                  href={item.href}
                  className="text-base font-poppins transition-colors py-4 block text-foreground group"
                  style={{
                    ...(item.active && { color: colors.primary, fontWeight: 600 }),
                  }}
                  onMouseEnter={(e) => {
                    if (!item.active) {
                      e.currentTarget.style.color = colors.primary
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!item.active) {
                      e.currentTarget.style.color = ""
                    }
                  }}
                >
                  {item.label}
                </Link>
              )}
            </div>
          ))}
        </nav>

        {/* Right side: Auth Buttons + Menu Icon */}
        <div className="flex items-center gap-2 md:gap-5">
          <Link
            href="#"
            className="hidden sm:flex items-center gap-1 md:gap-2 text-foreground text-sm md:text-base font-medium transition-colors group"
            onMouseEnter={(e) => {
              e.currentTarget.style.color = colors.primary
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = ""
            }}
          >
            <User className="h-4 w-4 md:h-5 md:w-5" />
            <span>Sign Up</span>
          </Link>

          <Link
            href="#"
            className="hidden sm:block text-white font-medium text-sm md:text-base px-4 md:px-7 py-1.5 md:py-2.5 rounded-full transition-all"
            style={{
              backgroundColor: colors.primary,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = colors.primaryHover
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = colors.primary
            }}
          >
            Login
          </Link>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 text-foreground"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <MobileMenu
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        navItems={navItems}
      />
    </header>
  )
}