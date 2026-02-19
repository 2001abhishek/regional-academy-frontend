"use client"

import { useState, useRef, useEffect } from "react"
import { MessageCircle, X, Send, Bot, User, Headphones } from "lucide-react"
import { Button } from "@/components/ui/button"

interface Message {
    id: number
    text: string
    sender: "user" | "bot"
    timestamp: Date
}

const initialMessages: Message[] = [
    {
        id: 1,
        text: "👋 Hi! I'm your Career Assistant. How can I help you today?",
        sender: "bot",
        timestamp: new Date(),
    },
]

const quickReplies = [
    "Find a college",
    "Course information",
    "Admission process",
    "Talk to counselor",
]

export function SupportButton() {
    const [isOpen, setIsOpen] = useState(false)
    const [isHovered, setIsHovered] = useState(false)
    const [messages, setMessages] = useState<Message[]>(initialMessages)
    const [inputValue, setInputValue] = useState("")
    const [isTyping, setIsTyping] = useState(false)
    const messagesEndRef = useRef<HTMLDivElement>(null)

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
    }

    useEffect(() => {
        scrollToBottom()
    }, [messages])

    const handleSendMessage = (text: string) => {
        if (!text.trim()) return

        const userMessage: Message = {
            id: messages.length + 1,
            text: text.trim(),
            sender: "user",
            timestamp: new Date(),
        }
        setMessages((prev) => [...prev, userMessage])
        setInputValue("")

        setIsTyping(true)
        setTimeout(() => {
            const botMessage: Message = {
                id: messages.length + 2,
                text: getBotResponse(text),
                sender: "bot",
                timestamp: new Date(),
            }
            setMessages((prev) => [...prev, botMessage])
            setIsTyping(false)
        }, 1000)
    }

    const getBotResponse = (input: string): string => {
        const lowerInput = input.toLowerCase()
        if (lowerInput.includes("college") || lowerInput.includes("find")) {
            return "Great! I can help you find the perfect college. What course are you interested in? (e.g., Engineering, MBA, Medical)"
        }
        if (lowerInput.includes("course") || lowerInput.includes("information")) {
            return "We offer guidance for various courses including Engineering, MBA, Medical, Law, Design, and more. Which field interests you?"
        }
        if (lowerInput.includes("admission") || lowerInput.includes("process")) {
            return "Our admission process is simple: 1) Fill the enquiry form 2) Talk to a counselor 3) Get college recommendations 4) Apply with our support. Would you like to start now?"
        }
        if (lowerInput.includes("counselor") || lowerInput.includes("talk")) {
            return "I'd be happy to connect you with a counselor! Please call us at +91 8144973237 or click the WhatsApp button to chat directly."
        }
        return "Thanks for your message! Our team will get back to you shortly. In the meantime, feel free to explore our courses or fill out the enquiry form for personalized guidance."
    }

    const handleQuickReply = (reply: string) => {
        handleSendMessage(reply)
    }

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault()
            handleSendMessage(inputValue)
        }
    }

    return (
        <>
            {/* Floating Support Container */}
            <div
                className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3"
                onMouseEnter={() => !isOpen && setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
            >
                {/* WhatsApp Button - Shows on hover only when modal is NOT open */}
                <a
                    href="https://wa.me/918018979222?text=Hi%20Regional%20Academy!%20I%20am%20interested%20in%20getting%20admission%20guidance.%20Please%20help%20me%20choose%20the%20right%20college."
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`transition-all duration-300 ${isHovered && !isOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
                        }`}
                >
                    <div className="flex items-center gap-3 bg-[#25D366] hover:bg-[#128C7E] px-4 py-3 rounded-full shadow-2xl transition-all hover:scale-105">
                        <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                        </svg>
                        <span className="text-white font-medium text-sm">WhatsApp</span>
                    </div>
                </a>

                {/* Career Assistant Button - Shows on hover only when modal is NOT open */}
                <button
                    onClick={() => {
                        setIsOpen(!isOpen)
                        setIsHovered(false)
                    }}
                    className={`transition-all duration-300 ${isHovered && !isOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
                        }`}
                >
                    <div className="flex items-center gap-3 bg-gradient-to-r from-[#5B72EE] to-[#29B9E7] hover:from-[#4a61dd] hover:to-[#1fa8d6] px-4 py-3 rounded-full shadow-2xl transition-all hover:scale-105">
                        <MessageCircle className="w-5 h-5 text-white" />
                        <span className="text-white font-medium text-sm">Career Assistant</span>
                    </div>
                </button>

                {/* Main Support Button */}
                <button
                    onClick={() => {
                        setIsOpen(!isOpen)
                        setIsHovered(false)
                    }}
                    className={`w-14 h-14 md:w-16 md:h-16 rounded-full shadow-2xl flex items-center justify-center transition-all duration-300 hover:scale-110 ${isOpen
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
            </div>

            {/* Chat Modal */}
            {isOpen && (
                <div className="fixed bottom-24 md:bottom-28 right-4 md:right-6 z-50 w-[calc(100%-2rem)] sm:w-[380px] bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden animate-in slide-in-from-bottom-5 fade-in duration-300">
                    {/* Header */}
                    <div className="bg-gradient-to-r from-[#5B72EE] to-[#29B9E7] p-4 text-white">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                                <Bot className="w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-lg">Career Assistant</h3>
                                <p className="text-xs text-white/80">Online • Ready to help</p>
                            </div>
                        </div>
                    </div>

                    {/* Messages */}
                    <div className="h-[300px] md:h-[350px] overflow-y-auto p-4 space-y-4 bg-gray-50">
                        {messages.map((message) => (
                            <div
                                key={message.id}
                                className={`flex gap-2 ${message.sender === "user" ? "justify-end" : "justify-start"
                                    }`}
                            >
                                {message.sender === "bot" && (
                                    <div className="w-8 h-8 rounded-full bg-[#5B72EE] flex items-center justify-center flex-shrink-0">
                                        <Bot className="w-4 h-4 text-white" />
                                    </div>
                                )}
                                <div
                                    className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-sm ${message.sender === "user"
                                        ? "bg-[#5B72EE] text-white rounded-br-md"
                                        : "bg-white text-[#252641] shadow-sm border border-gray-100 rounded-bl-md"
                                        }`}
                                >
                                    {message.text}
                                </div>
                                {message.sender === "user" && (
                                    <div className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center flex-shrink-0">
                                        <User className="w-4 h-4 text-gray-600" />
                                    </div>
                                )}
                            </div>
                        ))}
                        {isTyping && (
                            <div className="flex gap-2 justify-start">
                                <div className="w-8 h-8 rounded-full bg-[#5B72EE] flex items-center justify-center flex-shrink-0">
                                    <Bot className="w-4 h-4 text-white" />
                                </div>
                                <div className="bg-white px-4 py-3 rounded-2xl rounded-bl-md shadow-sm border border-gray-100">
                                    <div className="flex gap-1">
                                        <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }}></span>
                                        <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></span>
                                        <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></span>
                                    </div>
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Quick Replies */}
                    <div className="px-4 py-2 bg-white border-t border-gray-100 flex gap-2 overflow-x-auto no-scrollbar">
                        {quickReplies.map((reply) => (
                            <button
                                key={reply}
                                onClick={() => handleQuickReply(reply)}
                                className="flex-shrink-0 px-3 py-1.5 text-xs font-medium text-[#5B72EE] bg-[#5B72EE]/10 rounded-full hover:bg-[#5B72EE]/20 transition-colors"
                            >
                                {reply}
                            </button>
                        ))}
                    </div>

                    {/* Input */}
                    <div className="p-4 bg-white border-t border-gray-200">
                        <div className="flex items-center gap-2">
                            <input
                                type="text"
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                                onKeyPress={handleKeyPress}
                                placeholder="Type your message..."
                                className="flex-1 px-4 py-2.5 bg-gray-100 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-[#5B72EE]/30"
                            />
                            <Button
                                onClick={() => handleSendMessage(inputValue)}
                                disabled={!inputValue.trim()}
                                size="icon"
                                className="w-10 h-10 rounded-full bg-[#5B72EE] hover:bg-[#4a61dd] disabled:opacity-50"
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
