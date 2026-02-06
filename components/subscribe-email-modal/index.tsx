"use client"

import { useState } from "react"
import Image from "next/image"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { toast } from "@/hooks/use-toast"
import { Mail, CheckCircle2 } from "lucide-react"

interface SubscribeEmailModalProps {
    open: boolean
    onOpenChange: (open: boolean) => void
}

export function SubscribeEmailModal({ open, onOpenChange }: SubscribeEmailModalProps) {
    const [email, setEmail] = useState("")
    const [isSubmitting, setIsSubmitting] = useState(false)

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        if (!email || !email.includes("@")) {
            toast({
                title: "Invalid Email",
                description: "Please enter a valid email address.",
                variant: "destructive",
            })
            return
        }

        setIsSubmitting(true)

        // Simulate API call
        setTimeout(() => {
            toast({
                title: "Successfully Subscribed! 🎉",
                description: "You'll receive our latest updates and news at " + email,
            })

            setEmail("")
            setIsSubmitting(false)
            onOpenChange(false)
        }, 1000)
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-2xl">
                <div className="flex flex-col md:flex-row gap-6 md:gap-8">
                    {/* LEFT SIDE - Logo and Icon */}
                    <div className="flex flex-col items-center justify-center gap-4 md:w-1/3 py-6">
                        <div className="relative w-32 h-32 md:w-40 md:h-40 flex items-center justify-center">
                            <Image
                                src="/REGIONAL-ACADEMY-LOGO.svg"
                                alt="Regional Academy"
                                width={160}
                                height={160}
                                className="object-contain"
                            />
                        </div>

                        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                            <Mail className="h-8 w-8 text-primary" />
                        </div>
                    </div>

                    {/* RIGHT SIDE - Form Content */}
                    <div className="flex-1 flex flex-col">
                        <DialogHeader>
                            <DialogTitle className="text-left text-2xl md:text-3xl font-heading mb-2">
                                Stay Updated with Regional Academy
                            </DialogTitle>
                            <DialogDescription className="text-left">
                                Get exclusive updates, course information, and opportunities directly to your inbox.
                            </DialogDescription>
                        </DialogHeader>

                        <form onSubmit={handleSubmit} className="space-y-4 pt-6 flex-1">
                            <div className="space-y-2">
                                <Label htmlFor="email" className="text-sm font-medium">
                                    Email Address
                                </Label>
                                <div className="relative">
                                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                    <Input
                                        id="email"
                                        type="email"
                                        placeholder="your.email@example.com"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        className="pl-10"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="flex flex-col gap-2 pt-2">
                                <Button
                                    type="submit"
                                    className="w-full gap-2"
                                    disabled={isSubmitting}
                                >
                                    {isSubmitting ? (
                                        <>
                                            <div className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                                            Subscribing...
                                        </>
                                    ) : (
                                        <>
                                            <CheckCircle2 className="h-4 w-4" />
                                            Subscribe Now
                                        </>
                                    )}
                                </Button>

                                <p className="text-xs text-center text-muted-foreground">
                                    We respect your privacy. Unsubscribe anytime.
                                </p>
                            </div>
                        </form>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    )
}
