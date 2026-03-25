"use client"
import { useSearchParams } from "next/navigation"
import { EnquiryFormContent } from "@/components/enquiry-form"
import { MapPin, Phone, Mail, Clock } from "lucide-react"
import { Suspense, useState } from "react"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import dynamic from "next/dynamic"

const OFFICE_LOCATIONS = [
    {
  id: "bhubaneswar",
  label: "Bhubaneswar, Odisha",
  name: "Regional Academy Headquarters – Bhubaneswar",
  address: "613/5636, Shining Villa, 1st Floor, Jagamara, Bhubaneswar, Odisha 751030, India",
  lat: 20.2599,
  lng: 85.8040,
  phone: "06743586108",
  altPhone: "",
  email: "regionalacademyedu@gmail.com"
},
    {
        id: "noida",
        label: "Noida, Uttar Pradesh",
        name: "Regional Center - Uttar Pradesh",
        address: "123 Education Lane, Knowledge Park III, Greater Noida, Uttar Pradesh 201306, India",
        lat: 28.4792,
        lng: 77.4845,
        phone: "06743586108",
        altPhone: "",
        email: "regionalacademyedu@gmail.com",
    },
    {
        id: "mumbai",
        label: "Mumbai, Maharashtra",
        name: "Regional Center - West",
        address: "",
        lat: 19.0760,
        lng: 72.8777,
        phone: "06743586108",
        altPhone: "",
        email: "regionalacademyedu@gmail.com",
    },
    {
        id: "visakhapatnam",
        label: "Visakhapatnam, Andhra Pradesh",
        name: "Regional Center - South East",
        address: "",
        lat: 17.6868,
        lng: 83.2185,
        phone: "06743586108",
        altPhone: "",
        email: "regionalacademyedu@gmail.com",
    },
    {
        id: "delhi",
        label: "Delhi",
        name: "Regional Center - North",
        address: "",
        lat: 28.6139,
        lng: 77.2090,
        phone: "06743586108",
        altPhone: "",
        email: "regionalacademyedu@gmail.com",
    },
    {
        id: "patna",
        label: "Patna, Bihar",
        name: "Regional Center - East",
        address: "",
        lat: 25.5941,
        lng: 85.1376,
        phone: "06743586108",
        altPhone: "",
        email: "regionalacademyedu@gmail.com",
    },
    {
        id: "ranchi",
        label: "Ranchi, Jharkhand",
        name: "Regional Center - Jharkhand",
        address: "",
        lat: 23.3441,
        lng: 85.3096,
        phone: "06743586108",
        altPhone: "",
        email: "regionalacademyedu@gmail.com",
    },
    {
        id: "jaipur",
        label: "Jaipur, Rajasthan",
        name: "Regional Center - Rajasthan",
        address: "",
        lat: 26.9124,
        lng: 75.7873,
        phone: "06743586108",
        altPhone: "",
        email: "regionalacademyedu@gmail.com",
    },
    {
        id: "kolkata",
        label: "Kolkata, West Bengal",
        name: "Regional Center - East",
        address: "",
        lat: 22.5726,
        lng: 88.3639,
        phone: "06743586108",
        altPhone: "",
        email: "regionalacademyedu@gmail.com",
    },
    {
        id: "chennai",
        label: "Chennai, Tamil Nadu",
        name: "Regional Center - South",
        address: "",
        lat: 13.0827,
        lng: 80.2707,
        phone: "06743586108",
        altPhone: "",
        email: "regionalacademyedu@gmail.com",
    }
]

// Dynamically import the map to avoid SSR issues with Leaflet
const LocationsMap = dynamic(() => import("@/components/locations-map"), {
    ssr: false,
    loading: () => (
        <div className="w-full h-full flex items-center justify-center bg-muted/50">
            <MapPin className="h-10 w-10 text-muted-foreground animate-pulse" />
        </div>
    ),
})

// Helper component for Office Details rows
function ContactItem({ icon: Icon, title, children }: { icon: any, title: string, children: React.ReactNode }) {
    return (
        <div className="flex items-start gap-4">
            <div className="bg-primary/10 p-3 rounded-full shrink-0">
                <Icon className="text-primary h-5 w-5" />
            </div>
            <div>
                <p className="font-semibold text-foreground mb-1">{title}</p>
                {children}
            </div>
        </div>
    )
}

