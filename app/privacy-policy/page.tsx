import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Shield, Lock, Eye, Save, Share2, FileCheck, Scale, Globe, AlertTriangle, UserCheck } from "lucide-react";

export default function PrivacyPolicyPage() {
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
                                Data Protection
                            </div>
                            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
                                Privacy Policy
                            </h1>
                            <p className="text-xl text-muted-foreground font-poppins max-w-2xl">
                                This Privacy Policy sets out how Regional Academy collects, uses, stores, and protects your personal data in accordance with Indian laws and global best practices.
                            </p>
                            <div className="flex items-center justify-center md:justify-start gap-4 text-sm text-muted-foreground">
                                <span className="flex items-center gap-1">
                                    <FileCheck className="w-4 h-4" /> Effective Date: {currentDate}
                                </span>
                            </div>
                        </div>
                        <div className="flex-1 flex justify-center md:justify-end relative">
                            <div className="absolute top-0 right-0 w-64 h-64 bg-green-500/20 rounded-full blur-3xl -z-10" />
                            <Image
                                src="/privacy-policy/Privacy policy-bro.svg"
                                alt="Privacy Policy Illustration"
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
                                        <a href="#applicability" className="hover:text-primary transition-colors">2. Applicability &amp; Legal Compliance</a>
                                        <a href="#information-collected" className="hover:text-primary transition-colors">3. Nature of Information Collected</a>
                                        <a href="#purpose" className="hover:text-primary transition-colors">4. Purpose Limitation &amp; Lawful Use</a>
                                        <a href="#consent" className="hover:text-primary transition-colors">5. Consent &amp; User Acknowledgement</a>
                                        <a href="#disclosure" className="hover:text-primary transition-colors">6. Disclosure &amp; Sharing of Information</a>
                                        <a href="#data-retention" className="hover:text-primary transition-colors">7. Data Retention &amp; Security Measures</a>
                                        <a href="#rights" className="hover:text-primary transition-colors">8. User Rights &amp; Requests</a>
                                        <a href="#grievance" className="hover:text-primary transition-colors">9. Grievance Redressal &amp; Dispute Resolution</a>
                                        <a href="#liability" className="hover:text-primary transition-colors">10. Limitation of Liability</a>
                                        <a href="#third-party" className="hover:text-primary transition-colors">11. Third-Party Link &amp; External Websites  </a>
                                        <a href="#amendments" className="hover:text-primary transition-colors">12. Amendments &amp; Updates</a>
                                    </nav>
                                </div>
                            </div>

                            {/* Main Text */}
                            <div className="flex-1 prose prose-slate dark:prose-invert max-w-none font-poppins">
                                <div className="space-y-12">

                                    <section id="introduction" className="scroll-mt-24">
                                        <h2 className="text-2xl font-bold font-heading mb-4">1. Introduction</h2>
                                        <p className="text-muted-foreground leading-relaxed">
                                            This Privacy Policy sets out the manner in which Regional Academy, operating through the website https://regionalacademy.co.in (hereinafter referred to as &quot;the Website&quot;, &quot;We&quot;, &quot;Us&quot; or &quot;Our&quot;), collects, receives, stores, processes, uses, discloses, and protects the personal data and information of users accessing or using the Website (hereinafter referred to as &quot;User&quot;, &quot;You&quot; or &quot;Your&quot;). This Privacy Policy forms an integral part of the Terms and Conditions governing the use of the Website.
                                        </p>
                                        <p className="text-muted-foreground leading-relaxed mt-4">
                                            By accessing, browsing, submitting information on, or otherwise using the Website, the User expressly acknowledges that they have read, understood, and agreed to be bound by the terms of this Privacy Policy, and expressly consents to the collection, use, processing, storage, and disclosure of information in accordance with this Policy and applicable laws in force in India.
                                        </p>
                                    </section>

                                    <Separator />

                                    <section id="applicability" className="scroll-mt-24">
                                        <div className="flex items-center gap-3 mb-4">
                                            <div className="p-2 rounded-lg bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400">
                                                <Scale className="w-6 h-6" />
                                            </div>
                                            <h2 className="text-2xl font-bold font-heading m-0">2. Applicability and Legal Compliance</h2>
                                        </div>
                                        <p className="text-muted-foreground leading-relaxed">
                                            This Privacy Policy is framed in accordance with and in compliance with the provisions of the Information Technology Act, 2000, the Information Technology (Reasonable Security Practices and Procedures and Sensitive Personal Data or Information) Rules, 2011, the Digital Personal Data Protection Act, 2023, and all other applicable laws, rules, regulations, notifications, and guidelines issued by competent authorities in India from time to time. This Policy shall be interpreted in a manner consistent with the aforesaid laws, and in the event of any conflict, statutory provisions shall prevail.
                                        </p>
                                    </section>

                                    <Separator />

                                    <section id="information-collected" className="scroll-mt-24">
                                        <div className="flex items-center gap-3 mb-4">
                                            <div className="p-2 rounded-lg bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400">
                                                <Eye className="w-6 h-6" />
                                            </div>
                                            <h2 className="text-2xl font-bold font-heading m-0">3. Nature of Information Collected</h2>
                                        </div>
                                        <p className="text-muted-foreground leading-relaxed mb-4">
                                            The Website may collect personal information voluntarily provided by the User, including but not limited to the User&apos;s name, contact number, email address, city, state, academic qualifications, course preferences, and such other information as may be necessary for responding to enquiries or providing educational guidance. The Website may also automatically collect certain technical and usage-related information, including IP address, browser type, device information, access time, and pages visited, through cookies or similar technologies, solely for the purpose of improving website functionality and user experience.
                                        </p>
                                        <p className="text-muted-foreground leading-relaxed">
                                            The Website does not knowingly or intentionally collect sensitive personal data or information such as financial information, passwords, biometric data, medical information, or any other information classified as sensitive under applicable law. Any information submitted by the User is provided voluntarily and at the User&apos;s sole discretion.
                                        </p>
                                    </section>

                                    <Separator />

                                    <section id="purpose" className="scroll-mt-24">
                                        <div className="flex items-center gap-3 mb-4">
                                            <div className="p-2 rounded-lg bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400">
                                                <FileCheck className="w-6 h-6" />
                                            </div>
                                            <h2 className="text-2xl font-bold font-heading m-0">4. Purpose Limitation and Lawful Use</h2>
                                        </div>
                                        <p className="text-muted-foreground leading-relaxed mb-4">
                                            The personal information collected by the Website shall be used strictly for lawful purposes, including but not limited to responding to user enquiries, providing educational information or guidance, communicating updates related to services, improving website content and functionality, maintaining internal records, and complying with legal or regulatory obligations. The information shall not be used for any unlawful, misleading, or fraudulent purpose, nor shall it be processed in a manner incompatible with the purpose for which it was collected.
                                        </p>
                                        <p className="text-muted-foreground leading-relaxed">
                                            The User expressly acknowledges that the Website functions as an informational and guidance platform only and does not guarantee admissions, placements, scholarships, academic results, or outcomes of any nature whatsoever.
                                        </p>
                                    </section>

                                    <Separator />

                                    <section id="consent" className="scroll-mt-24">
                                        <div className="flex items-center gap-3 mb-4">
                                            <div className="p-2 rounded-lg bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400">
                                                <UserCheck className="w-6 h-6" />
                                            </div>
                                            <h2 className="text-2xl font-bold font-heading m-0">5. Consent and User Acknowledgement</h2>
                                        </div>
                                        <p className="text-muted-foreground leading-relaxed">
                                            By submitting personal information on the Website, the User expressly consents to the collection, processing, storage, and use of such information in accordance with this Privacy Policy. The User acknowledges that such consent is freely given, informed, specific, and unambiguous. The User further acknowledges that withdrawal of consent may affect the ability of the Website to provide services or respond to queries, and that certain information may be retained where required under law.
                                        </p>
                                    </section>

                                    <Separator />

                                    <section id="disclosure" className="scroll-mt-24">
                                        <div className="flex items-center gap-3 mb-4">
                                            <div className="p-2 rounded-lg bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400">
                                                <Share2 className="w-6 h-6" />
                                            </div>
                                            <h2 className="text-2xl font-bold font-heading m-0">6. Disclosure and Sharing of Information</h2>
                                        </div>
                                        <p className="text-muted-foreground leading-relaxed">
                                            The Website does not sell, rent, lease, or commercially exploit the personal information of Users. Disclosure of information shall be strictly limited and shall occur only where such disclosure is required by law, court order, government authority, or regulatory mandate, or where such disclosure is necessary to protect the legal rights, property, or safety of the Website, its users, or the public at large. Information may also be shared with trusted service providers strictly on a need-to-know basis, subject to confidentiality obligations and compliance with applicable laws.
                                        </p>
                                    </section>

                                    <Separator />

                                    <section id="data-retention" className="scroll-mt-24">
                                        <div className="flex items-center gap-3 mb-4">
                                            <div className="p-2 rounded-lg bg-teal-100 dark:bg-teal-900/30 text-teal-600 dark:text-teal-400">
                                                <Save className="w-6 h-6" />
                                            </div>
                                            <h2 className="text-2xl font-bold font-heading m-0">7. Data Retention and Security Measures</h2>
                                        </div>
                                        <p className="text-muted-foreground leading-relaxed">
                                            Personal information shall be retained only for such duration as is reasonably necessary to fulfil the purpose for which it was collected or as required under applicable law. The Website adopts reasonable security practices and procedures to safeguard personal data against unauthorized access, alteration, disclosure, or destruction. However, the User expressly acknowledges that no method of transmission over the internet or electronic storage is completely secure, and therefore absolute security cannot be guaranteed.
                                        </p>
                                    </section>

                                    <Separator />

                                    <section id="rights" className="scroll-mt-24">
                                        <div className="flex items-center gap-3 mb-4">
                                            <div className="p-2 rounded-lg bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400">
                                                <Shield className="w-6 h-6" />
                                            </div>
                                            <h2 className="text-2xl font-bold font-heading m-0">8. User Rights and Requests</h2>
                                        </div>
                                        <p className="text-muted-foreground leading-relaxed">
                                            The User shall have the right to access, review, correct, or request deletion of their personal information, subject to applicable legal obligations. Any such request shall be made in writing to the designated Grievance Officer. The Website reserves the right to verify the identity of the User before acting upon such requests and to retain such information as may be required for legal compliance or dispute resolution.
                                        </p>
                                    </section>

                                    <Separator />

                                    <section id="grievance" className="scroll-mt-24 bg-primary/5 p-6 rounded-xl border border-primary/10">
                                        <div className="flex items-center gap-3 mb-4">
                                            <div className="p-2 rounded-lg bg-primary/10 text-primary">
                                                <Shield className="w-6 h-6" />
                                            </div>
                                            <h2 className="text-2xl font-bold font-heading m-0 text-primary">9. Grievance Redressal and Dispute Resolution</h2>
                                        </div>
                                        <p className="text-muted-foreground leading-relaxed mb-4">
                                            In compliance with applicable laws, the Website has appointed a Grievance Officer to address any complaints, grievances, or concerns relating to personal data, privacy violations, or misuse of information. Any grievance raised by a User shall be acknowledged within forty-eight hours of receipt and shall be resolved within fifteen working days from the date of receipt, subject to the nature of the grievance and legal requirements.
                                        </p>
                                        <div className="mt-4">
                                            <h4 className="font-semibold text-foreground">Grievance Officer Details</h4>
                                            <p className="text-sm text-muted-foreground mt-1">
                                                Email: <a href="mailto:privacy@regionalacademy.in" className="text-primary hover:underline">privacy@regionalacademy.in</a><br />
                                                Phone: +91 8144973237
                                            </p>
                                        </div>
                                    </section>

                                    <Separator />

                                    <section id="liability" className="scroll-mt-24">
                                        <div className="flex items-center gap-3 mb-4">
                                            <div className="p-2 rounded-lg bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400">
                                                <Lock className="w-6 h-6" />
                                            </div>
                                            <h2 className="text-2xl font-bold font-heading m-0">10. Limitation of Liability</h2>
                                        </div>
                                        <p className="text-muted-foreground leading-relaxed">
                                            To the maximum extent permitted by law, the Website, its owners, operators, affiliates, and employees shall not be liable for any direct, indirect, incidental, consequential, or special damages arising out of or in connection with the use of the Website, reliance on information provided therein, unauthorized access to data, or any third-party actions beyond the reasonable control of the Website.
                                        </p>
                                    </section>

                                    <Separator />

                                    <section id="third-party" className="scroll-mt-24">
                                        <div className="flex items-center gap-3 mb-4">
                                            <div className="p-2 rounded-lg bg-cyan-100 dark:bg-cyan-900/30 text-cyan-600 dark:text-cyan-400">
                                                <Globe className="w-6 h-6" />
                                            </div>
                                            <h2 className="text-2xl font-bold font-heading m-0">11. Third-Party Links and External Websites</h2>
                                        </div>
                                        <p className="text-muted-foreground leading-relaxed">
                                            The Website may contain links to third-party websites for informational purposes. The Website shall not be responsible for the privacy practices, content, or security of such external websites. Accessing third-party websites shall be entirely at the User&apos;s own risk.
                                        </p>
                                    </section>

                                    <Separator />

                                    <section id="amendments" className="scroll-mt-24">
                                        <div className="flex items-center gap-3 mb-4">
                                            <div className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                                                <AlertTriangle className="w-6 h-6" />
                                            </div>
                                            <h2 className="text-2xl font-bold font-heading m-0">12. Amendments and Updates</h2>
                                        </div>
                                        <p className="text-muted-foreground leading-relaxed">
                                            The Website reserves the right to amend, modify, or update this Privacy Policy at any time without prior notice. Continued use of the Website after such modification shall constitute deemed acceptance of the revised Privacy Policy.
                                        </p>
                                    </section>

                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}