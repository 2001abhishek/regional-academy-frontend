"use client"

import { useState } from "react"
import Link from "next/link"
import { User, Menu, X, ChevronDown } from "lucide-react"
import { ExamsMegaMenu } from "../header-items/exams/exams-mega-menu"
import { MobileMenu } from "../header-items/exams/mobile-menu"

// Navigation items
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

  return (
    <header className="bg-white border-b border-[#ededed] sticky top-0 z-50">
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
                    className="flex items-center gap-1 text-[16px] font-poppins text-[#252641] hover:text-[#5b72ee] transition-colors py-4"
                  >
                    {item.label}
                    <ChevronDown className={`h-4 w-4 transition-transform ${isExamsOpen ? "rotate-180" : ""}`} />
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
                  className={`text-[16px] font-poppins transition-colors py-4 block ${item.active
                    ? "text-[#5b72ee] font-semibold"
                    : "text-[#252641] hover:text-[#5b72ee]"
                    }`}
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
            className="hidden sm:flex items-center gap-1 md:gap-2 text-[#252641] hover:text-[#5b72ee] text-sm md:text-base font-medium"
          >
            <User className="h-4 w-4 md:h-5 md:w-5" />
            <span>Sign Up</span>
          </Link>

          <Link
            href="#"
            className="hidden sm:block bg-[#5b72ee] text-white px-4 md:px-7 py-1.5 md:py-2.5 rounded-full text-sm md:text-base font-medium hover:bg-[#4a61dd] transition-all"
          >
            Login
          </Link>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 text-[#252641]"
            onClick={() => setIsOpen(!isOpen)}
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