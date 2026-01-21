"use client"

import { useState } from "react"
import Link from "next/link"
import { User, Menu, X, ChevronDown } from "lucide-react"
import { examCategories, popularExams } from "./exams-mega-menu"

interface MobileMenuProps {
    isOpen: boolean
    onClose: () => void
    navItems: { label: string; href: string; active?: boolean; hasMegaMenu?: boolean }[]
}

export function MobileMenu({ isOpen, onClose, navItems }: MobileMenuProps) {
    const [mobileExamOpen, setMobileExamOpen] = useState(false)

    return (
        <>
            {/* Overlay */}
            <div
                className={`
          fixed inset-0 bg-black/50 transition-opacity lg:hidden z-40
          ${isOpen ? "opacity-100 visible" : "opacity-0 invisible"}
        `}
                onClick={onClose}
            />

            {/* Sidebar Content */}
            <div
                className={`
          fixed top-0 right-0 h-full w-[300px] bg-white z-50 transform transition-transform lg:hidden overflow-y-auto
          ${isOpen ? "translate-x-0" : "translate-x-full"}
        `}
            >
                <div className="p-6">
                    {/* Header */}
                    <div className="flex justify-between items-center mb-8">
                        <span className="font-bold text-[#5b72ee]">Menu</span>
                        <button onClick={onClose}>
                            <X className="h-6 w-6" />
                        </button>
                    </div>

                    {/* Navigation */}
                    <nav className="flex flex-col gap-2">
                        {navItems.map((item) => (
                            <div key={item.label}>
                                {item.hasMegaMenu ? (
                                    <div>
                                        <button
                                            onClick={() => setMobileExamOpen(!mobileExamOpen)}
                                            className="flex items-center justify-between w-full py-3 text-lg font-medium text-[#252641]"
                                        >
                                            {item.label}
                                            <ChevronDown
                                                className={`h-5 w-5 transition-transform ${mobileExamOpen ? "rotate-180" : ""}`}
                                            />
                                        </button>
                                        {mobileExamOpen && (
                                            <div className="pl-4 pb-4 space-y-4">
                                                {/* Categories */}
                                                <div>
                                                    <h4 className="text-sm font-semibold text-[#252641] mb-2">Categories</h4>
                                                    <div className="flex flex-wrap gap-2">
                                                        {examCategories.slice(0, 6).map((cat) => (
                                                            <Link
                                                                key={cat.name}
                                                                href={cat.href}
                                                                onClick={onClose}
                                                                className="text-xs bg-gray-100 text-[#252641] px-3 py-1.5 rounded-full hover:bg-[#5b72ee] hover:text-white transition-colors"
                                                            >
                                                                {cat.name}
                                                            </Link>
                                                        ))}
                                                    </div>
                                                </div>
                                                {/* Popular Exams */}
                                                <div>
                                                    <h4 className="text-sm font-semibold text-[#252641] mb-2">Popular Exams</h4>
                                                    <div className="grid grid-cols-2 gap-2">
                                                        {popularExams.map((exam) => (
                                                            <Link
                                                                key={exam.name}
                                                                href={exam.href}
                                                                onClick={onClose}
                                                                className="text-sm text-[#848d9b] hover:text-[#5b72ee]"
                                                            >
                                                                {exam.name}
                                                            </Link>
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                ) : (
                                    <Link
                                        href={item.href}
                                        onClick={onClose}
                                        className={`block py-3 text-lg font-medium ${item.active ? "text-[#5b72ee]" : "text-[#252641]"
                                            }`}
                                    >
                                        {item.label}
                                    </Link>
                                )}
                            </div>
                        ))}
                    </nav>

                    {/* Mobile Auth buttons */}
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
        </>
    )
}
