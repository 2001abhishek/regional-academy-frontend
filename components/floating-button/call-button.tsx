"use client"

import { Phone } from "lucide-react"

interface CallButtonProps {
    isVisible: boolean
    onClose: () => void
}

export function CallButton({ isVisible, onClose }: CallButtonProps) {
    return (
        <a
            href="tel:+918018979222"
            onClick={onClose}
            aria-label="Call Us"
            className={`transition-all duration-300 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
                }`}
        >
            <div className="flex items-center gap-3 bg-gradient-to-r from-[#A855F7] to-[#9333EA] hover:from-[#9333EA] hover:to-[#7E22CE] px-6 py-3 rounded-full shadow-2xl transition-all hover:scale-105 cursor-pointer">
                <Phone className="w-5 h-5 text-white" />
                <span className="text-white font-medium text-sm">Call Us</span>
            </div>
        </a>
    )
}
