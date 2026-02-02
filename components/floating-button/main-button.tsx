"use client"

import { X, Headphones } from "lucide-react"

interface MainButtonProps {
    isOpen: boolean
    onClick: () => void
}

export function MainButton({ isOpen, onClick }: MainButtonProps) {
    return (
        <button
            onClick={onClick}
            className={`w-12 h-12 md:w-14 md:h-14 rounded-full shadow-2xl flex items-center justify-center transition-all duration-300 hover:scale-110 cursor-pointer ${isOpen
                    ? "bg-red-500 hover:bg-red-600"
                    : "bg-gradient-to-r from-[#5B72EE] to-[#29B9E7]"
                }`}
            aria-label={isOpen ? "Close support" : "Open support"}
        >
            {isOpen ? (
                <X className="w-6 h-6 md:w-7 md:h-7 text-white" />
            ) : (
                <Headphones className="w-6 h-6 md:w-7 md:h-7 text-white" />
            )}
        </button>
    )
}
