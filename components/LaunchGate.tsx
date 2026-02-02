"use client"

import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { differenceInSeconds } from "date-fns"
import { Lock } from "lucide-react"

interface LaunchGateProps {
    // ISO string for the target date
    targetDateStr?: string
}

export function LaunchGate({ targetDateStr }: LaunchGateProps) {
    const [timeLeft, setTimeLeft] = useState<number>(0)
    const [isLocked, setIsLocked] = useState(true)
    const [mounted, setMounted] = useState(false)

    // Handle the logic to unlock or keep locked
    useEffect(() => {
        setMounted(true)

        // If no date is set, we assume it's live or invalid, so unlock
        if (!targetDateStr) {
            setIsLocked(false)
            return
        }

        const targetDate = new Date(targetDateStr)
        const now = new Date()
        const initialDiff = differenceInSeconds(targetDate, now)

        // If time is already passed
        if (initialDiff <= 0) {
            setIsLocked(false)
            return
        }

        // Set initial time
        setTimeLeft(initialDiff)

        // Start countdown
        const interval = setInterval(() => {
            const currentNow = new Date()
            const currentDiff = differenceInSeconds(targetDate, currentNow)

            if (currentDiff <= 0) {
                setIsLocked(false)
                clearInterval(interval)
            } else {
                // Only update if changed
                setTimeLeft(currentDiff)
            }
        }, 1000)

        return () => clearInterval(interval)
    }, [targetDateStr])

    // Lock body scroll when locked
    useEffect(() => {
        if (isLocked) {
            document.body.style.overflow = "hidden"
        } else {
            document.body.style.overflow = "unset"
        }
        return () => {
            document.body.style.overflow = "unset"
        }
    }, [isLocked])

    // Format seconds into HH:mm:ss
    const formatTime = (totalSeconds: number) => {
        const hours = Math.floor(totalSeconds / 3600)
        const minutes = Math.floor((totalSeconds % 3600) / 60)
        const seconds = totalSeconds % 60
        return `${hours.toString().padStart(2, "0")}:${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`
    }

    // If technically unlocked, don't render anything (allows allow AnimatePresence to handle exit)
    // We use the state `isLocked` to control the AnimatePresence children.

    return (
        <AnimatePresence>
            {isLocked && (
                <motion.div
                    key="launch-gate-overlay"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0, filter: "blur(10px)" }}
                    transition={{ duration: 1, ease: "easeInOut" }}
                    className="fixed inset-0 min-h-[100dvh] h-screen w-screen z-[9999] flex flex-col items-center justify-center bg-black text-white px-4 overflow-hidden overscroll-none touch-none"
                >
                    {/* Subtle background effects */}
                    <div className="absolute inset-0 h-full w-full overflow-hidden pointer-events-none">
                        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-blue-900/20 rounded-full blur-[120px]" />
                        <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-purple-900/20 rounded-full blur-[120px]" />
                    </div>

                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="z-10 flex flex-col items-center text-center space-y-6 md:space-y-8 w-full max-w-2xl px-4"
                    >
                        <div className="p-3 md:p-4 bg-white/5 rounded-full border border-white/10 backdrop-blur-md">
                            <Lock className="w-6 h-6 md:w-8 md:h-8 text-white/80" />
                        </div>

                        <div className="space-y-2 md:space-y-4">
                            <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-br from-white to-white/60">
                                Regional Academy
                            </h1>
                            <p className="text-base sm:text-lg md:text-xl text-white/60 font-medium px-4">
                                We are getting things ready for you.
                            </p>
                        </div>

                        <div className="mt-6 md:mt-8 p-6 md:p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm shadow-2xl w-auto max-w-full mx-auto">
                            <p className="text-xs sm:text-sm uppercase tracking-widest text-white/40 mb-2">
                                Site is connecting global in
                            </p>
                            <div className="text-3xl sm:text-5xl md:text-7xl font-mono font-bold tracking-wider text-white tabular-nums drop-shadow-lg break-all sm:break-normal">
                                {formatTime(timeLeft)}
                            </div>
                        </div>

                        <motion.div
                            animate={{ opacity: [0.3, 0.6, 0.3] }}
                            transition={{ repeat: Infinity, duration: 2 }}
                            className="text-[10px] sm:text-xs text-white/30"
                        >
                            Establishing secure connection...
                        </motion.div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    )
}
