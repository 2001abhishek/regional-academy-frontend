"use client"
import { useState } from "react"
import Link from "next/link"
import { User, Menu, X } from "lucide-react"

export function Header() {
  const [isOpen, setIsOpen] = useState(false)

  const navItems = [
    { label: "Home", href: "#", active: true },
    { label: "Exams", href: "#" },
    { label: "Courses", href: "#" },
    { label: "Categories", href: "#" },
    { label: "Careers", href: "#" },
    { label: "Blog", href: "#" },
    { label: "About Us", href: "#" },
  ]

  return (
    <header className="bg-white border-b border-[#ededed] sticky top-0 z-50">
      {/* Container - padding changes from mobile (px-4) to desktop (px-8) */}
      <div className="w-full px-4 md:px-8 py-1 flex items-center justify-between">

        {/* Logo - Left side on all screens */}
        <Link href="/" className="flex items-center">
          <img
            src="/REGIONAL-ACADEMY-LOGO.svg"
            alt="Logo"
            className="h-10 md:h-14 lg:h-17 w-auto"
          />
        </Link>

        {/* Desktop Navigation - Hidden on mobile/iPad */}
        <nav className="hidden lg:flex items-center gap-6 xl:gap-10">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={`text-[16px] font-poppins transition-colors ${item.active ? "text-[#5b72ee] font-semibold" : "text-[#252641] hover:text-[#5b72ee]"
                }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right side: Auth Buttons (desktop) + Menu Icon (mobile) */}
        <div className="flex items-center gap-2 md:gap-5">
          {/* Auth buttons - hidden on very small screens, show on sm+ */}
          <Link href="#" className="hidden sm:flex items-center gap-1 md:gap-2 text-[#252641] hover:text-[#5b72ee] text-sm md:text-base font-medium">
            <User className="h-4 w-4 md:h-5 md:w-5" />
            <span>Sign Up</span>
          </Link>
          <Link
            href="#"
            className="hidden sm:block bg-[#5b72ee] text-white px-4 md:px-7 py-1.5 md:py-2.5 rounded-full text-sm md:text-base font-medium hover:bg-[#4a61dd] transition-all"
          >
            Login
          </Link>

          {/* Mobile Menu Button (Right on Mobile) */}
          <button
            className="lg:hidden p-2 text-[#252641]"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile/iPad Sidebar Menu overlay */}
      <div className={`
        fixed inset-0 bg-black/50 transition-opacity lg:hidden
        ${isOpen ? "opacity-100 visible" : "opacity-0 invisible"}
      `} onClick={() => setIsOpen(false)} />

      {/* Sidebar Content - slides from RIGHT */}
      <div className={`
        fixed top-0 right-0 h-full w-[280px] bg-white z-50 transform transition-transform lg:hidden
        ${isOpen ? "translate-x-0" : "translate-x-full"}
      `}>
        <div className="p-6">
          <div className="flex justify-between items-center mb-8">
            <span className="font-bold text-[#5b72ee]">Menu</span>
            <button onClick={() => setIsOpen(false)}><X className="h-6 w-6" /></button>
          </div>
          <nav className="flex flex-col gap-6">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className={`text-lg font-medium ${item.active ? "text-[#5b72ee]" : "text-[#252641]"
                  }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Mobile Auth buttons inside sidebar */}
          <div className="mt-8 pt-6 border-t border-gray-200 flex flex-col gap-4 sm:hidden">
            <Link href="#" className="flex items-center gap-2 text-[#252641] text-base font-medium">
              <User className="h-5 w-5" />
              Sign Up
            </Link>
            <Link
              href="#"
              className="bg-[#5b72ee] text-white px-6 py-2.5 rounded-full text-base font-medium text-center hover:bg-[#4a61dd] transition-all"
            >
              Login
            </Link>
          </div>
        </div>
      </div>
    </header>
  )
}