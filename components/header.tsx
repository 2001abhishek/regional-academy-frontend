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
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex items-center">
            <div className="w-10 h-10 rounded-lg border-2 border-[#5b72ee] flex items-center justify-center mr-2">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="#5b72ee" />
                <path d="M2 17L12 22L22 17" stroke="#5b72ee" strokeWidth="2" />
                <path d="M2 12L12 17L22 12" stroke="#5b72ee" strokeWidth="2" />
              </svg>
            </div>
            <span className="font-heading font-bold text-[#252641] text-lg">REGIONAL ACADEMY</span>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-8">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={`text-sm font-medium transition-colors ${
                item.active ? "text-[#5b72ee]" : "text-[#252641] hover:text-[#5b72ee]"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <Link href="#" className="flex items-center gap-2 text-[#252641] hover:text-[#5b72ee] text-sm font-medium">
            <User className="h-4 w-4" />
            Sign Up
          </Link>
          <Link
            href="#"
            className="bg-[#5b72ee] text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-[#4a61dd] transition-colors"
          >
            Login
          </Link>
        </div>
      </div>
    </header>
  )
}
