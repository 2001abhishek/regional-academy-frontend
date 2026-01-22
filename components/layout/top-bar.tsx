"use client"

import Link from "next/link"
import { ChevronDown } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
} from "@/components/ui/dropdown-menu"
import { useTheme } from "@/contexts/theme-context"

export function TopBar() {
  const { colors, isStudyAbroad } = useTheme()

  const quickGoals = ["B.Tech", "MBA", "M.Tech", "MBBS", "B.Com", "B.Sc", "BA", "BBA", "BCA"]

  const categoriesWithCourses = [
    {
      name: "Engineering",
      courses: [
        "B.Tech (Bachelor of Technology)",
        "M.Tech (Master of Technology)",
        "BE (Bachelor of Engineering)",
        "ME (Master of Engineering)",
        "Diploma in Engineering",
      ],
    },
    {
      name: "Law",
      courses: [
        "LLB (Bachelor of Laws)",
        "LLM (Master of Laws)",
        "BA LLB (Integrated)",
        "BBA LLB (Integrated)",
      ],
    },
    {
      name: "Agriculture",
      courses: [
        "B.Sc Agriculture",
        "M.Sc Agriculture",
        "B.Tech Agricultural Engineering",
      ],
    },
    {
      name: "Medical",
      courses: [
        "MBBS (Bachelor of Medicine)",
        "BDS (Bachelor of Dental Surgery)",
        "BAMS (Ayurvedic Medicine)",
        "BHMS (Homeopathic Medicine)",
        "B.Sc Nursing",
        "Pharm.D (Doctor of Pharmacy)",
      ],
    },
    {
      name: "Design",
      courses: [
        "B.Des (Bachelor of Design)",
        "M.Des (Master of Design)",
        "BFA (Bachelor of Fine Arts)",
        "MFA (Master of Fine Arts)",
      ],
    },
    {
      name: "Mass Communication & Media",
      courses: [
        "BJMC (Bachelor of Journalism)",
        "MJMC (Master of Journalism)",
        "BMM (Bachelor of Mass Media)",
        "BA in Media Studies",
      ],
    },
    {
      name: "Management",
      courses: [
        "MBA (Master of Business Admin)",
        "BBA (Bachelor of Business Admin)",
        "PGDM (Post Graduate Diploma)",
        "Executive MBA",
      ],
    },
    {
      name: "Architecture",
      courses: [
        "B.Arch (Bachelor of Architecture)",
        "M.Arch (Master of Architecture)",
        "M.Plan (Master of Planning)",
      ],
    },
    {
      name: "Vocational & Skill-Based",
      courses: [
        "ITI Courses",
        "Polytechnic Diploma",
        "B.Voc (Bachelor of Vocation)",
        "Skill Development Programs",
      ],
    },
  ]

  return (
    <div
      className="text-white text-sm transition-colors duration-300"
      style={{ backgroundColor: colors.primary }}
    >
      <div className="w-full px-8 py-1.5 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="flex items-center gap-1.5 bg-background text-foreground px-4 py-1.5 rounded-full text-sm font-medium hover:bg-muted transition-colors">
                Select Goal <ChevronDown className="h-4 w-4" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-64">
              {categoriesWithCourses.map((category) => (
                <DropdownMenuSub key={category.name}>
                  <DropdownMenuSubTrigger className="cursor-pointer">
                    {category.name}
                  </DropdownMenuSubTrigger>
                  <DropdownMenuSubContent className="w-64">
                    {category.courses.map((course) => (
                      <DropdownMenuItem key={course} className="cursor-pointer">
                        {course}
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuSubContent>
                </DropdownMenuSub>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
          <div className="hidden md:flex items-center gap-2">
            {quickGoals.map((goal, index) => (
              <span key={goal} className="flex items-center gap-2">
                <Link href="#" className="hover:underline text-sm font-medium">
                  {goal}
                </Link>
                {index < quickGoals.length - 1 && <span className="text-white/50">|</span>}
              </span>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-4">
          <Link
            href="/home/study-abroad"
            className={`hover:underline hidden sm:block text-sm font-medium ${isStudyAbroad ? "font-bold underline" : ""
              }`}
          >
            Study Abroad
          </Link>
          <span className="text-white/50 hidden sm:block">|</span>
          <Link href="#" className="hover:underline hidden sm:block text-sm font-medium">
            Write a Review
          </Link>
          <div className="flex items-center gap-2 ml-2">
            <Link
              href="#"
              className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30 transition-colors"
            >
              <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
            </Link>
            <Link
              href="#"
              className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30 transition-colors"
            >
              <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
