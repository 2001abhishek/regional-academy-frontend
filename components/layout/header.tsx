import Link from "next/link"
import { User } from "lucide-react"

export function Header() {
  const navItems = [
    { label: "Home", href: "#", active: true },
    { label: "About Us", href: "#" },
    { label: "Courses", href: "#" },
    { label: "Categories", href: "#" },
    { label: "Careers", href: "#" },
    { label: "Blog", href: "#" },
  ]

  return (
    <header className="bg-white border-b border-[#ededed] sticky top-0 z-50">
      <div className="w-full px-8 py-2 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center">
          <img
            src="/REGIONAL-ACADEMY-LOGO.svg"
            alt="Regional Academy - The Key of Success"
            className="h-17 w-auto"
          />
        </Link>

        {/* Navigation */}
        <nav className="hidden lg:flex items-center gap-10">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={`text-[16px] font-poppins transition-colors header-menu ${item.active ? "text-[#5b72ee] font-semibold" : "text-[#252641] hover:text-[#5b72ee]"
                }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Auth Buttons */}
        <div className="flex items-center gap-5">
          <Link href="#" className="flex items-center gap-2 text-[#252641] hover:text-[#5b72ee] text-base font-medium">
            <User className="h-5 w-5" />
            Sign Up
          </Link>
          <Link
            href="#"
            className="bg-[#5b72ee] text-white px-7 py-2.5 rounded-full text-base font-medium hover:bg-[#4a61dd] transition-colors"
          >
            Login
          </Link>
        </div>
      </div>
    </header>
  )
}
