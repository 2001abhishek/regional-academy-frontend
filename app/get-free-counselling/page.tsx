"use client"

import { EnquiryFormContent } from "@/components/enquiry-form"
import { MapPin, Phone, Mail, Clock } from "lucide-react"

export default function GetFreeCounsellingPage() {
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

                    {/* Bottom Section - Office Details */}
                    <div className="w-full grid md:grid-cols-2 gap-8 items-start">
                        {/* Office Location Card */}
                        <div className="bg-white p-8 rounded-2xl shadow-card border border-border hover:shadow-card-highlight transition-shadow duration-300 h-full">
                            <h3 className="text-2xl font-bold text-foreground mb-6 font-heading flex items-center gap-2">
                                <MapPin className="text-primary h-6 w-6" />
                                Our Office
                            </h3>

                            <div className="space-y-6">
                                <div className="flex items-start gap-4">
                                    <div className="bg-primary/10 p-3 rounded-full shrink-0">
                                        <MapPin className="text-primary h-5 w-5" />
                                    </div>
                                    <div>
                                        <p className="font-semibold text-foreground mb-1">Headquarters</p>
                                        <p className="text-muted-foreground leading-relaxed">
                                            123 Education Lane, Knowledge Park III,<br />
                                            Greater Noida, Uttar Pradesh 201306,<br />
                                            India
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="bg-primary/10 p-3 rounded-full shrink-0">
                                        <Phone className="text-primary h-5 w-5" />
                                    </div>
                                    <div>
                                        <p className="font-semibold text-foreground mb-1">Phone</p>
                                        <p className="text-muted-foreground">+91 98765 43210</p>
                                        <p className="text-muted-foreground">+91 12345 67890</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="bg-primary/10 p-3 rounded-full shrink-0">
                                        <Mail className="text-primary h-5 w-5" />
                                    </div>
                                    <div>
                                        <p className="font-semibold text-foreground mb-1">Email</p>
                                        <p className="text-muted-foreground">admissions@regionalacademy.com</p>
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
                            <span className="text-muted-foreground font-medium flex items-center gap-2 group-hover:scale-105 transition-transform">
                                <MapPin className="h-5 w-5" />
                                View on Map
                            </span>
                            {/* You can replace this with an actual Google Maps iframe */}
                            <iframe
                                title="Office Location"
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3506.136746096574!2d77.4950!3d28.4980!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDI5JzUyLjgiTiA3N8KwMjknNDIuMCJF!5e0!3m2!1sen!2sin!4v1630000000000!5m2!1sen!2sin"
                                className="absolute inset-0 w-full h-full border-0 opacity-80 hover:opacity-100 transition-opacity"
                                loading="lazy"
                            ></iframe>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
