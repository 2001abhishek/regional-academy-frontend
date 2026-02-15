import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Shield, Lock, Eye, Save, Share2, FileCheck } from "lucide-react";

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
                                We value your trust and are committed to protecting your personal data in accordance with Indian laws and global best practices.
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
                                        <a href="#information-collection" className="hover:text-primary transition-colors">2. Information We Collect</a>
                                        <a href="#prepose" className="hover:text-primary transition-colors">3. Purpose of Use</a>
                                        <a href="#data-retention" className="hover:text-primary transition-colors">4. Data Retention</a>
                                        <a href="#disclosure" className="hover:text-primary transition-colors">5. Disclosure & Sharing</a>
                                        <a href="#security" className="hover:text-primary transition-colors">6. Data Security</a>
                                        <a href="#rights" className="hover:text-primary transition-colors text-primary font-medium">7. Your Rights</a>
                                    </nav>
                                </div>
                            </div>

                            {/* Main Text */}
                            <div className="flex-1 prose prose-slate dark:prose-invert max-w-none font-poppins">
                                <div className="space-y-12">

                                    <section id="introduction" className="scroll-mt-24">
                                        <h2 className="text-2xl font-bold font-heading mb-4">1. Introduction</h2>
                                        <p className="text-muted-foreground leading-relaxed">
                                            <strong>Regional Academy</strong> ("we," "us," or "our") is committed to protecting the privacy of its users ("you" or "your") who visit our website, use our services, or interact with us. This Privacy Policy outlines how we collect, use, store, disclose, and protect your personal data in accordance with Indian laws, primarily the Information Technology Act, 2000, and the Digital Personal Data Protection Act, 2023 ("DPDP Act").
                                        </p>
                                    </section>

                                    <Separator />

                                    <section id="information-collection" className="scroll-mt-24">
                                        <div className="flex items-center gap-3 mb-4">
                                            <div className="p-2 rounded-lg bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400">
                                                <Eye className="w-6 h-6" />
                                            </div>
                                            <h2 className="text-2xl font-bold font-heading m-0">2. Information We Collect</h2>
                                        </div>
                                        <p className="text-muted-foreground leading-relaxed mb-4">
                                            We collect various types of information to provide and improve our educational consultancy services:
                                        </p>
                                        <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                                            <li><strong>Contact Information:</strong> Name, email address, postal address, phone number.</li>
                                            <li><strong>Educational Information:</strong> Academic records, qualifications, chosen courses, preferred institutions.</li>
                                            <li><strong>Demographic Information:</strong> Date of birth, gender, nationality.</li>
                                            <li><strong>Usage Data:</strong> IP addresses, browser type, pages visited, referring URLs.</li>
                                        </ul>
                                    </section>

                                    <Separator />

                                    <section id="prepose" className="scroll-mt-24">
                                        <h2 className="text-2xl font-bold font-heading mb-4">3. Purpose of Collecting and Using Your Information</h2>
                                        <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                                            <li>To provide and personalize our educational consultancy services, including application assistance and career counseling.</li>
                                            <li>To communicate with you regarding your inquiries, applications, and updates about our services.</li>
                                            <li>To improve our website, services, and user experience.</li>
                                            <li>To comply with legal obligations and regulations under applicable Indian laws.</li>
                                        </ul>
                                    </section>

                                    <Separator />

                                    <section id="data-retention" className="scroll-mt-24">
                                        <div className="flex items-center gap-3 mb-4">
                                            <div className="p-2 rounded-lg bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400">
                                                <Save className="w-6 h-6" />
                                            </div>
                                            <h2 className="text-2xl font-bold font-heading m-0">4. Data Retention</h2>
                                        </div>
                                        <p className="text-muted-foreground leading-relaxed">
                                            We retain your personal data only for as long as necessary to fulfill the purposes for which it was collected, to comply with legal obligations, resolve disputes, and enforce our agreements. Once the purpose for which the data was collected ends, you have the right to request its deletion.
                                        </p>
                                    </section>

                                    <Separator />

                                    <section id="disclosure" className="scroll-mt-24">
                                        <div className="flex items-center gap-3 mb-4">
                                            <div className="p-2 rounded-lg bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400">
                                                <Share2 className="w-6 h-6" />
                                            </div>
                                            <h2 className="text-2xl font-bold font-heading m-0">5. Disclosure and Sharing</h2>
                                        </div>
                                        <p className="text-muted-foreground leading-relaxed">
                                            We may share your information with Educational Institutions (universities/colleges) to process your applications. We ensure that any third parties with whom we share your data are compliant with data protection standards. <strong>We will not sell, trade, or rent your personal information to third parties for their marketing purposes without your explicit consent.</strong>
                                        </p>
                                    </section>

                                    <Separator />

                                    <section id="security" className="scroll-mt-24">
                                        <div className="flex items-center gap-3 mb-4">
                                            <div className="p-2 rounded-lg bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400">
                                                <Lock className="w-6 h-6" />
                                            </div>
                                            <h2 className="text-2xl font-bold font-heading m-0">6. Data Security</h2>
                                        </div>
                                        <p className="text-muted-foreground leading-relaxed">
                                            We implement robust security measures, including physical, technical, and administrative safeguards, to protect your personal data from unauthorized access, disclosure, alteration, and destruction.
                                        </p>
                                    </section>

                                    <Separator />

                                    <section id="rights" className="scroll-mt-24 bg-primary/5 p-6 rounded-xl border border-primary/10">
                                        <div className="flex items-center gap-3 mb-4">
                                            <div className="p-2 rounded-lg bg-primary/10 text-primary">
                                                <Shield className="w-6 h-6" />
                                            </div>
                                            <h2 className="text-2xl font-bold font-heading m-0 text-primary">7. Your Rights</h2>
                                        </div>
                                        <p className="text-muted-foreground leading-relaxed mb-4">
                                            As a data principal, you have the right to access, correct, erasure, and withdraw consent regarding your personal data. To exercise any of these rights, please contact our Grievance Officer.
                                        </p>
                                        <div className="mt-4">
                                            <h4 className="font-semibold text-foreground">Contact Us / Grievance Redressal</h4>
                                            <p className="text-sm text-muted-foreground mt-1">
                                                Email: <a href="mailto:privacy@regionalacademy.in" className="text-primary hover:underline">privacy@regionalacademy.in</a><br />
                                                Phone: +91 8018979222
                                            </p>
                                        </div>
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