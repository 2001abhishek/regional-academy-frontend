"use client"

import { useState } from "react"
import { MainButton } from "./main-button"
import { WhatsAppButton } from "./whatsapp-button"
import { CareerAssistantButton } from "./career-assistant"
import { CallButton } from "./call-button"

export { MainButton } from "./main-button"
export { WhatsAppButton } from "./whatsapp-button"
export { CareerAssistantButton } from "./career-assistant"
export { CallButton } from "./call-button"
export { ChatButton } from "./chat-button"

export function FloatingButton() {
    const [isOpen, setIsOpen] = useState(false)

    const handleToggle = () => {
        setIsOpen(!isOpen)
    }

    const handleClose = () => {
        setIsOpen(false)
    }

    return (
        <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
            {/* Chat Bot Button */}
            <CareerAssistantButton isVisible={isOpen} onClose={handleClose} />

            {/* WhatsApp Button */}
            <WhatsAppButton isVisible={isOpen} onClose={handleClose} />

            {/* Call Button */}
            <CallButton isVisible={isOpen} onClose={handleClose} />

            {/* Main Support Button */}
            <MainButton isOpen={isOpen} onClick={handleToggle} />
        </div>
    )
}