export default function GetFreeCounsellingPage() {
    return (
        <Suspense fallback={
            <div className="min-h-screen bg-muted/30 py-12 md:py-20 flex items-center justify-center">
                <MapPin className="h-10 w-10 text-muted-foreground animate-pulse" />
            </div>
        }>
            <CounsellingContent />
        </Suspense>
    )
}

function CounsellingContent() {
    const searchParams = useSearchParams()
    const loc = searchParams.get("loc") || "bhubaneswar"

    const [selectedLocId, setSelectedLocId] = useState(loc)
    const currentLocation = OFFICE_LOCATIONS.find(l => l.id === selectedLocId) || OFFICE_LOCATIONS[0]

    return (
        <div className="min-h-screen bg-muted/30 py-12 md:py-20 animate-fade-in">
            <div className="max-w-7xl mx-auto px-4 md:px-8">
                {/* Header Section */}
                <div className="text-center mb-12 md:mb-16">
                    <h1 className="text-3xl md:text-5xl font-bold font-heading text-foreground mb-4">
                        Get Free <span className="text-primary">Counselling</span>
                    </h1>
                    <p className="text-muted-foreground text-lg max-w-2xl mx-auto font-poppins">
                        Expert guidance to help you make informed decisions about your future career path.
                    </p>
                </div>

                <div className="flex flex-col gap-12 md:gap-20">
                    {/* Top Section - Enquiry Form */}
                    <div className="w-full bg-white rounded-2xl shadow-card border border-border overflow-hidden">
                        <EnquiryFormContent />
                    </div>

                    <div className="space-y-6">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                            <h2 className="text-2xl md:text-3xl font-bold font-heading text-foreground">
                                <span className="text-primary">Or</span> choose your nearest office for visit
                            </h2>
                            <Select value={selectedLocId} onValueChange={setSelectedLocId}>
                                <SelectTrigger className="w-full sm:w-[280px] bg-background border-border shadow-sm font-medium">
                                    <SelectValue placeholder="Select Location" />
                                </SelectTrigger>
                                <SelectContent>
                                    {OFFICE_LOCATIONS.map((loc) => (
                                        <SelectItem key={loc.id} value={loc.id}>
                                            {loc.label}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>

                        {/* Bottom Section - Office Details */}
                        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
                            {/* Office Location Card */}
                            <div className="bg-white p-6 md:p-8 rounded-2xl shadow-card border border-border hover:shadow-card-highlight transition-shadow duration-300 h-full">
                                <div className="flex items-center justify-between mb-6">
                                    <h3 className="text-xl md:text-2xl font-bold text-foreground font-heading flex items-center gap-2">
                                        <MapPin className="text-primary h-5 w-5 md:h-6 md:w-6" />
                                        Our Office
                                    </h3>
                                </div>

                                <div className="space-y-6">
                                    <ContactItem icon={MapPin} title={currentLocation.name}>
                                        <p className="text-muted-foreground leading-relaxed text-sm md:text-base">
                                            {currentLocation.address || currentLocation.label}
                                        </p>
                                    </ContactItem>

                                    <ContactItem icon={Phone} title="Phone">
                                        <p className="text-muted-foreground text-sm md:text-base">{currentLocation.phone}</p>
                                        <p className="text-muted-foreground text-sm md:text-base">{currentLocation.altPhone}</p>
                                    </ContactItem>

                                    <ContactItem icon={Mail} title="Email">
                                        <p className="text-muted-foreground text-sm md:text-base">{currentLocation.email}</p>
                                    </ContactItem>

                                    <ContactItem icon={Clock} title="Working Hours">
                                        <p className="text-muted-foreground text-sm md:text-base">Mon - Sat: 9:00 AM - 6:00 PM</p>
                                        <p className="text-muted-foreground text-sm md:text-base">Sunday: Closed</p>
                                    </ContactItem>
                                </div>
                            </div>

                            {/* Map or Image Placeholder */}
                            <div className="rounded-2xl overflow-hidden shadow-card border border-border h-[400px] md:h-full min-h-[400px] relative bg-gray-100 flex items-center justify-center group z-0">
                                <LocationsMap location={currentLocation} />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}