"use client"

import { useState, useRef, useEffect } from "react"
import { MessageCircle, Send, Bot, User, X } from "lucide-react"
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

interface CareerAssistantButtonProps {
    isVisible: boolean
    onClose: () => void
}

export function CareerAssistantButton({ isVisible, onClose }: CareerAssistantButtonProps) {
    const [isChatOpen, setIsChatOpen] = useState(false)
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
            return "I'd be happy to connect you with a counselor! Please call us at +91 8018979222 or click the WhatsApp button to chat directly."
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
            {/* Trigger Button */}
            <button
                onClick={() => {
                    setIsChatOpen(!isChatOpen)
                    onClose()
                }}
                aria-label="Career Assistant"
                className={`transition-all duration-300 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
                    }`}
            >
                <div className="flex items-center gap-3 bg-gradient-to-r from-[#5B72EE] to-[#29B9E7] hover:from-[#4a61dd] hover:to-[#1fa8d6] px-6 py-3 rounded-full shadow-2xl transition-all hover:scale-105 cursor-pointer">
                    <MessageCircle className="w-5 h-5 text-white" />
                    <span className="text-white font-medium text-sm">Chat Bot</span>
                </div>
            </button>

            {/* Chat Modal */}
            {isChatOpen && (
                <div className="fixed bottom-24 md:bottom-28 right-4 md:right-6 z-50 w-[calc(100%-2rem)] sm:w-[380px] bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden animate-in slide-in-from-bottom-5 fade-in duration-300">
                    {/* Header */}
                    <div className="bg-gradient-to-r from-[#5B72EE] to-[#29B9E7] p-4 text-white">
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
                            <button
                                onClick={() => setIsChatOpen(false)}
                                className="w-8 h-8 rounded-full hover:bg-white/20 flex items-center justify-center transition-colors"
                                aria-label="Close chat"
                            >
                                <X className="w-5 h-5" />
                            </button>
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
