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

const qualifications = [
    "10th",
    "12th",
    "Diploma",
    "Bachelor's Degree",
    "Master's Degree",
    "PhD",
]

const categoriesWithCourses = [
    {
        name: "Engineering",
        courses: [
            "B.Tech (Bachelor of Technology)",
            "M.Tech (Master of Technology)",
            "BE (Bachelor of Engineering)",
            "ME (Master of Engineering)",
            "Diploma in Engineering",
        ],
    },
    {
        name: "Law",
        courses: [
            "LLB (Bachelor of Laws)",
            "LLM (Master of Laws)",
            "BA LLB (Integrated)",
            "BBA LLB (Integrated)",
        ],
    },
    {
        name: "Agriculture",
        courses: [
            "B.Sc Agriculture",
            "M.Sc Agriculture",
            "B.Tech Agricultural Engineering",
        ],
    },
    {
        name: "Medical",
        courses: [
            "MBBS (Bachelor of Medicine)",
            "BDS (Bachelor of Dental Surgery)",
            "BAMS (Ayurvedic Medicine)",
            "BHMS (Homeopathic Medicine)",
            "B.Sc Nursing",
            "Pharm.D (Doctor of Pharmacy)",
        ],
    },
    {
        name: "Design",
        courses: [
            "B.Des (Bachelor of Design)",
            "M.Des (Master of Design)",
            "BFA (Bachelor of Fine Arts)",
            "MFA (Master of Fine Arts)",
        ],
    },
    {
        name: "Mass Communication & Media",
        courses: [
            "BJMC (Bachelor of Journalism)",
            "MJMC (Master of Journalism)",
            "BMM (Bachelor of Mass Media)",
            "BA in Media Studies",
        ],
    },
    {
        name: "Management",
        courses: [
            "MBA (Master of Business Admin)",
            "BBA (Bachelor of Business Admin)",
            "PGDM (Post Graduate Diploma)",
            "Executive MBA",
        ],
    },
    {
        name: "Architecture",
        courses: [
            "B.Arch (Bachelor of Architecture)",
            "M.Arch (Master of Architecture)",
            "M.Plan (Master of Planning)",
        ],
    },
    {
        name: "Vocational & Skill-Based",
        courses: [
            "ITI Courses",
            "Polytechnic Diploma",
            "B.Voc (Bachelor of Vocation)",
            "Skill Development Programs",
        ],
    },
]

const countriesData = {
    India: {
        isd: "+91",
        states: [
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
        ],
    },
    Nepal: {
        isd: "+977",
        states: [
            "Koshi Province",
            "Madhesh Province",
            "Bagmati Province",
            "Gandaki Province",
            "Lumbini Province",
            "Karnali Province",
            "Sudurpashchim Province",
        ],
    },
    "Sri Lanka": {
        isd: "+94",
        states: [
            "Central Province",
            "Eastern Province",
            "Northern Province",
            "North Central Province",
            "North Western Province",
            "Sabaragamuwa Province",
            "Southern Province",
            "Uva Province",
            "Western Province",
        ],
    },
}

