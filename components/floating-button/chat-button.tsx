"use client"

import { MessageCircle } from "lucide-react"
import { floatingButtonStyles, getVisibilityClass } from "./shared-styles"

interface ChatButtonProps {
    isVisible: boolean
    onClick: () => void
}

export function ChatButton({ isVisible, onClick }: ChatButtonProps) {
    return (
        <button
            onClick={onClick}
            aria-label="Career Assistant"
            className={`${floatingButtonStyles.container} ${getVisibilityClass(isVisible)}`}
        >
            <div className={`${floatingButtonStyles.button} bg-gradient-to-r from-[#5B72EE] to-[#29B9E7] hover:from-[#4a61dd] hover:to-[#1fa8d6]`}>
                <MessageCircle className={`${floatingButtonStyles.icon} text-white`} />
                <span className={floatingButtonStyles.text}>Chat Bot</span>
            </div>
        </button>
    )
}
