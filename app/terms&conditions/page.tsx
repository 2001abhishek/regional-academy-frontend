import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { FileSignature, Users, BookOpen, IndianRupee, RotateCcw, Scale } from "lucide-react";

export default function TermsAndConditionsPage() {
    const currentDate = new Date().toLocaleDateString("en-IN", {
        year: "numeric",
        month: "long",
        day: "numeric",
    });

    return (
        <div className="min-h-screen bg-background">
            {/* Hero Section */}
            <div className="relative bg-primary/5 pb-20 pt-10 lg:pt-20">
                <div className="absolute inset-0 bg-grid-black/[0.02] -z-10" />
                <div className="container mx-auto px-4 md:px-6">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-10">
                        <div className="flex-1 space-y-6 text-center md:text-left">
                            <div className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-primary text-primary-foreground hover:bg-primary/80">
                                User Assignment
                            </div>
                            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
                                Terms and Conditions
                            </h1>
                            <p className="text-xl text-muted-foreground font-poppins max-w-2xl">
                                Please read these terms carefully before using our services. They define the relationship between you and Regional Academy.
                            </p>
                            <div className="flex items-center justify-center md:justify-start gap-4 text-sm text-muted-foreground">
                                <span className="flex items-center gap-1">
                                    <FileSignature className="w-4 h-4" /> Last Updated: {currentDate}
                                </span>
                            </div>
                        </div>
                        <div className="flex-1 flex justify-center md:justify-end relative">
                            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl -z-10" />
                            <Image
                                src="/terms&conditions/Accept terms-rafiki.svg"
                                alt="Terms and Conditions Illustration"
                                width={500}
                                height={500}
                                className="w-full max-w-[400px] md:max-w-[500px] h-auto drop-shadow-lg"
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Content Section */}
            <div className="container mx-auto px-4 md:px-6 py-12 -mt-16">
                <Card className="border-none shadow-2xl bg-card/50 backdrop-blur-sm">
                    <CardContent className="p-6 md:p-10 lg:p-12">
                        <div className="flex flex-col lg:flex-row gap-12">
                            {/* Sidebar / Navigation */}
                            <div className="hidden lg:block w-1/4 space-y-8">
                                <div className="sticky top-24 space-y-6">
                                    <div className="relative w-full h-24 mb-6">
                                        <Image
                                            src="/trademarks/regional_academy_png.png"
                                            fill
                                            className="object-contain object-left"
                                            alt="Regional Academy Logo"
                                        />
                                    </div>
                                    <h3 className="font-heading text-lg font-semibold">Contents</h3>
                                    <nav className="flex flex-col space-y-3 text-sm text-muted-foreground font-poppins">
                                        <a href="#services" className="hover:text-primary transition-colors">1. Scope of Services</a>
                                        <a href="#responsibilities" className="hover:text-primary transition-colors">2. Student Responsibilities</a>
                                        <a href="#fees" className="hover:text-primary transition-colors">3. Fees & Payments</a>
                                        <a href="#refund" className="hover:text-primary transition-colors">4. Refund Policy</a>
                                        <a href="#confidentiality" className="hover:text-primary transition-colors">5. Confidentiality</a>
                                        <a href="#termination" className="hover:text-primary transition-colors">6. Termination</a>
                                        <a href="#jurisdiction" className="hover:text-primary transition-colors">7. Governing Law</a>
                                    </nav>
                                </div>
                            </div>

                            {/* Main Text */}
                            <div className="flex-1 prose prose-slate dark:prose-invert max-w-none font-poppins">
                                <div className="space-y-12">

                                    <section id="services" className="scroll-mt-24">
                                        <div className="flex items-center gap-3 mb-4">
                                            <div className="p-2 rounded-lg bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400">
                                                <BookOpen className="w-6 h-6" />
                                            </div>
                                            <h2 className="text-2xl font-bold font-heading m-0">1. Scope of Services</h2>
                                        </div>
                                        <p className="text-muted-foreground leading-relaxed">
                                            <strong>Regional Academy</strong> provides educational consulting and counseling services, including but not limited to university shortlisting, application assistance, career counseling, entrance exam guidance, and pre-departure briefings. The aim is to assist students in securing admission to educational institutions that match their profile and career goals.
                                        </p>
                                    </section>

                                    <Separator />

                                    <section id="responsibilities" className="scroll-mt-24">
                                        <div className="flex items-center gap-3 mb-4">
                                            <div className="p-2 rounded-lg bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400">
                                                <Users className="w-6 h-6" />
                                            </div>
                                            <h2 className="text-2xl font-bold font-heading m-0">2. Student's Responsibilities</h2>
                                        </div>
                                        <p className="text-muted-foreground leading-relaxed mb-4">
                                            The student agrees to:
                                        </p>
                                        <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                                            <li>Provide accurate, truthful, and complete information regarding their academic background and personal details.</li>
                                            <li>Submit all required documents (transcripts, diverse IDs, etc.) in a timely manner.</li>
                                            <li>Attend scheduled counseling sessions and respond promptly to communications.</li>
                                            <li>Pay application fees and tuition fees directly to the respective institutions/authorities as required.</li>
                                        </ul>
                                    </section>

                                    <Separator />

                                    <section id="fees" className="scroll-mt-24">
                                        <div className="flex items-center gap-3 mb-4">
                                            <div className="p-2 rounded-lg bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400">
                                                <IndianRupee className="w-6 h-6" />
                                            </div>
                                            <h2 className="text-2xl font-bold font-heading m-0">3. Fees and Payment Terms</h2>
                                        </div>
                                        <p className="text-muted-foreground leading-relaxed">
                                            Service fees charged by Regional Academy are for the consulting services provided and are separate from any application fees or tuition fees charged by universities. Payment must be made as per the agreed schedule. Failure to pay on time may result in suspension of services.
                                        </p>
                                    </section>

                                    <Separator />

                                    <section id="refund" className="scroll-mt-24">
                                        <div className="flex items-center gap-3 mb-4">
                                            <div className="p-2 rounded-lg bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400">
                                                <RotateCcw className="w-6 h-6" />
                                            </div>
                                            <h2 className="text-2xl font-bold font-heading m-0">4. Refund Policy</h2>
                                        </div>
                                        <p className="text-muted-foreground leading-relaxed">
                                            Consulting fees are broadly <strong>non-refundable</strong> once services have commenced (e.g., profile evaluation, counseling session). Refunds may only be considered in exceptional circumstances where Regional Academy is unable to deliver the agreed-upon services, subject to management discretion and review. Application fees paid to universities are strictly non-refundable.
                                        </p>
                                    </section>

                                    <Separator />

                                    <section id="confidentiality" className="scroll-mt-24">
                                        <h2 className="text-2xl font-bold font-heading mb-4">5. Confidentiality</h2>
                                        <p className="text-muted-foreground leading-relaxed">
                                            We respect your privacy. All personal and academic information shared with us will be kept confidential and used solely for the purpose of your admission and counseling process, in accordance with our Privacy Policy.
                                        </p>
                                    </section>

                                    <Separator />

                                    <section id="jurisdiction" className="scroll-mt-24">
                                        <div className="flex items-center gap-3 mb-4">
                                            <div className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                                                <Scale className="w-6 h-6" />
                                            </div>
                                            <h2 className="text-2xl font-bold font-heading m-0">7. Governing Law</h2>
                                        </div>
                                        <p className="text-muted-foreground leading-relaxed">
                                            These Terms and Conditions shall be governed by and construed in accordance with the laws of India. Any disputes arising out of or in connection with these terms shall be subject to the exclusive jurisdiction of the courts in India.
                                        </p>
                                    </section>

                                    <div className="bg-primary/5 p-6 rounded-xl border border-primary/10 mt-8">
                                        <p className="text-sm text-center text-muted-foreground">
                                            By proceeding with our services, you acknowledge that you have read, understood, and agreed to these Terms and Conditions.
                                        </p>
                                    </div>

                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}