"use client"

import { EnquiryFormContent } from "@/components/enquiry-form"
import { MapPin, Phone, Mail, Clock } from "lucide-react"
import { useState } from "react"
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
        id: "noida",
        label: "Noida, Uttar Pradesh",
        name: "Headquarters",
        address: "123 Education Lane, Knowledge Park III, Greater Noida, Uttar Pradesh 201306, India",
        lat: 28.4792,
        lng: 77.4845,
        phone: "+91 98765 43210",
        altPhone: "+91 12345 67890",
        email: "admissions@regionalacademy.com",
    },
    {
        id: "bhubaneswar",
        label: "Bhubaneswar, Odisha",
        name: "Regional Center - East",
        address: "Plot No. 456, Jaydev Vihar, Near Pal Heights, Bhubaneswar, Odisha 751013, India",
        lat: 20.2945,
        lng: 85.8166,
        phone: "+91 99887 76655",
        altPhone: "+91 88776 65544",
        email: "bbsr@regionalacademy.com",
    },
    {
        id: "pune",
        label: "Pune, Maharashtra",
        name: "Regional Center - West",
        address: "Level 4, Tech Park, Viman Nagar, Pune, Maharashtra 411014, India",
        lat: 18.5665,
        lng: 73.9122,
        phone: "+91 77665 54433",
        altPhone: "+91 66554 43322",
        email: "pune@regionalacademy.com",
    },
    {
        id: "bangalore",
        label: "Bangalore, Karnataka",
        name: "Regional Center - South",
        address: "Prestige Tower, Residency Road, Bengaluru, Karnataka 560025, India",
        lat: 12.9739,
        lng: 77.6115,
        phone: "+91 55443 32211",
        altPhone: "+91 44332 21100",
        email: "bangalore@regionalacademy.com",
    },
    {
        id: "hyderabad",
        label: "Hyderabad, Telangana",
        name: "Technical Hub",
        address: "Plot 789, Hitech City Main Rd, Madhapur, Hyderabad, Telangana 500081, India",
        lat: 17.4416,
        lng: 78.3826,
        phone: "+91 33221 10099",
        altPhone: "+91 22110 09988",
        email: "hyd@regionalacademy.com",
    }
]

// Dynamically import the map to avoid SSR issues with Leaflet
const LocationsMap = dynamic(() => import("@/components/locations-map/locations-map"), {
    ssr: false,
    loading: () => (
        <div className="w-full h-full flex items-center justify-center bg-muted/50">
            <MapPin className="h-10 w-10 text-muted-foreground animate-pulse" />
        </div>
    ),
})

export default function GetFreeCounsellingPage() {
    const [selectedLocId, setSelectedLocId] = useState("noida")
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

                    <div className="space-y-4">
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
                                    <div className="flex items-start gap-4">
                                        <div className="bg-primary/10 p-3 rounded-full shrink-0">
                                            <MapPin className="text-primary h-5 w-5" />
                                        </div>
                                        <div>
                                            <p className="font-semibold text-foreground mb-1">{currentLocation.name}</p>
                                            <p className="text-muted-foreground leading-relaxed text-sm md:text-base">
                                                {currentLocation.address}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-4">
                                        <div className="bg-primary/10 p-3 rounded-full shrink-0">
                                            <Phone className="text-primary h-5 w-5" />
                                        </div>
                                        <div>
                                            <p className="font-semibold text-foreground mb-1">Phone</p>
                                            <p className="text-muted-foreground text-sm md:text-base">{currentLocation.phone}</p>
                                            <p className="text-muted-foreground text-sm md:text-base">{currentLocation.altPhone}</p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-4">
                                        <div className="bg-primary/10 p-3 rounded-full shrink-0">
                                            <Mail className="text-primary h-5 w-5" />
                                        </div>
                                        <div>
                                            <p className="font-semibold text-foreground mb-1">Email</p>
                                            <p className="text-muted-foreground text-sm md:text-base">{currentLocation.email}</p>
                                            <p className="text-muted-foreground text-sm md:text-base">support@regionalacademy.com</p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-4">
                                        <div className="bg-primary/10 p-3 rounded-full shrink-0">
                                            <Clock className="text-primary h-5 w-5" />
                                        </div>
                                        <div>
                                            <p className="font-semibold text-foreground mb-1">Working Hours</p>
                                            <p className="text-muted-foreground text-sm md:text-base">Mon - Sat: 9:00 AM - 6:00 PM</p>
                                            <p className="text-muted-foreground text-sm md:text-base">Sunday: Closed</p>
                                        </div>
                                    </div>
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
