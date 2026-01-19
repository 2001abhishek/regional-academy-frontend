"use client"

import { useState } from "react"
import {
    Dialog,
    DialogContent,
    DialogTrigger,
    DialogTitle,
    DialogDescription,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { Button } from "@/components/ui/button"

const courses = [
    "Management",
    "Engineering",
    "Medical",
    "Law",
    "Design",
    "Architecture",
    "Agriculture",
    "Mass Communication",
]

const states = [
    "Andhra Pradesh",
    "Arunachal Pradesh",
    "Assam",
    "Bihar",
    "Chhattisgarh",
    "Delhi",
    "Goa",
    "Gujarat",
    "Haryana",
    "Himachal Pradesh",
    "Jharkhand",
    "Karnataka",
    "Kerala",
    "Madhya Pradesh",
    "Maharashtra",
    "Manipur",
    "Meghalaya",
    "Mizoram",
    "Nagaland",
    "Odisha",
    "Punjab",
    "Rajasthan",
    "Sikkim",
    "Tamil Nadu",
    "Telangana",
    "Tripura",
    "Uttar Pradesh",
    "Uttarakhand",
    "West Bengal",
]

const timeSlots = [
    "10AM - 11AM",
    "11AM - 12PM",
    "12PM - 01PM",
    "01PM - 02PM",
    "02PM - 03PM",
    "03PM - 04PM",
    "04PM - 05PM",
    "05PM - 06PM",
    "06PM - 07PM",
    "07PM - 08PM",
]

interface EnquiryFormProps {
    trigger: React.ReactNode
}

export function EnquiryForm({ trigger }: EnquiryFormProps) {
    const [selectedTime, setSelectedTime] = useState("11AM - 12PM")
    const [open, setOpen] = useState(false)

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        // Handle form submission
        console.log("Form submitted")
        setOpen(false)
    }

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                {trigger}
            </DialogTrigger>
            <DialogContent className="sm:max-w-[750px] p-0 overflow-hidden bg-white to-white border-0 rounded-2xl">
                {/* Visually hidden title for accessibility */}
                <DialogTitle className="sr-only">
                    Enquiry Form - Choose the Right College
                </DialogTitle>
                <DialogDescription className="sr-only">
                    Fill out this form to get help choosing the right college for you.
                </DialogDescription>
                <div className="bg-white">
                    {/* Header */}
                    <div className="flex flex-col items-center mb-4 pt-8 px-8">
                        <img
                            src="/REGIONAL-ACADEMY-LOGO.svg"
                            alt="Regional Academy"
                            className="h-14 mb-4"
                        />
                        <h2 className="text-xl font-semibold text-[#252641]">
                            Let&apos;s Help You CHOOSE the{" "}
                            <span className="text-[#5b72ee]">RIGHT COLLEGE</span>
                        </h2>
                    </div>

                    {/* Form */}
                    <div className="p-8 bg-[#F2F4FF] rounded-t-2xl">
                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* Name & Email Row */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-[#252641] mb-2">
                                        Name
                                    </label>
                                    <Input
                                        placeholder="Jaims Smith"
                                        className="h-12 rounded-lg border-[rgba(0,0,0,0.25)] bg-white"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-[#252641] mb-2">
                                        Email
                                    </label>
                                    <Input
                                        type="email"
                                        placeholder="jaims@gmail.com"
                                        className="h-12 rounded-lg border-[rgba(0,0,0,0.25)] bg-white"
                                    />
                                </div>
                            </div>

                            {/* Contact & Course Row */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-[#252641] mb-2">
                                        Contact Number
                                    </label>
                                    <Input
                                        placeholder="+91 2356415"
                                        className="h-12 rounded-lg border-[rgba(0,0,0,0.25)] bg-white"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-[#252641] mb-2">
                                        Select Course
                                    </label>
                                    <Select>
                                        <SelectTrigger className="!h-12 w-full shadow-none rounded-lg border-[rgba(0,0,0,0.25)] bg-white">
                                            <SelectValue placeholder="Management" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {courses.map((course) => (
                                                <SelectItem key={course} value={course.toLowerCase()}>
                                                    {course}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>

                            {/* State Row */}
                            <div className="md:w-1/2 md:pr-3">
                                <label className="block text-sm font-medium text-[#252641] mb-2">
                                    Select State
                                </label>
                                <Select>
                                    <SelectTrigger className="!h-12 w-full shadow-none rounded-lg border-[rgba(0,0,0,0.25)] bg-white">
                                        <SelectValue placeholder="Odisha" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {states.map((state) => (
                                            <SelectItem key={state} value={state.toLowerCase()}>
                                                {state}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>

                            {/* Time Slots */}
                            <div>
                                <label className="block text-sm font-medium text-[#252641] mb-4">
                                    Choose Timing
                                </label>
                                <div className="flex flex-wrap gap-3">
                                    {timeSlots.map((slot) => (
                                        <button
                                            key={slot}
                                            type="button"
                                            onClick={() => setSelectedTime(slot)}
                                            className={`px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${selectedTime === slot
                                                ? "bg-[#5b72ee] text-white border border-[#5B72EE]"
                                                : "bg-[#f0f4ff] text-[#252641] hover:bg-[#e0e8ff] border border-[rgba(0,0,0,0.25)] cursor-pointer"
                                                }`}
                                        >
                                            {slot}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Submit Button */}
                            <div className="flex justify-center pt-4">
                                <Button role="button"
                                    type="submit"
                                    className="bg-[#5b72ee] hover:bg-[#4a61dd] text-white px-16 py-6 rounded-[8px] cursor-pointer text-base font-medium"
                                >
                                    Submit
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    )
}
