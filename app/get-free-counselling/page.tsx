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

const OFFICE_LOCATIONS = [
    {
        id: "noida",
        label: "Noida, Uttar Pradesh",
        name: "Headquarters",
        address: "123 Education Lane, Knowledge Park III, Greater Noida, Uttar Pradesh 201306, India",
        phone: "+91 98765 43210",
        altPhone: "+91 12345 67890",
        email: "admissions@regionalacademy.com",
        mapSrc: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3506.136746096574!2d77.4950!3d28.4980!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDI5JzUyLjgiTiA3N8KwMjknNDIuMCJF!5e0!3m2!1sen!2sin!4v1630000000000!5m2!1sen!2sin"
    },
    {
        id: "bhubaneswar",
        label: "Bhubaneswar, Odisha",
        name: "Regional Center - East",
        address: "Plot No. 456, Jaydev Vihar, Near Pal Heights, Bhubaneswar, Odisha 751013, India",
        phone: "+91 99887 76655",
        altPhone: "+91 88776 65544",
        email: "bbsr@regionalacademy.com",
        mapSrc: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3742.0678036127!2d85.8063!3d20.2961!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a1909d2d51e44d3%3A0xf650d9446d3e18a2!2sKalinga%20Hospitals%20Ltd!5e0!3m2!1sen!2sin!4v1630000000001!5m2!1sen!2sin"
    },
    {
        id: "pune",
        label: "Pune, Maharashtra",
        name: "Regional Center - West",
        address: "Level 4, Tech Park, Viman Nagar, Pune, Maharashtra 411014, India",
        phone: "+91 77665 54433",
        altPhone: "+91 66554 43322",
        email: "pune@regionalacademy.com",
        mapSrc: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3782.2613173278896!2d73.9141!3d18.5624!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2c147b8b3a3bf%3A0x6f7fdcc8e41f6e21!2sPhoenix%20Marketcity%20-%20Viman%20Nagar!5e0!3m2!1sen!2sin!4v1630000000002!5m2!1sen!2sin"
    },
    {
        id: "bangalore",
        label: "Bangalore, Karnataka",
        name: "Regional Center - South",
        address: "Prestige Tower, Residency Road, Bengaluru, Karnataka 560025, India",
        phone: "+91 55443 32211",
        altPhone: "+91 44332 21100",
        email: "bangalore@regionalacademy.com",
        mapSrc: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.962586716298!2d77.5938!3d12.9716!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae1670c9b44e6d%3A0xf8dfc3e8517e4fe0!2sBengaluru%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1630000000003!5m2!1sen!2sin"
    },
    {
        id: "hyderabad",
        label: "Hyderabad, Telangana",
        name: "Technical Hub",
        address: "Plot 789, Hitech City Main Rd, Madhapur, Hyderabad, Telangana 500081, India",
        phone: "+91 33221 10099",
        altPhone: "+91 22110 09988",
        email: "hyd@regionalacademy.com",
        mapSrc: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.452792612347!2d78.3772!3d17.4483!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb93dc8c5d69df%3A0x19688eb5c550c207!2sHITEC%20City%2C%20Hyderabad%2C%20Telangana!5e0!3m2!1sen!2sin!4v1630000000004!5m2!1sen!2sin"
    }
]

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
                        <div className="w-full grid md:grid-cols-2 gap-8 items-start">
                            {/* Office Location Card */}
                            <div className="bg-white p-8 rounded-2xl shadow-card border border-border hover:shadow-card-highlight transition-shadow duration-300 h-full">
                                <div className="flex items-center justify-between mb-6">
                                    <h3 className="text-2xl font-bold text-foreground font-heading flex items-center gap-2">
                                        <MapPin className="text-primary h-6 w-6" />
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
                                            <p className="text-muted-foreground leading-relaxed">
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
                                            <p className="text-muted-foreground">{currentLocation.phone}</p>
                                            <p className="text-muted-foreground">{currentLocation.altPhone}</p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-4">
                                        <div className="bg-primary/10 p-3 rounded-full shrink-0">
                                            <Mail className="text-primary h-5 w-5" />
                                        </div>
                                        <div>
                                            <p className="font-semibold text-foreground mb-1">Email</p>
                                            <p className="text-muted-foreground">{currentLocation.email}</p>
                                            <p className="text-muted-foreground">support@regionalacademy.com</p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-4">
                                        <div className="bg-primary/10 p-3 rounded-full shrink-0">
                                            <Clock className="text-primary h-5 w-5" />
                                        </div>
                                        <div>
                                            <p className="font-semibold text-foreground mb-1">Working Hours</p>
                                            <p className="text-muted-foreground">Mon - Sat: 9:00 AM - 6:00 PM</p>
                                            <p className="text-muted-foreground">Sunday: Closed</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Map or Image Placeholder */}
                            <div className="rounded-2xl overflow-hidden shadow-card border border-border h-[400px] md:h-full min-h-[400px] relative bg-gray-100 flex items-center justify-center group">
                                {/* You can replace this with an actual Google Maps iframe */}
                                <iframe
                                    title="Office Location"
                                    src={currentLocation.mapSrc}
                                    className="absolute inset-0 w-full h-full border-0 opacity-80 hover:opacity-100 transition-opacity"
                                    loading="lazy"
                                ></iframe>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
