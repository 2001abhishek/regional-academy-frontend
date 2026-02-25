import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { FileSignature, Users, BookOpen, Shield, Scale, Globe, Ban, Lock, AlertTriangle, Gavel } from "lucide-react";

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
                                User Agreement
                            </div>
                            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
                                Terms and Conditions
                            </h1>
                            <p className="text-xl text-muted-foreground font-poppins max-w-2xl">
                                These Terms and Conditions constitute a legally binding agreement between the Website and any person accessing, browsing, or using the Website.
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
                                        <a href="#introduction" className="hover:text-primary transition-colors">1. Introduction</a>
                                        <a href="#services" className="hover:text-primary transition-colors">2. Nature &amp; Scope of Services</a>
                                        <a href="#eligibility" className="hover:text-primary transition-colors">3. User Eligibility &amp; Obligations</a>
                                        <a href="#no-advice" className="hover:text-primary transition-colors">4. No Professional or Statutory Advice</a>
                                        <a href="#ip-rights" className="hover:text-primary transition-colors">5. Intellectual Property Rights</a>
                                        <a href="#privacy" className="hover:text-primary transition-colors">6. Privacy &amp; Data Protection</a>
                                        <a href="#third-party" className="hover:text-primary transition-colors">7. Third-Party Links &amp; Content </a>
                                        <a href="#disclaimer" className="hover:text-primary transition-colors">8. Disclaimer of Warranties</a>
                                        <a href="#liability" className="hover:text-primary transition-colors">9. Limitation of Liability</a>
                                        <a href="#indemnity" className="hover:text-primary transition-colors">10. Indemnity</a>
                                        <a href="#termination" className="hover:text-primary transition-colors">11. Suspension &amp; Termination</a>
                                        <a href="#grievance" className="hover:text-primary transition-colors">12. Grievance Redressal</a>
                                        <a href="#severability" className="hover:text-primary transition-colors">13. Severability</a>
                                        <a href="#amendments" className="hover:text-primary transition-colors">14. Amendments</a>
                                    </nav>
                                </div>
                            </div>

                            {/* Main Text */}
                            <div className="flex-1 prose prose-slate dark:prose-invert max-w-none font-poppins">
                                <div className="space-y-12">

                                    <section id="introduction" className="scroll-mt-24">
                                        <h2 className="text-2xl font-bold font-heading mb-4">1. Introduction</h2>
                                        <p className="text-muted-foreground leading-relaxed">
                                            These Terms and Conditions (&quot;Terms&quot;) govern the access to and use of the website https://regionalacademy.co.in (hereinafter referred to as &quot;the Website&quot;) operated by Regional Academy (hereinafter referred to as &quot;We&quot;, &quot;Us&quot;, or &quot;Our&quot;). These Terms constitute a legally binding agreement between the Website and any person accessing, browsing, or using the Website (hereinafter referred to as &quot;User&quot;, &quot;You&quot;, or &quot;Your&quot;).
                                        </p>
                                        <p className="text-muted-foreground leading-relaxed mt-4">
                                            By accessing or using the Website in any manner whatsoever, the User expressly acknowledges that they have read, understood, and agreed to be bound by these Terms, the Privacy Policy, and all applicable laws in force in India. If the User does not agree to these Terms, they must immediately discontinue use of the Website.
                                        </p>
                                    </section>

                                    <Separator />

                                    <section id="services" className="scroll-mt-24">
                                        <div className="flex items-center gap-3 mb-4">
                                            <div className="p-2 rounded-lg bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400">
                                                <BookOpen className="w-6 h-6" />
                                            </div>
                                            <h2 className="text-2xl font-bold font-heading m-0">2. Nature and Scope of Services</h2>
                                        </div>
                                        <p className="text-muted-foreground leading-relaxed mb-4">
                                            The Website functions solely as an informational and guidance platform providing general information relating to educational institutions, courses, admission processes, and career-related content. The Website does not operate as a university, college, statutory authority, admission-granting body, or examination-conducting authority.
                                        </p>
                                        <p className="text-muted-foreground leading-relaxed">
                                            The User expressly acknowledges that the Website does not guarantee admission, enrollment, placement, scholarship, academic success, or any specific outcome. All information provided on the Website is indicative, advisory, and subject to change without notice.
                                        </p>
                                    </section>

                                    <Separator />

                                    <section id="eligibility" className="scroll-mt-24">
                                        <div className="flex items-center gap-3 mb-4">
                                            <div className="p-2 rounded-lg bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400">
                                                <Users className="w-6 h-6" />
                                            </div>
                                            <h2 className="text-2xl font-bold font-heading m-0">3. User Eligibility and Obligations</h2>
                                        </div>
                                        <p className="text-muted-foreground leading-relaxed mb-4">
                                            The User represents and warrants that they are legally competent to enter into a binding contract under Indian law. In the case of a minor, access to the Website shall be deemed to be under the supervision and consent of a parent or legal guardian.
                                        </p>
                                        <p className="text-muted-foreground leading-relaxed">
                                            The User agrees to provide accurate, complete, and truthful information while using the Website and shall be solely responsible for any consequences arising out of submission of false, misleading, or incomplete information. The User shall not misuse the Website, interfere with its operation, or attempt to gain unauthorized access to any part of the Website or its systems.
                                        </p>
                                    </section>

                                    <Separator />

                                    <section id="no-advice" className="scroll-mt-24">
                                        <div className="flex items-center gap-3 mb-4">
                                            <div className="p-2 rounded-lg bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400">
                                                <AlertTriangle className="w-6 h-6" />
                                            </div>
                                            <h2 className="text-2xl font-bold font-heading m-0">4. No Professional or Statutory Advice</h2>
                                        </div>
                                        <p className="text-muted-foreground leading-relaxed mb-4">
                                            The information provided on the Website shall not be construed as professional, legal, academic, or statutory advice. The User is advised to independently verify information from official sources such as universities, regulatory bodies, or government authorities before making any decision.
                                        </p>
                                        <p className="text-muted-foreground leading-relaxed">
                                            The Website disclaims all responsibility for decisions taken by the User based on the information available on the Website.
                                        </p>
                                    </section>

                                    <Separator />

                                    <section id="ip-rights" className="scroll-mt-24">
                                        <div className="flex items-center gap-3 mb-4">
                                            <div className="p-2 rounded-lg bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400">
                                                <Shield className="w-6 h-6" />
                                            </div>
                                            <h2 className="text-2xl font-bold font-heading m-0">5. Intellectual Property Rights</h2>
                                        </div>
                                        <p className="text-muted-foreground leading-relaxed mb-4">
                                            All content available on the Website, including but not limited to text, graphics, logos, design elements, layout, software, and data, is the exclusive property of the Website or its licensors and is protected under applicable intellectual property laws.
                                        </p>
                                        <p className="text-muted-foreground leading-relaxed">
                                            The User shall not copy, reproduce, distribute, modify, publish, transmit, or exploit any content from the Website without prior written permission. Unauthorized use shall constitute a violation of intellectual property laws and these Terms.
                                        </p>
                                    </section>

                                    <Separator />

                                    <section id="privacy" className="scroll-mt-24">
                                        <div className="flex items-center gap-3 mb-4">
                                            <div className="p-2 rounded-lg bg-teal-100 dark:bg-teal-900/30 text-teal-600 dark:text-teal-400">
                                                <Lock className="w-6 h-6" />
                                            </div>
                                            <h2 className="text-2xl font-bold font-heading m-0">6. Privacy and Data Protection</h2>
                                        </div>
                                        <p className="text-muted-foreground leading-relaxed">
                                            The collection, use, storage, and processing of personal data provided by the User shall be governed strictly by the Privacy Policy of the Website, which forms an integral part of these Terms. By using the Website, the User expressly consents to such processing in accordance with the Privacy Policy and applicable laws.
                                        </p>
                                    </section>

                                    <Separator />

                                    <section id="third-party" className="scroll-mt-24">
                                        <div className="flex items-center gap-3 mb-4">
                                            <div className="p-2 rounded-lg bg-cyan-100 dark:bg-cyan-900/30 text-cyan-600 dark:text-cyan-400">
                                                <Globe className="w-6 h-6" />
                                            </div>
                                            <h2 className="text-2xl font-bold font-heading m-0">7. Third-Party Links and Content</h2>
                                        </div>
                                        <p className="text-muted-foreground leading-relaxed">
                                            The Website may contain links to third-party websites or resources for informational purposes. The Website does not control, endorse, or assume responsibility for the content, privacy practices, or accuracy of such third-party websites. Accessing third-party links shall be at the sole risk of the User.
                                        </p>
                                    </section>

                                    <Separator />

                                    <section id="disclaimer" className="scroll-mt-24">
                                        <div className="flex items-center gap-3 mb-4">
                                            <div className="p-2 rounded-lg bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400">
                                                <AlertTriangle className="w-6 h-6" />
                                            </div>
                                            <h2 className="text-2xl font-bold font-heading m-0">8. Disclaimer of Warranties</h2>
                                        </div>
                                        <p className="text-muted-foreground leading-relaxed mb-4">
                                            The Website is provided on an &quot;as is&quot; and &quot;as available&quot; basis. The Website makes no representations or warranties of any kind, express or implied, including but not limited to warranties of accuracy, completeness, reliability, fitness for a particular purpose, or uninterrupted availability.
                                        </p>
                                        <p className="text-muted-foreground leading-relaxed">
                                            The Website does not warrant that the information provided will be error-free, up-to-date, or suitable for the User&apos;s specific requirements.
                                        </p>
                                    </section>

                                    <Separator />

                                    <section id="liability" className="scroll-mt-24">
                                        <div className="flex items-center gap-3 mb-4">
                                            <div className="p-2 rounded-lg bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400">
                                                <Ban className="w-6 h-6" />
                                            </div>
                                            <h2 className="text-2xl font-bold font-heading m-0">9. Limitation of Liability</h2>
                                        </div>
                                        <p className="text-muted-foreground leading-relaxed mb-4">
                                            To the maximum extent permitted by law, the Website, its owners, affiliates, officers, employees, and agents shall not be liable for any direct, indirect, incidental, consequential, special, or punitive damages arising out of or in connection with the use of or inability to use the Website, reliance on information provided, unauthorized access to data, or any third-party actions.
                                        </p>
                                        <p className="text-muted-foreground leading-relaxed">
                                            The User expressly agrees that any use of the Website is entirely at their own risk.
                                        </p>
                                    </section>

                                    <Separator />

                                    <section id="indemnity" className="scroll-mt-24">
                                        <div className="flex items-center gap-3 mb-4">
                                            <div className="p-2 rounded-lg bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400">
                                                <Shield className="w-6 h-6" />
                                            </div>
                                            <h2 className="text-2xl font-bold font-heading m-0">10. Indemnity</h2>
                                        </div>
                                        <p className="text-muted-foreground leading-relaxed">
                                            The User agrees to indemnify, defend, and hold harmless the Website, its owners, affiliates, employees, and agents from and against any claims, losses, damages, liabilities, costs, or expenses arising out of the User&apos;s breach of these Terms, violation of applicable laws, or misuse of the Website.
                                        </p>
                                    </section>

                                    <Separator />

                                    <section id="termination" className="scroll-mt-24">
                                        <div className="flex items-center gap-3 mb-4">
                                            <div className="p-2 rounded-lg bg-rose-100 dark:bg-rose-900/30 text-rose-600 dark:text-rose-400">
                                                <Ban className="w-6 h-6" />
                                            </div>
                                            <h2 className="text-2xl font-bold font-heading m-0">11. Suspension and Termination</h2>
                                        </div>
                                        <p className="text-muted-foreground leading-relaxed">
                                            The Website reserves the right to suspend or terminate access to the Website, without prior notice, if the User is found to be in violation of these Terms, applicable laws, or engaged in activities that may harm the Website or other users.
                                        </p>
                                    </section>

                                    <Separator />

                                    <section id="grievance" className="scroll-mt-24 bg-primary/5 p-6 rounded-xl border border-primary/10">
                                        <div className="flex items-center gap-3 mb-4">
                                            <div className="p-2 rounded-lg bg-primary/10 text-primary">
                                                <Gavel className="w-6 h-6" />
                                            </div>
                                            <h2 className="text-2xl font-bold font-heading m-0 text-primary">12. Grievance Redressal</h2>
                                        </div>
                                        <p className="text-muted-foreground leading-relaxed">
                                            Any grievance, complaint, or concern relating to the Website, services, content, or data handling shall be addressed to the designated Grievance Officer as mentioned in the Privacy Policy. Complaints shall be resolved in accordance with applicable law.
                                        </p>
                                    </section>

                                    <Separator />

                                    <section id="severability" className="scroll-mt-24">
                                        <div className="flex items-center gap-3 mb-4">
                                            <div className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                                                <Scale className="w-6 h-6" />
                                            </div>
                                            <h2 className="text-2xl font-bold font-heading m-0">13. Severability</h2>
                                        </div>
                                        <p className="text-muted-foreground leading-relaxed">
                                            If any provision of these Terms is held to be invalid or unenforceable by a competent court, such provision shall be severed, and the remaining provisions shall continue to remain in full force and effect.
                                        </p>
                                    </section>

                                    <Separator />

                                    <section id="amendments" className="scroll-mt-24">
                                        <h2 className="text-2xl font-bold font-heading mb-4">14. Amendments</h2>
                                        <p className="text-muted-foreground leading-relaxed">
                                            The Website reserves the right to amend or modify these Terms at any time without prior notice. Continued use of the Website after such modification shall constitute deemed acceptance of the revised Terms.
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