"use client"

import { useState, useEffect } from "react"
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

import { getCategories, Category } from "@/lib/api/categories"
import { getCategoryCourses, CategoryCourse } from "@/lib/api/category-courses"
import { submitEnquiry, TimeSlot } from "@/lib/api/enquiry"
import { toast } from "sonner"

// ============ DATA ============
const qualifications = ["10th", "12th", "Diploma", "Bachelor's Degree", "Master's Degree", "PhD"]

const countriesData = {
    India: { isd: "+91", states: ["Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Delhi", "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal"] },
    Nepal: { isd: "+977", states: ["Koshi Province", "Madhesh Province", "Bagmati Province", "Gandaki Province", "Lumbini Province", "Karnali Province", "Sudurpashchim Province"] },
    "Sri Lanka": { isd: "+94", states: ["Central Province", "Eastern Province", "Northern Province", "North Central Province", "North Western Province", "Sabaragamuwa Province", "Southern Province", "Uva Province", "Western Province"] },
}
const countries = Object.keys(countriesData) as (keyof typeof countriesData)[]
const timeSlots = [TimeSlot.MORNING, TimeSlot.AFTERNOON, TimeSlot.EVENING]

// ============ COMMON STYLES ============
const labelClass = "block text-sm font-medium text-[#252641] mb-1.5"
const inputClass = "h-11 rounded-lg border-[rgba(0,0,0,0.25)] bg-white"
const selectTriggerClass = "!h-11 w-full shadow-none rounded-lg border-[rgba(0,0,0,0.25)] bg-white"

// ============ REUSABLE COMPONENTS ============
const FormLabel = ({ children }: { children: React.ReactNode }) => (
    <label className={labelClass}>{children}</label>
)

const FormSelect = ({
    label, placeholder, options, value, onChange, disabled
}: {
    label: string
    placeholder: string
    options: { label: string; value: string }[] | string[]
    value?: string
    onChange?: (val: string) => void
    disabled?: boolean
}) => (
    <div>
        <FormLabel>{label}</FormLabel>
        <Select value={value} onValueChange={onChange} disabled={disabled}>
            <SelectTrigger className={`${selectTriggerClass} ${disabled ? 'disabled:opacity-50 disabled:cursor-not-allowed' : ''}`}>
                <SelectValue placeholder={placeholder} />
            </SelectTrigger>
            <SelectContent>
                {options.map((opt) => {
                    const isString = typeof opt === 'string'
                    const optValue = isString ? opt : opt.value
                    const optLabel = isString ? opt : opt.label
                    return (
                        <SelectItem key={optValue} value={optValue}>
                            {optLabel}
                        </SelectItem>
                    )
                })}
            </SelectContent>
        </Select>
    </div>
)

const FormInput = ({ 
    label, placeholder, type = "text", value, onChange, required 
}: { 
    label: string; 
    placeholder: string; 
    type?: string;
    value?: string;
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
    required?: boolean;
}) => (
    <div>
        <FormLabel>{label}</FormLabel>
        <Input 
            type={type} 
            placeholder={placeholder} 
            className={inputClass} 
            value={value}
            onChange={onChange}
            required={required}
        />
    </div>
)

// ============ MAIN COMPONENT ============
// ============ INTERNAL FORM CONTENT ============
export interface EnquiryFormContentProps {
    onSuccess?: () => void;
    initialCategories?: Category[];
    initialCourses?: CategoryCourse[];
}

