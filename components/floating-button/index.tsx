"use client"

import { useState } from "react"
import { MainButton } from "./main-button"
import { WhatsAppButton } from "./whatsapp-button"
import { CareerAssistantButton } from "./career-assistant"

export function FloatingButton() {
    const [isOpen, setIsOpen] = useState(false)
    const [isHovered, setIsHovered] = useState(false)

    const handleToggle = () => {
        setIsOpen(!isOpen)
        setIsHovered(false)
    }

    return (
        <div
            className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3"
            onMouseEnter={() => !isOpen && setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {/* WhatsApp Button - Shows on hover only when modal is NOT open */}
            <WhatsAppButton isVisible={isHovered && !isOpen} />

            {/* Career Assistant Button - Shows on hover only when modal is NOT open */}
            <CareerAssistantButton
                isVisible={isHovered && !isOpen}
                onToggle={handleToggle}
                isOpen={isOpen}
            />

            {/* Main Support Button */}
            <MainButton isOpen={isOpen} onClick={handleToggle} />
        </div>
    )
}
