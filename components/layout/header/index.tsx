"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X, ChevronDown } from "lucide-react"
import { ExamsMegaMenu } from "../header-items/exams/exams-mega-menu"
import { MobileMenu } from "../header-items/mega-menu-modal-mobile"
import { Button } from "../../ui/button"

import { LatestUpdatesMegaMenu } from "../header-items/latest-updates/latest-updates-mega-menu"
import StudyAbroad from "@/app/home/study-abroad/page"

// Navigation items - can be moved to a constants file later
const navItems = [
  { label: "Home", href: "/home" },
  { label: "Exams", href: "/exams", hasMegaMenu: true },
  { label: "Courses", href: "/courses" },
  { label: "Colleges", href: "/popular-colleges" },
  { label: "Study Abroad", href: "/home/study-abroad" },
  { label: "Latest updates", href: "/news-blogs", hasMegaMenu: true },
  { label: "About Us", href: "/about-regional-academy" },
]

export function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [activeMenu, setActiveMenu] = useState<string | null>(null)
  const pathname = usePathname()

  // Check if current path matches the nav item
  const isActive = (href: string) => {
    if (href === "/home") {
      return pathname === "/" || pathname === "/home"
    }
    return pathname?.startsWith(href)
  }

  const getMegaMenu = (label: string) => {
    switch (label) {
      case "Exams":
        return <ExamsMegaMenu />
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
                    className={`text-base font-poppins transition-all duration-200 py-4 flex items-center gap-1 relative group ${
                      activeMenu === item.label || isActive(item.href)
                        ? "text-[#5b72ee] font-semibold"
                        : "text-foreground hover:text-[#5b72ee]"
                      }`}
                    aria-expanded={activeMenu === item.label}
                    aria-haspopup="true"
                  >
                    {item.label}
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-200 ${activeMenu === item.label ? "rotate-180" : ""}`}
                    />
                    {/* Hover underline effect */}
                    <span className="absolute bottom-2 left-0 w-0 h-0.5 bg-[#5b72ee] transition-all duration-200 group-hover:w-full"></span>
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
                  className={`text-base font-poppins transition-all duration-200 py-4 block relative group ${
                    isActive(item.href)
                      ? "text-[#5b72ee] font-semibold"
                      : "text-foreground hover:text-[#5b72ee]"
                    }`}
                >
                  {item.label}
                  {/* Hover underline effect */}
                  <span className="absolute bottom-2 left-0 w-0 h-0.5 bg-[#5b72ee] transition-all duration-200 group-hover:w-full"></span>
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