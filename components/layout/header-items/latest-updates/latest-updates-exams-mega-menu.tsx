import Link from "next/link"
import Image from "next/image"
import { Calendar, ArrowRight } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export const latestUpdates = [
    {
        title: "JEE Main 2026 Session 1: Exam Underway",
        category: "Exam Alerts",
        date: "Jan 25, 2026",
        description: "NTA has commenced JEE Main 2026 Session 1 exams. Facial biometric auth enabled.",
        image: "/news/jee-main.png",
        link: "/news/jee-main-2026",
    },
    {
        title: "NEET UG 2026 Tentatively Scheduled for May 3",
        category: "Medical Entrance",
        date: "Jan 24, 2026",
        description: "NEET UG 2026 is expected to be held on May 3rd. Official notification soon.",
        image: "/news/neet-ug.png",
        link: "/news/neet-ug-2026",
    },
    {
        title: "CAT 2024 Results: Engineers Dominate",
        category: "MBA News",
        date: "Dec 19, 2024",
        description: "IIM Calcutta has declared CAT 2024 results. Top scorers are from engineering.",
        image: "/news/cat-exam.png",
        link: "/news/cat-2024-result",
    },
]

export function LatestUpdatesMegaMenu() {
    return (
        <div className="w-[800px] p-6 bg-popover rounded-xl shadow-lg border border-border">
            <div className="flex items-center justify-between mb-4">
                <h3 className="font-heading font-bold text-lg text-foreground">Top News & Updates</h3>
                <Link href="/news" className="text-sm font-medium text-primary hover:underline flex items-center gap-1">
                    View all
                    <ArrowRight className="w-3 h-3" />
                </Link>
            </div>
            <div className="grid grid-cols-3 gap-4">
                {latestUpdates.map((item, index) => (
                    <Link key={index} href={item.link} className="block group">
                        <Card className="h-full border-border/50 hover:shadow-md transition-all duration-300">
                            <div className="relative h-32 w-full overflow-hidden rounded-t-lg">
                                <Image
                                    src={item.image}
                                    alt={item.title}
                                    fill
                                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                            </div>
                            <CardContent className="p-3">
                                <div className="flex items-center gap-2 mb-2">
                                    <Badge variant="secondary" className="text-[10px] px-1.5 h-5">{item.category}</Badge>
                                    <div className="flex items-center gap-1 text-[10px] text-muted-foreground">
                                        <Calendar className="w-3 h-3" />
                                        <span>{item.date}</span>
                                    </div>
                                </div>
                                <h4 className="font-bold text-sm leading-tight text-foreground group-hover:text-primary transition-colors line-clamp-2 mb-1">
                                    {item.title}
                                </h4>
                                <p className="text-xs text-muted-foreground line-clamp-2">
                                    {item.description}
                                </p>
                            </CardContent>
                        </Card>
                    </Link>
                ))}
            </div>
        </div>
    )
}