export function EnquiryFormContent({ onSuccess, initialCategories, initialCourses }: EnquiryFormContentProps) {
    // API Data
    const [categories, setCategories] = useState<Category[]>(initialCategories || [])
    const [allCourses, setAllCourses] = useState<CategoryCourse[]>(initialCourses || [])
    
    // Form State
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [contactNumber, setContactNumber] = useState("")
    const [highestQualification, setHighestQualification] = useState("")
    const [selectedTime, setSelectedTime] = useState<TimeSlot>(TimeSlot.MORNING)
    const [selectedCategory, setSelectedCategory] = useState("")
    const [selectedCourse, setSelectedCourse] = useState("")
    const [selectedCountry, setSelectedCountry] = useState<keyof typeof countriesData>("India")
    const [selectedState, setSelectedState] = useState("")
    
    const [isSubmitting, setIsSubmitting] = useState(false)

    // Derived Data
    const availableCourses = allCourses.filter(course => course.categoryId === selectedCategory)
    const availableStates = countriesData[selectedCountry]?.states || []
    const isdCode = countriesData[selectedCountry]?.isd || "+91"

    useEffect(() => {
        // If data is NOT provided by parent (Server Component), then fetch it here (Standard CSR Fallback)
        if (categories.length === 0 || allCourses.length === 0) {
            const fetchData = async () => {
                try {
                    const [cats, courses] = await Promise.all([
                        getCategories(),
                        getCategoryCourses()
                    ]);
                    setCategories(cats);
                    setAllCourses(courses);
                } catch (error) {
                    console.error("Failed to fetch initial data:", error);
                }
            };
            fetchData();
        }
    }, [initialCategories, initialCourses, categories.length, allCourses.length]);

    const handleCategoryChange = (value: string) => {
        setSelectedCategory(value)
        setSelectedCourse("")
    }

    const handleCountryChange = (value: string) => {
        setSelectedCountry(value as keyof typeof countriesData)
        setSelectedState("")
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        
        if (!name || !email || !contactNumber || !selectedCountry || !selectedState || 
            !highestQualification || !selectedCategory || !selectedCourse || !selectedTime) {
            toast.error("Please fill all the required fields");
            return;
        }

        setIsSubmitting(true);
        try {
            // We'll update the API layer to use the Route Handler as "middleman"
            await submitEnquiry({
                name,
                email,
                country: selectedCountry,
                state: selectedState,
                contactNumber: `${contactNumber}`, 
                highestQualification,
                preferredCategoryId: selectedCategory,
                preferredCourseId: selectedCourse,
                preferredTime: selectedTime,
            });
            toast.success("Enquiry submitted successfully!");
            if (onSuccess) onSuccess();
        } catch (error: any) {
            toast.error(error.message || "Failed to submit enquiry. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <div className="flex flex-col lg:flex-row h-full">
            {/* Left Side - Image Section (Desktop only) */}
            <div className="hidden lg:flex flex-col justify-between w-[35%] bg-[#eef1ff] relative overflow-hidden">
                <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-blue-400 to-transparent" />
                <div className="pt-2 flex justify-center relative z-10">
                    <img src="/trademarks/regional_academy_png.png" alt="Regional Academy" className="h-50" />
                </div>
                <img src="/subscribe-image-2.svg" alt="Student" className="w-[90%] mx-auto object-contain -scale-x-100 relative z-10" />
            </div>

            {/* Right Side - Form Section */}
            <div className="flex-1 bg-white overflow-y-auto max-h-[90vh]">
                <div className="flex flex-col items-center mb-2 pt-6 px-8">
                    <img src="/REGIONAL-ACADEMY-LOGO.svg" alt="Regional Academy" className="h-12 mb-3 lg:hidden" />
                    <h2 className="text-xl font-semibold text-[#252641]">
                        Let&apos;s Help You CHOOSE the <span className="text-[#5b72ee]">RIGHT COLLEGE</span>
                    </h2>
                </div>

                <div className="p-8 pt-4">
                    <form onSubmit={handleSubmit} className="space-y-5">
                        {/* Row 1: Name & Email */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <FormInput 
                                label="Name" 
                                placeholder="Jaims Smith" 
                                value={name} 
                                onChange={e => setName(e.target.value)} 
                                required
                            />
                            <FormInput 
                                label="Email" 
                                placeholder="jaims@gmail.com" 
                                type="email" 
                                value={email} 
                                onChange={e => setEmail(e.target.value)}
                                required
                            />
                        </div>

                        {/* Row 2: Country & Contact */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <FormSelect
                                label="Select Country"
                                placeholder="Select Country"
                                options={countries}
                                value={selectedCountry}
                                onChange={handleCountryChange}
                            />
                            <div>
                                <FormLabel>Contact Number</FormLabel>
                                <div className="flex">
                                    <div className="flex items-center justify-center px-3 h-11 bg-gray-100 border border-r-0 border-[rgba(0,0,0,0.25)] rounded-l-lg text-sm font-medium text-[#252641] min-w-[60px]">
                                        {isdCode}
                                    </div>
                                    <Input 
                                        placeholder="9876543210" 
                                        className="h-11 rounded-l-none rounded-r-lg border-[rgba(0,0,0,0.25)] bg-white flex-1" 
                                        value={contactNumber}
                                        onChange={e => setContactNumber(e.target.value)}
                                        required
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Row 3: Qualification & State */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <FormSelect 
                                label="Highest Qualification" 
                                placeholder="Select Qualification" 
                                options={qualifications} 
                                value={highestQualification}
                                onChange={setHighestQualification}
                            />
                            <FormSelect
                                label="Select State/Province"
                                placeholder="Select State"
                                options={availableStates}
                                value={selectedState}
                                onChange={setSelectedState}
                            />
                        </div>

                        {/* Row 4: Category & Course */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <FormSelect
                                label="Select a Category of Interest"
                                placeholder="Select Category"
                                options={categories.map(c => ({ label: c.name, value: c.id }))}
                                value={selectedCategory}
                                onChange={handleCategoryChange}
                            />
                            <FormSelect
                                label="Select a Course of Interest"
                                placeholder={selectedCategory ? "Select Course" : "First select a category"}
                                options={availableCourses.map(c => ({ label: c.courseName, value: c.id }))}
                                value={selectedCourse}
                                onChange={setSelectedCourse}
                                disabled={!selectedCategory}
                            />
                        </div>

                        {/* Time Slots */}
                        <div>
                            <FormLabel>Choose Timing</FormLabel>
                            <div className="flex flex-wrap gap-2.5 mt-1.5">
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
                            <Button
                                type="submit"
                                disabled={isSubmitting}
                                className={`bg-[#5b72ee] hover:bg-[#4a61dd] text-white px-12 py-5 rounded-lg cursor-pointer text-base font-medium shadow-md hover:shadow-lg transition-all ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
                            >
                                {isSubmitting ? "Submitting..." : "Submit Enquiry"}
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}

// ============ MAIN COMPONENT (DIALOG WRAPPER) ============
interface EnquiryFormProps {
    trigger: React.ReactNode;
    initialCategories?: Category[];
    initialCourses?: CategoryCourse[];
}

export function EnquiryForm({ trigger, initialCategories, initialCourses }: EnquiryFormProps) {
    const [open, setOpen] = useState(false)

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>{trigger}</DialogTrigger>
            <DialogContent className="sm:max-w-[950px] p-0 overflow-hidden bg-white border-0 rounded-2xl h-[90vh] sm:h-auto">
                <DialogTitle className="sr-only">Enquiry Form - Choose the Right College</DialogTitle>
                <DialogDescription className="sr-only">Fill out this form to get help choosing the right college for you.</DialogDescription>

                <EnquiryFormContent 
                    onSuccess={() => setOpen(false)} 
                    initialCategories={initialCategories}
                    initialCourses={initialCourses}
                />
            </DialogContent>
        </Dialog>
    )
}

