import Link from "next/link"
import { ChevronDown, Bell, Lightbulb } from "lucide-react"
import { DropdownMenu } from "@radix-ui/react-dropdown-menu"

export function TopBar() {
  const quick_goals = ["B.Tech", "MBA", "M.Tech", "MBBS", "B.Com", "B.Sc", "BA", "BBA", "BCA"]

  return (
    <div className="bg-[#5b72ee] text-white text-sm">
      <div className="w-full px-8 py-1 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <button className="flex items-center gap-1.5 bg-white text-[#252641] px-4 py-1.5 rounded-full text-sm font-medium hover:bg-gray-100 transition-colors">
            Select Goal <ChevronDown className="h-4 w-4" />
          </button>
          <div className="hidden md:flex items-center gap-2">
            {quick_goals.map((goal, index) => (
              <span key={goal} className="flex items-center gap-2">
                <Link href="#" className="hover:underline text-[14px] font-medium">
                  {goal}
                </Link>
                {index < quick_goals.length - 1 && <span className="text-white/50">|</span>}
              </span>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-4">
          <Link href="#" className="hover:underline hidden sm:block text-[14px] font-medium">
            Study Abroad
          </Link>
          <span className="text-white/50 hidden sm:block">|</span>
          <Link href="#" className="hover:underline hidden sm:block text-[14px] font-medium">
            Write a Review
          </Link>
          <div className="flex items-center gap-2 ml-2">
            <Link
              href="#"
              className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30 transition-colors"
            >
              <Lightbulb className="h-4 w-4" />
            </Link>
            <Link
              href="#"
              className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30 transition-colors"
            >
              <Bell className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
