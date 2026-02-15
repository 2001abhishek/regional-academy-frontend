"use client"

import { useState, useRef, useEffect } from "react"
import { Send, Bot, User, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ChatButton } from "../chat-button"

interface Message {
    id: number
    text: string
    sender: "user" | "bot"
    timestamp: Date
}

const INITIAL_MESSAGE: Message = {
    id: 1,
    text: "👋 Hi! I'm your Career Assistant. How can I help you today?",
    sender: "bot",
    timestamp: new Date(),
}

const QUICK_REPLIES = ["Find a college", "Course information", "Admission process", "Talk to counselor"]

const BOT_RESPONSES: Record<string, string> = {
    college: "Great! I can help you find the perfect college. What course are you interested in? (e.g., Engineering, MBA, Medical)",
    course: "We offer guidance for various courses including Engineering, MBA, Medical, Law, Design, and more. Which field interests you?",
    admission: "Our admission process is simple: 1) Fill the enquiry form 2) Talk to a counselor 3) Get college recommendations 4) Apply with our support. Would you like to start now?",
    counselor: "I'd be happy to connect you with a counselor! Please call us at +91 8018979222 or click the WhatsApp button to chat directly.",
    default: "Thanks for your message! Our team will get back to you shortly. In the meantime, feel free to explore our courses or fill out the enquiry form for personalized guidance."
}

interface CareerAssistantButtonProps {
    isVisible: boolean
    onClose: () => void
}

export function CareerAssistantButton({ isVisible, onClose }: CareerAssistantButtonProps) {
    const [isChatOpen, setIsChatOpen] = useState(false)
    const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE])
    const [inputValue, setInputValue] = useState("")
    const [isTyping, setIsTyping] = useState(false)
    const messagesEndRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
    }, [messages])

    const getBotResponse = (input: string): string => {
        const lowerInput = input.toLowerCase()
        if (lowerInput.includes("college") || lowerInput.includes("find")) return BOT_RESPONSES.college
        if (lowerInput.includes("course") || lowerInput.includes("information")) return BOT_RESPONSES.course
        if (lowerInput.includes("admission") || lowerInput.includes("process")) return BOT_RESPONSES.admission
        if (lowerInput.includes("counselor") || lowerInput.includes("talk")) return BOT_RESPONSES.counselor
        return BOT_RESPONSES.default
    }

    const handleSendMessage = (text: string) => {
        if (!text.trim()) return

        setMessages(prev => [...prev, {
            id: prev.length + 1,
            text: text.trim(),
            sender: "user",
            timestamp: new Date(),
        }])
        setInputValue("")
        setIsTyping(true)

        setTimeout(() => {
            setMessages(prev => [...prev, {
                id: prev.length + 1,
                text: getBotResponse(text),
                sender: "bot",
                timestamp: new Date(),
            }])
            setIsTyping(false)
        }, 1000)
    }

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault()
            handleSendMessage(inputValue)
        }
    }

    return (
        <>
            <ChatButton
                isVisible={isVisible}
                onClick={() => {
                    setIsChatOpen(!isChatOpen)
                    onClose()
                }}
            />

            {isChatOpen && (
                <div className="fixed bottom-24 md:bottom-28 right-4 md:right-6 z-50 w-[calc(100%-2rem)] sm:w-[380px] bg-background rounded-2xl shadow-2xl border border-border overflow-hidden animate-in slide-in-from-bottom-5 fade-in duration-300">
                    {/* Header */}
                    <div className="bg-gradient-to-r from-primary to-secondary p-4 text-primary-foreground">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                                    <Bot className="w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-lg">Career Assistant</h3>
                                    <p className="text-xs text-white/80">Online • Ready to help</p>
                                </div>
                            </div>
                            <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => setIsChatOpen(false)}
                                className="w-8 h-8 rounded-full hover:bg-white/20 text-white"
                                aria-label="Close chat"
                            >
                                <X className="w-5 h-5" />
                            </Button>
                        </div>
                    </div>

                    {/* Messages */}
                    <div className="h-[300px] md:h-[350px] overflow-y-auto p-4 space-y-4 bg-muted/30">
                        {messages.map((message) => (
                            <div key={message.id} className={`flex gap-2 ${message.sender === "user" ? "justify-end" : "justify-start"}`}>
                                {message.sender === "bot" && (
                                    <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                                        <Bot className="w-4 h-4 text-primary-foreground" />
                                    </div>
                                )}
                                <div className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-sm ${message.sender === "user"
                                        ? "bg-primary text-primary-foreground rounded-br-md"
                                        : "bg-background text-foreground shadow-sm border border-border rounded-bl-md"
                                    }`}>
                                    {message.text}
                                </div>
                                {message.sender === "user" && (
                                    <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center flex-shrink-0">
                                        <User className="w-4 h-4 text-muted-foreground" />
                                    </div>
                                )}
                            </div>
                        ))}
                        {isTyping && (
                            <div className="flex gap-2 justify-start">
                                <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                                    <Bot className="w-4 h-4 text-primary-foreground" />
                                </div>
                                <div className="bg-background px-4 py-3 rounded-2xl rounded-bl-md shadow-sm border border-border">
                                    <div className="flex gap-1">
                                        {[0, 150, 300].map((delay) => (
                                            <span
                                                key={delay}
                                                className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"
                                                style={{ animationDelay: `${delay}ms` }}
                                            />
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Quick Replies */}
                    <div className="px-4 py-2 bg-background border-t border-border flex gap-2 overflow-x-auto no-scrollbar">
                        {QUICK_REPLIES.map((reply) => (
                            <Button
                                key={reply}
                                variant="outline"
                                size="sm"
                                onClick={() => handleSendMessage(reply)}
                                className="flex-shrink-0 text-xs border-primary/20 text-primary hover:bg-primary/10"
                            >
                                {reply}
                            </Button>
                        ))}
                    </div>

                    {/* Input */}
                    <div className="p-4 bg-background border-t border-border">
                        <div className="flex items-center gap-2">
                            <input
                                type="text"
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                                onKeyPress={handleKeyPress}
                                placeholder="Type your message..."
                                className="flex-1 px-4 py-2.5 bg-muted rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                            />
                            <Button
                                onClick={() => handleSendMessage(inputValue)}
                                disabled={!inputValue.trim()}
                                size="icon"
                                className="w-10 h-10 rounded-full"
                            >
                                <Send className="w-4 h-4" />
                            </Button>
                        </div>
                    </div>
                </div>
            )}
        </>
    )
}
