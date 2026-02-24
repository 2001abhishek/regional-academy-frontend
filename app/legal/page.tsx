import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Briefcase, AlertTriangle, Globe, FileText, Ban, ShieldAlert, Users, Scale } from "lucide-react";

export default function LegalPage() {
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
                                Legal Compliance
                            </div>
                            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
                                Legal Disclaimer
                            </h1>
                            <p className="text-xl text-muted-foreground font-poppins max-w-2xl">
                                This Legal Disclaimer governs the use of the website https://regionalacademy.co.in. Please read carefully before using our website.
                            </p>
                            <div className="flex items-center justify-center md:justify-start gap-4 text-sm text-muted-foreground">
                                <span className="flex items-center gap-1">
                                    <FileText className="w-4 h-4" /> Last Updated: {currentDate}
                                </span>
                            </div>
                        </div>
                        <div className="flex-1 flex justify-center md:justify-end relative">
                            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-3xl -z-10" />
                            <Image
                                src="/legal/Lawyer-amico.svg"
                                alt="Legal Disclaimer Illustration"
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
                                        <a href="#introduction" className="hover:text-primary transition-colors">1. Introduction</a>
                                        <a href="#no-authority" className="hover:text-primary transition-colors">2. No Statutory or Institutional Authority</a>
                                        <a href="#no-guarantee" className="hover:text-primary transition-colors">3. No Admission ,Placement or Outcome Guarantee</a>
                                        <a href="#informational" className="hover:text-primary transition-colors">4. Informational Purpose Only</a>
                                        <a href="#accuracy" className="hover:text-primary transition-colors">5. Accuracy &amp; Completeness Disclaimer</a>
                                        <a href="#liability" className="hover:text-primary transition-colors">6. Limitation of Liability</a>
                                        <a href="#third-party" className="hover:text-primary transition-colors">7. Third-Party Links &amp; External Content </a>
                                        <a href="#user-responsibility" className="hover:text-primary transition-colors">8. User Responsibility</a>
                                        <a href="#no-waiver" className="hover:text-primary transition-colors">9. No Waiver</a>
                                        <a href="#amendments" className="hover:text-primary transition-colors">10. Amendments</a>
                                    </nav>
                                </div>
                            </div>

                            {/* Main Text */}
                            <div className="flex-1 prose prose-slate dark:prose-invert max-w-none font-poppins">
                                <div className="space-y-12">

                                    <section id="introduction" className="scroll-mt-24">
                                        <h2 className="text-2xl font-bold font-heading mb-4">1. Introduction</h2>
                                        <p className="text-muted-foreground leading-relaxed">
                                            This Legal Disclaimer governs the use of the website https://regionalacademy.co.in (hereinafter referred to as &quot;the Website&quot;), operated by Regional Academy (hereinafter referred to as &quot;We&quot;, &quot;Us&quot;, or &quot;Our&quot;). This Disclaimer shall be read in conjunction with and as an integral part of the Website&apos;s Privacy Policy and Terms and Conditions.
                                        </p>
                                        <p className="text-muted-foreground leading-relaxed mt-4">
                                            By accessing, browsing, or using the Website in any manner whatsoever, the User expressly acknowledges that they have read, understood, and agreed to be bound by this Legal Disclaimer. If the User does not agree with any part of this Disclaimer, the User must immediately discontinue use of the Website.
                                        </p>
                                    </section>

                                    <Separator />

                                    <section id="no-authority" className="scroll-mt-24">
                                        <div className="flex items-center gap-3 mb-4">
                                            <div className="p-2 rounded-lg bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400">
                                                <ShieldAlert className="w-6 h-6" />
                                            </div>
                                            <h2 className="text-2xl font-bold font-heading m-0">2. No Statutory or Institutional Authority</h2>
                                        </div>
                                        <p className="text-muted-foreground leading-relaxed">
                                            The Website is a privately operated informational and guidance platform. It is not affiliated with, recognised by, or acting on behalf of any university, college, statutory authority, regulatory body, examination authority, or government institution unless expressly stated in writing. Nothing contained on the Website shall be construed as creating any partnership, agency, joint venture, or statutory relationship.
                                        </p>
                                    </section>

                                    <Separator />

                                    <section id="no-guarantee" className="scroll-mt-24">
                                        <div className="flex items-center gap-3 mb-4">
                                            <div className="p-2 rounded-lg bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400">
                                                <Ban className="w-6 h-6" />
                                            </div>
                                            <h2 className="text-2xl font-bold font-heading m-0">3. No Admission, Placement, or Outcome Guarantee</h2>
                                        </div>
                                        <p className="text-muted-foreground leading-relaxed mb-4">
                                            The Website does not guarantee admission, enrollment, placement, scholarship, academic success, ranking, or any specific educational or career outcome. All information provided on the Website is indicative and general in nature and is subject to change without notice.
                                        </p>
                                        <p className="text-muted-foreground leading-relaxed">
                                            The User expressly acknowledges that final decisions regarding admissions, eligibility, fees, counselling, examinations, and approvals are taken solely by the respective educational institutions or competent authorities, and the Website has no control over such decisions.
                                        </p>
                                    </section>

                                    <Separator />

                                    <section id="informational" className="scroll-mt-24">
                                        <div className="flex items-center gap-3 mb-4">
                                            <div className="p-2 rounded-lg bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400">
                                                <Globe className="w-6 h-6" />
                                            </div>
                                            <h2 className="text-2xl font-bold font-heading m-0">4. Informational Purpose Only</h2>
                                        </div>
                                        <p className="text-muted-foreground leading-relaxed mb-4">
                                            All content, including text, data, graphics, listings, comparisons, and guidance available on the Website is provided strictly for general informational purposes only. The information shall not be construed as legal advice, academic advice, professional counselling, statutory advice, or authoritative guidance.
                                        </p>
                                        <p className="text-muted-foreground leading-relaxed">
                                            Users are strongly advised to independently verify information directly from official sources, including university websites, regulatory bodies, and government notifications, before taking any decision.
                                        </p>
                                    </section>

                                    <Separator />

                                    <section id="accuracy" className="scroll-mt-24">
                                        <div className="flex items-center gap-3 mb-4">
                                            <div className="p-2 rounded-lg bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400">
                                                <AlertTriangle className="w-6 h-6" />
                                            </div>
                                            <h2 className="text-2xl font-bold font-heading m-0">5. Accuracy and Completeness Disclaimer</h2>
                                        </div>
                                        <p className="text-muted-foreground leading-relaxed">
                                            While reasonable efforts are made to keep the information accurate and up to date, the Website makes no representations or warranties, express or implied, regarding the accuracy, completeness, reliability, suitability, or availability of the information contained on the Website. The Website shall not be responsible for any errors, omissions, delays, or inaccuracies in the information provided.
                                        </p>
                                    </section>

                                    <Separator />

                                    <section id="liability" className="scroll-mt-24">
                                        <div className="flex items-center gap-3 mb-4">
                                            <div className="p-2 rounded-lg bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400">
                                                <Ban className="w-6 h-6" />
                                            </div>
                                            <h2 className="text-2xl font-bold font-heading m-0">6. Limitation of Liability</h2>
                                        </div>
                                        <p className="text-muted-foreground leading-relaxed mb-4">
                                            To the maximum extent permitted under applicable law, the Website, its owners, operators, affiliates, officers, employees, and agents shall not be liable for any direct, indirect, incidental, consequential, special, punitive, or exemplary damages arising out of or in connection with the use of, reliance upon, or inability to use the Website or its content.
                                        </p>
                                        <p className="text-muted-foreground leading-relaxed">
                                            The User expressly agrees that use of the Website is entirely at their own risk and discretion.
                                        </p>
                                    </section>

                                    <Separator />

                                    <section id="third-party" className="scroll-mt-24">
                                        <div className="flex items-center gap-3 mb-4">
                                            <div className="p-2 rounded-lg bg-cyan-100 dark:bg-cyan-900/30 text-cyan-600 dark:text-cyan-400">
                                                <Globe className="w-6 h-6" />
                                            </div>
                                            <h2 className="text-2xl font-bold font-heading m-0">7. Third-Party Links and External Content</h2>
                                        </div>
                                        <p className="text-muted-foreground leading-relaxed">
                                            The Website may contain links to third-party websites, advertisements, or external resources for informational convenience. The Website does not control, endorse, or assume responsibility for the content, accuracy, legality, privacy practices, or availability of such external websites. Accessing third-party links shall be solely at the User&apos;s own risk.
                                        </p>
                                    </section>

                                    <Separator />

                                    <section id="user-responsibility" className="scroll-mt-24">
                                        <div className="flex items-center gap-3 mb-4">
                                            <div className="p-2 rounded-lg bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400">
                                                <Users className="w-6 h-6" />
                                            </div>
                                            <h2 className="text-2xl font-bold font-heading m-0">8. User Responsibility</h2>
                                        </div>
                                        <p className="text-muted-foreground leading-relaxed">
                                            The User is solely responsible for evaluating the accuracy, usefulness, and suitability of any information available on the Website. Any action taken by the User based on the information provided on the Website shall be strictly at the User&apos;s own discretion and risk.
                                        </p>
                                    </section>

                                    <Separator />

                                    <section id="no-waiver" className="scroll-mt-24">
                                        <div className="flex items-center gap-3 mb-4">
                                            <div className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                                                <Scale className="w-6 h-6" />
                                            </div>
                                            <h2 className="text-2xl font-bold font-heading m-0">9. No Waiver</h2>
                                        </div>
                                        <p className="text-muted-foreground leading-relaxed">
                                            Failure or delay by the Website to enforce any right or provision under this Disclaimer shall not constitute a waiver of such right or provision.
                                        </p>
                                    </section>

                                    <Separator />

                                    <section id="amendments" className="scroll-mt-24">
                                        <h2 className="text-2xl font-bold font-heading mb-4">10. Amendments</h2>
                                        <p className="text-muted-foreground leading-relaxed">
                                            The Website reserves the right to amend, modify, or update this Legal Disclaimer at any time without prior notice. Continued use of the Website after such amendment shall constitute deemed acceptance of the revised Disclaimer.
                                        </p>
                                    </section>

                                    <div className="bg-muted/50 p-6 rounded-xl border border-border mt-8">
                                        <p className="text-sm text-center text-muted-foreground">
                                            If you have any questions regarding this Legal Disclaimer, please contact us at <a href="mailto:support@regionalacademy.in" className="text-primary hover:underline">support@regionalacademy.in</a>.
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
