"use client"

import { useState } from "react"
import Link from "next/link"
import { X, ChevronDown } from "lucide-react"
import { examCategories, popularExams } from "../exams/exams-mega-menu"
import { courseCategories, popularCourses } from "../courses/courses-mega-menu"
import { latestUpdates } from "../latest-updates/latest-updates-mega-menu"
import { Button } from "@/components/ui/button"

interface MobileMenuProps {
    isOpen: boolean
    onClose: () => void
    navItems: { label: string; href: string; active?: boolean; hasMegaMenu?: boolean }[]
}

export function MobileMenu({ isOpen, onClose, navItems }: MobileMenuProps) {
    const [activeSubMenu, setActiveSubMenu] = useState<string | null>(null)

    const toggleSubMenu = (label: string) => {
        if (activeSubMenu === label) {
            setActiveSubMenu(null)
        } else {
            setActiveSubMenu(label)
        }
    }

    const renderExamsContent = () => (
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
                            className="category-pill"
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
                            className="mega-menu-exam-link"
                        >
                            {exam.name}
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    )

    const renderCoursesContent = () => (
        <div className="pl-4 pb-4 space-y-4">
            {/* Categories */}
            <div>
                <h4 className="text-sm font-semibold text-[#252641] mb-2">Course Streams</h4>
                <div className="flex flex-wrap gap-2">
                    {courseCategories.slice(0, 8).map((cat) => (
                        <Link
                            key={cat.name}
                            href={cat.href}
                            onClick={onClose}
                            className="category-pill"
                        >
                            {cat.name}
                        </Link>
                    ))}
                </div>
            </div>

            {/* Popular Courses */}
            <div>
                <h4 className="text-sm font-semibold text-[#252641] mb-2">Popular Courses</h4>
                {/* Flattening the grouped courses for mobile view or just showing top ones */}
                {/* For mobile, let's show a simplified list or just links to categories. 
                     Let's show a few top categories' courses. */}
                <div className="grid grid-cols-2 gap-2">
                    {popularCourses.slice(0, 4).flatMap(g => g.courses.slice(0, 2)).map((course) => (
                        <Link
                            key={course.name}
                            href={course.href}
                            onClick={onClose}
                            className="mega-menu-exam-link"
                        >
                            {course.name}
                        </Link>
                    ))}
                    <Link href="/courses" onClick={onClose} className="text-sm text-primary underline col-span-2">
                        View All Courses
                    </Link>
                </div>
            </div>
        </div>
    )

    const renderLatestUpdatesContent = () => (
        <div className="pl-4 pb-4 space-y-4">
            <h4 className="text-sm font-semibold text-[#252641] mb-2">Recent News</h4>
            <div className="flex flex-col gap-3">
                {latestUpdates.map((item, index) => (
                    <Link
                        key={index}
                        href={item.link}
                        onClick={onClose}
                        className="block group bg-muted/30 p-3 rounded-lg border border-border/50 hover:bg-muted transition-colors"
                    >
                        <h5 className="font-semibold text-sm text-foreground mb-1 line-clamp-2 leading-tight">
                            {item.title}
                        </h5>
                        <p className="text-xs text-muted-foreground line-clamp-1">
                            {item.date} • {item.category}
                        </p>
                    </Link>
                ))}
            </div>
            <Link href="/news" onClick={onClose} className="block text-sm font-medium text-primary hover:underline mt-2">
                View All Updates
            </Link>
        </div>
    )

    return (
        <>
            {/* Overlay */}
            <div
                className={`mobile-overlay ${isOpen ? "opacity-100 visible" : "opacity-0 invisible"}`}
                onClick={onClose}
            />

            {/* Sidebar Content */}
            <div className={`mobile-sidebar ${isOpen ? "translate-x-0" : "translate-x-full"}`}>
                <div className="p-6">
                    {/* Header */}
                    <div className="flex justify-between items-center mb-8">
                        <span className="font-bold text-[#5b72ee]">Menu</span>
                        <button onClick={onClose} aria-label="Close menu">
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
                                            onClick={() => toggleSubMenu(item.label)}
                                            className="flex items-center justify-between w-full py-3 text-lg font-medium text-[#252641]"
                                            aria-expanded={activeSubMenu === item.label}
                                        >
                                            {item.label}
                                            <ChevronDown
                                                className={`h-5 w-5 transition-transform ${activeSubMenu === item.label ? "rotate-180" : ""}`}
                                            />
                                        </button>

                                        {activeSubMenu === item.label && (
                                            <>
                                                {item.label === "Exams" && renderExamsContent()}
                                                {item.label === "Courses" && renderCoursesContent()}
                                                {item.label === "Latest updates" && renderLatestUpdatesContent()}
                                            </>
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

                    {/* Mobile CTA Button */}
                    <div className="mt-8 pt-6 border-t border-gray-200 sm:hidden">
                        <Link href="/get-free-counselling">
                            <Button className="w-full rounded-full bg-theme-gradient-left text-white font-semibold text-base py-6 shadow-md">
                                Get Free Counselling
                            </Button>
                        </Link>
                    </div>
                </div>
            </div>
        </>
    )
}