const countries = Object.keys(countriesData) as (keyof typeof countriesData)[]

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
    const [selectedCategory, setSelectedCategory] = useState("")
    const [selectedCourse, setSelectedCourse] = useState("")
    const [selectedCountry, setSelectedCountry] = useState<keyof typeof countriesData>("India")
    const [selectedState, setSelectedState] = useState("")
    const [open, setOpen] = useState(false)

    // Get courses based on selected category
    const availableCourses = selectedCategory
        ? categoriesWithCourses.find(cat => cat.name === selectedCategory)?.courses || []
        : []

    // Get states and ISD code based on selected country
    const availableStates = countriesData[selectedCountry]?.states || []
    const isdCode = countriesData[selectedCountry]?.isd || "+91"

    // Reset course when category changes
    const handleCategoryChange = (value: string) => {
        setSelectedCategory(value)
        setSelectedCourse("") // Reset course when category changes
    }

    // Reset state when country changes
    const handleCountryChange = (value: string) => {
        setSelectedCountry(value as keyof typeof countriesData)
        setSelectedState("") // Reset state when country changes
    }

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
            <DialogContent className="sm:max-w-[950px] p-0 overflow-hidden bg-white border-0 rounded-2xl h-[90vh] sm:h-auto">
                {/* Visually hidden title for accessibility */}
                <DialogTitle className="sr-only">
                    Enquiry Form - Choose the Right College
                </DialogTitle>
                <DialogDescription className="sr-only">
                    Fill out this form to get help choosing the right college for you.
                </DialogDescription>

                <div className="flex flex-col lg:flex-row h-full">
                    {/* Left Side - Image Section */}
                    <div className="hidden lg:flex flex-col justify-between w-[35%] bg-[#eef1ff] relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-blue-400 to-transparent"></div>
                        {/* Logo at top */}
                        <div className="pt-12 flex justify-center relative z-10">
                            <img
                                src="/REGIONAL-ACADEMY-LOGO.svg"
                                alt="Regional Academy"
                                className="h-20"
                            />
                        </div>
                        {/* Student image at bottom */}
                        <img
                            src="/subscribe-image-2.svg"
                            alt="Student"
                            className="w-[90%] mx-auto object-contain transform -scale-x-100 mb-0 relative z-10"
                        />
                    </div>

                    {/* Right Side - Form Section */}
                    <div className="flex-1 bg-white overflow-y-auto max-h-[90vh]">
                        <div className="flex flex-col items-center mb-2 pt-6 px-8">
                            {/* Logo for mobile only (since left side is hidden on mobile) */}
                            <img
                                src="/REGIONAL-ACADEMY-LOGO.svg"
                                alt="Regional Academy"
                                className="h-12 mb-3 lg:hidden"
                            />
                            <h2 className="text-xl font-semibold text-[#252641]">
                                Let&apos;s Help You CHOOSE the{" "}
                                <span className="text-[#5b72ee]">RIGHT COLLEGE</span>
                            </h2>
                        </div>

                        {/* Form */}
                        <div className="p-8 pt-4">
                            <form onSubmit={handleSubmit} className="space-y-5">
                                {/* Name & Email Row */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                    <div>
                                        <label className="block text-sm font-medium text-[#252641] mb-1.5">
                                            Name
                                        </label>
                                        <Input
                                            placeholder="Jaims Smith"
                                            className="h-11 rounded-lg border-[rgba(0,0,0,0.25)] bg-white"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-[#252641] mb-1.5">
                                            Email
                                        </label>
                                        <Input
                                            type="email"
                                            placeholder="jaims@gmail.com"
                                            className="h-11 rounded-lg border-[rgba(0,0,0,0.25)] bg-white"
                                        />
                                    </div>
                                </div>

                                {/* Country & Contact Row */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                    <div>
                                        <label className="block text-sm font-medium text-[#252641] mb-1.5">
                                            Select Country
                                        </label>
                                        <Select value={selectedCountry} onValueChange={handleCountryChange}>
                                            <SelectTrigger className="!h-11 w-full shadow-none rounded-lg border-[rgba(0,0,0,0.25)] bg-white">
                                                <SelectValue placeholder="Select Country" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {countries.map((country) => (
                                                    <SelectItem key={country} value={country}>
                                                        {country}
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-[#252641] mb-1.5">
                                            Contact Number
                                        </label>
                                        <div className="flex">
                                            <div className="flex items-center justify-center px-3 h-11 bg-gray-100 border border-r-0 border-[rgba(0,0,0,0.25)] rounded-l-lg text-sm font-medium text-[#252641] min-w-[60px]">
                                                {isdCode}
                                            </div>
                                            <Input
                                                placeholder="9876543210"
                                                className="h-11 rounded-l-none rounded-r-lg border-[rgba(0,0,0,0.25)] bg-white flex-1"
                                            />
                                        </div>
                                    </div>
                                </div>

                                {/* Qualification & State Row */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                    <div>
                                        <label className="block text-sm font-medium text-[#252641] mb-1.5">
                                            Highest Qualification
                                        </label>
                                        <Select>
                                            <SelectTrigger className="!h-11 w-full shadow-none rounded-lg border-[rgba(0,0,0,0.25)] bg-white">
                                                <SelectValue placeholder="Select Qualification" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {qualifications.map((qualification) => (
                                                    <SelectItem key={qualification} value={qualification.toLowerCase()}>
                                                        {qualification}
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-[#252641] mb-1.5">
                                            Select State/Province
                                        </label>
                                        <Select value={selectedState} onValueChange={setSelectedState}>
                                            <SelectTrigger className="!h-11 w-full shadow-none rounded-lg border-[rgba(0,0,0,0.25)] bg-white">
                                                <SelectValue placeholder="Select State" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {availableStates.map((state) => (
                                                    <SelectItem key={state} value={state.toLowerCase()}>
                                                        {state}
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    </div>
                                </div>

                                {/* Category & Course Row */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                    <div>
                                        <label className="block text-sm font-medium text-[#252641] mb-1.5">
                                            Select a Category of Interest
                                        </label>
                                        <Select value={selectedCategory} onValueChange={handleCategoryChange}>
                                            <SelectTrigger className="!h-11 w-full shadow-none rounded-lg border-[rgba(0,0,0,0.25)] bg-white">
                                                <SelectValue placeholder="Select Category" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {categoriesWithCourses.map((category) => (
                                                    <SelectItem key={category.name} value={category.name}>
                                                        {category.name}
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-[#252641] mb-1.5">
                                            Select a Course of Interest
                                        </label>
                                        <Select
                                            value={selectedCourse}
                                            onValueChange={setSelectedCourse}
                                            disabled={!selectedCategory}
                                        >
                                            <SelectTrigger className="!h-11 w-full shadow-none rounded-lg border-[rgba(0,0,0,0.25)] bg-white disabled:opacity-50 disabled:cursor-not-allowed">
                                                <SelectValue placeholder={selectedCategory ? "Select Course" : "First select a category"} />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {availableCourses.map((course) => (
                                                    <SelectItem key={course} value={course}>
                                                        {course}
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    </div>
                                </div>

                                {/* Time Slots */}
                                <div>
                                    <label className="block text-sm font-medium text-[#252641] mb-3">
                                        Choose Timing
                                    </label>
                                    <div className="flex flex-wrap gap-2.5">
                                        {timeSlots.map((slot) => (
                                            <button
                                                key={slot}
                                                type="button"
                                                onClick={() => setSelectedTime(slot)}
                                                className={`px-3 py-2 rounded-lg text-xs font-medium transition-all ${selectedTime === slot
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
                                <div className="flex justify-center pt-2">
                                    <Button role="button"
                                        type="submit"
                                        className="bg-[#5b72ee] hover:bg-[#4a61dd] text-white px-12 py-5 rounded-lg cursor-pointer text-base font-medium shadow-md hover:shadow-lg transition-all"
                                    >
                                        Submit Enquiry
                                    </Button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    )
}

