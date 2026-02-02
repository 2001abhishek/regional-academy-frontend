import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Briefcase, AlertTriangle, Globe, FileText, Ban } from "lucide-react";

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
                                Please read this disclaimer carefully before using our website. It outlines the limitations of liability and the nature of the information provided.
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
                            {/* Sidebar / Navigation (Optional - using sticky for regular view) */}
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
                                        <a href="#general" className="hover:text-primary transition-colors">1. General Information</a>
                                        <a href="#accuracy" className="hover:text-primary transition-colors">2. Accuracy & Completeness</a>
                                        <a href="#relationship" className="hover:text-primary transition-colors">3. No Professional Relationship</a>
                                        <a href="#liability" className="hover:text-primary transition-colors">4. Limitation of Liability</a>
                                        <a href="#links" className="hover:text-primary transition-colors">5. External Links</a>
                                        <a href="#copyright" className="hover:text-primary transition-colors">6. Copyright & IP</a>
                                    </nav>
                                </div>
                            </div>

                            {/* Main Text */}
                            <div className="flex-1 prose prose-slate dark:prose-invert max-w-none font-poppins">
                                <div className="space-y-12">

                                    <section id="general" className="scroll-mt-24">
                                        <div className="flex items-center gap-3 mb-4">
                                            <div className="p-2 rounded-lg bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400">
                                                <Globe className="w-6 h-6" />
                                            </div>
                                            <h2 className="text-2xl font-bold font-heading m-0">1. General Information Only</h2>
                                        </div>
                                        <p className="text-muted-foreground leading-relaxed">
                                            The information provided on <strong>Regional Academy</strong> (the "Website") is for general educational guidance and informational purposes only. While we endeavor to keep the information up to date and correct, it does not constitute professional advice, career counseling, legal, financial, or any other professional service.
                                        </p>
                                    </section>

                                    <Separator />

                                    <section id="accuracy" className="scroll-mt-24">
                                        <div className="flex items-center gap-3 mb-4">
                                            <div className="p-2 rounded-lg bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400">
                                                <AlertTriangle className="w-6 h-6" />
                                            </div>
                                            <h2 className="text-2xl font-bold font-heading m-0">2. Accuracy and Completeness</h2>
                                        </div>
                                        <p className="text-muted-foreground leading-relaxed">
                                            We make no representations or warranties of any kind, express or implied, about the completeness, accuracy, reliability, suitability, or availability with respect to the Website or the information, products, services, or related graphics contained on the Website for any purpose. Any reliance you place on such information is therefore strictly at your own risk. You are responsible for verifying any content or information before relying on it.
                                        </p>
                                    </section>

                                    <Separator />

                                    <section id="relationship" className="scroll-mt-24">
                                        <div className="flex items-center gap-3 mb-4">
                                            <div className="p-2 rounded-lg bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400">
                                                <Briefcase className="w-6 h-6" />
                                            </div>
                                            <h2 className="text-2xl font-bold font-heading m-0">3. No Professional-Client Relationship</h2>
                                        </div>
                                        <p className="text-muted-foreground leading-relaxed">
                                            Accessing or using this Website does not create a professional-client relationship between you and Regional Academy. The content is not a substitute for advice from a qualified professional. Users should refrain from acting on any information found on this Website without first consulting a qualified professional in the relevant field.
                                        </p>
                                    </section>

                                    <Separator />

                                    <section id="liability" className="scroll-mt-24">
                                        <div className="flex items-center gap-3 mb-4">
                                            <div className="p-2 rounded-lg bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400">
                                                <Ban className="w-6 h-6" />
                                            </div>
                                            <h2 className="text-2xl font-bold font-heading m-0">4. Limitation of Liability</h2>
                                        </div>
                                        <p className="text-muted-foreground leading-relaxed">
                                            In no event will Regional Academy be liable for any loss or damage, including without limitation, indirect or consequential loss or damage, or any loss or damage whatsoever arising from loss of data or profits arising out of, or in connection with, the use of this Website. This includes, but is not limited to, decisions made based on information or guidance provided on the Website, such as career choices.
                                        </p>
                                    </section>

                                    <Separator />

                                    <section id="copyright" className="scroll-mt-24">
                                        <h2 className="text-2xl font-bold font-heading mb-4">Copyright & Intellectual Property</h2>
                                        <p className="text-muted-foreground leading-relaxed">
                                            All content, images, branding, designs, logos, and other intellectual property appearing on this Website are the property of Regional Academy, unless otherwise stated. You may access and retrieve content that contains our copyright notice for non-commercial, personal, or educational purposes only.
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
