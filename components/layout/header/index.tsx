"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X, ChevronDown } from "lucide-react"
import { ExamsMegaMenu } from "../header-items/exams/exams-mega-menu"
import { CoursesMenu } from "../header-items/courses/courses-mega-menu"
import { MobileMenu } from "../header-items/mega-menu-modal-mobile"
import { Button } from "../../ui/button"

import { LatestUpdatesMegaMenu } from "../header-items/latest-updates/latest-updates-mega-menu"

// Navigation items - can be moved to a constants file later
const navItems = [
  { label: "Home", href: "/home", active: true },
  { label: "Exams", href: "/exams", hasMegaMenu: true },
  { label: "Courses", href: "/courses", hasMegaMenu: true },
  { label: "Categories", href: "/categories" },
  { label: "Latest updates", href: "/news-blogs", hasMegaMenu: true },
  { label: "About Us", href: "/about-regional-academy" },
]

export function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [activeMenu, setActiveMenu] = useState<string | null>(null)

  const getMegaMenu = (label: string) => {
    switch (label) {
      case "Exams":
        return <ExamsMegaMenu />
      case "Courses":
        return <CoursesMenu />
      case "Latest updates":
        return <LatestUpdatesMegaMenu />
      default:
        return null
    }
  }

  return (
    <header className="bg-background border-b border-border sticky top-0 z-50">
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
                  onMouseEnter={() => setActiveMenu(item.label)}
                  onMouseLeave={() => setActiveMenu(null)}
                >
                  <button
                    className={`text-base font-poppins transition-colors py-4 flex items-center gap-1 text-foreground hover-theme-primary ${activeMenu === item.label ? "text-theme-primary" : ""
                      }`}
                    aria-expanded={activeMenu === item.label}
                    aria-haspopup="true"
                  >
                    {item.label}
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${activeMenu === item.label ? "rotate-180" : ""}`}
                    />
                  </button>

                  {/* Mega Menu Dropdown */}
                  <div
                    className={`absolute top-full left-1/2 -translate-x-1/2 pt-2 transition-all duration-200 ${activeMenu === item.label
                      ? "opacity-100 visible translate-y-0"
                      : "opacity-0 invisible -translate-y-2"
                      }`}
                  >
                    {getMegaMenu(item.label)}
                  </div>
                </div>
              ) : (
                <Link
                  href={item.href}
                  className={`text-base font-poppins transition-colors py-4 block text-foreground hover-theme-primary ${item.active ? "text-theme-primary font-semibold" : ""
                    }`}
                >
                  {item.label}
                </Link>
              )}
            </div>
          ))}
        </nav>

        {/* Right side: CTA + Menu Icon */}
        <div className="flex items-center gap-2 md:gap-4">
          <Link href="/get-free-counselling">
            <Button
              className="hidden sm:flex rounded-full bg-theme-gradient-left text-white font-semibold text-sm md:text-base px-6 md:px-8 h-10 md:h-12 shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300"
            >
              Get Free Counselling
            </Button>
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