"use client"

import { Phone } from "lucide-react"
import { floatingButtonStyles, getVisibilityClass } from "./shared-styles"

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
            className={`${floatingButtonStyles.container} ${getVisibilityClass(isVisible)}`}
        >
            <div className={`${floatingButtonStyles.button} bg-gradient-to-r from-[#A855F7] to-[#9333EA] hover:from-[#9333EA] hover:to-[#7E22CE]`}>
                <Phone className={`${floatingButtonStyles.icon} text-white`} />
                <span className={floatingButtonStyles.text}>Call Us</span>
            </div>
        </a>
    )
}
