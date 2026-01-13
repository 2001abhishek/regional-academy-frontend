import Link from "next/link"
import { ChevronDown } from "lucide-react"

export function TopBar() {
  const goals = ["B.Tech", "MBA", "M.Tech", "MBBS", "B.Com", "B.Sc", "BA", "BBA", "BCA"]

  return (
    <div className="bg-[#5b72ee] text-white text-sm">
      <div className="container mx-auto px-4 py-2 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button className="flex items-center gap-1 hover:opacity-80">
            Select Goal <ChevronDown className="h-4 w-4" />
          </button>
          <div className="hidden md:flex items-center gap-3">
            {goals.map((goal, index) => (
              <span key={goal} className="flex items-center gap-3">
                <Link href="#" className="hover:underline">
                  {goal}
                </Link>
                {index < goals.length - 1 && <span className="text-white/50">|</span>}
              </span>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-4">
          <Link href="#" className="hover:underline hidden sm:block">
            Study Abroad
          </Link>
          <span className="text-white/50 hidden sm:block">|</span>
          <Link href="#" className="hover:underline hidden sm:block">
            Write a Review
          </Link>
          <div className="flex items-center gap-2">
            <Link
              href="#"
              className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30"
            >
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
            </Link>
            <Link
              href="#"
              className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30"
            >
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
