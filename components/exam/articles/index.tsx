import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import * as LucideIcons from "lucide-react"
import Link from "next/link"

interface ExamData {
  title: string
  description: string
  heroBadge?: string
  examBadges?: { label: string; icon: string }[]
  applyUrl?: string
  latestUpdates?: { title: string; desc: string; status: string }[]
  keyInfo?: { label: string; value: string; icon: string }[]
  officialLinks?: { title: string; url: string; subtext: string; icon: string }[]
  examPatterns?: any[]
  eligibility?: any[]
  syllabus?: any
  prepTips?: { title: string; content: string }[]
  importantDates?: any[]
  resourceLinks?: { label: string; icon: string }[]
}

export function ExamArticles({ data }: { data: ExamData }) {
  const getIcon = (iconName: string) => {
    const Icon = (LucideIcons as any)[iconName] || LucideIcons.HelpCircle
    return <Icon className="w-4 h-4" />
  }

  const getLargeIcon = (iconName: string) => {
    const Icon = (LucideIcons as any)[iconName] || LucideIcons.HelpCircle
    return <Icon className="w-8 h-8" />
  }

  return (
    <div className="bg-gradient-to-b from-muted/30 to-background">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-primary/10 via-primary/5 to-background border-b border-border">
        <div className="container mx-auto max-w-7xl px-4 py-12 md:py-16">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div className="flex-1 space-y-6">
              <div className="space-y-3">
                {data.heroBadge && (
                  <Badge className="bg-primary/10 text-primary hover:bg-primary/20 border-primary/20">
                    {getIcon("Calendar")}
                    <span className="ml-1">{data.heroBadge}</span>
                  </Badge>
                )}
                <h1 className="text-4xl md:text-5xl font-heading font-bold text-foreground">
                  {data.title}
                </h1>
                <p className="text-xl text-muted-foreground max-w-2xl">
                  {data.description}
                </p>
              </div>

              {data.examBadges && (
                <div className="flex flex-wrap gap-3">
                  {data.examBadges.map((badge, idx) => (
                    <Badge key={idx} variant={idx === 0 ? "secondary" : "outline"} className="px-4 py-2">
                       <span className="flex items-center gap-2">
                        {getIcon(badge.icon)}
                        {badge.label}
                       </span>
                    </Badge>
                  ))}
                </div>
              )}

              <div className="flex flex-wrap gap-4 pt-4">
                {data.applyUrl && (
                  <Button asChild size="lg" className="gap-2">
                    <Link href={data.applyUrl} target="_blank" rel="noopener noreferrer">
                      {getIcon("ExternalLink")}
                      Apply Now
                    </Link>
                  </Button>
                )}
                <Button variant="outline" size="lg" className="gap-2">
                  {getIcon("Download")}
                  Download Brochure
                </Button>
              </div>
            </div>

            {/* Latest Updates Card */}
            {data.latestUpdates && (
              <Card className="lg:w-96 shadow-xl border-primary/20">
                <CardHeader className="bg-primary/5">
                  <CardTitle className="flex items-center gap-2 text-lg">
                    {getIcon("AlertCircle")}
                    Latest Updates
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-6 space-y-4">
                  {data.latestUpdates.map((update, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <LucideIcons.CheckCircle2 className={`w-5 h-5 ${update.status === 'success' ? 'text-green-600' : 'text-amber-500'} mt-0.5 flex-shrink-0`} />
                      <div>
                        <p className="font-medium text-sm">{update.title}</p>
                        <p className="text-xs text-muted-foreground">{update.desc}</p>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </section>

      <div className="container mx-auto max-w-7xl px-4 py-12 space-y-12">
        {/* Key Information Grid */}
        {data.keyInfo && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {data.keyInfo.map((item, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="pt-6 text-center space-y-2">
                  <div className="flex justify-center text-primary">
                    {getLargeIcon(item.icon)}
                  </div>
                  <p className="text-xs text-muted-foreground font-medium">{item.label}</p>
                  <p className="font-semibold text-sm leading-tight">{item.value}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Official Links */}
        {data.officialLinks && (
          <Card className="bg-gradient-to-r from-primary/5 to-primary/10 border-primary/30">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                {getIcon("ExternalLink")}
                Important Official Links
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-4">
                {data.officialLinks.map((link, idx) => (
                  <Button key={idx} asChild variant="outline" className="justify-start h-auto py-4 px-6 gap-3 hover:bg-background">
                    <Link href={link.url} target="_blank" rel="noopener noreferrer">
                      <div className="flex-1 text-left">
                        <p className="font-semibold">{link.title}</p>
                        <p className="text-xs text-muted-foreground">{link.subtext}</p>
                      </div>
                      {getIcon(link.icon)}
                    </Link>
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Exam Patterns */}
        {data.examPatterns && data.examPatterns.map((pattern, pIdx) => (
          <Card key={pIdx} id="pattern">
            <CardHeader className="bg-muted/50">
              <CardTitle className="flex items-center gap-2">
                {getIcon("BookOpen")}
                {pattern.title}
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="space-y-6">
                {pattern.stats && (
                  <div className={`grid md:grid-cols-${pattern.stats.length} gap-4 p-4 bg-primary/5 rounded-lg`}>
                    {pattern.stats.map((stat: any, sIdx: number) => (
                      <div key={sIdx} className={`text-center ${sIdx !== pattern.stats.length - 1 ? 'border-r border-border md:border-r' : ''}`}>
                        <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                        <p className="text-2xl font-bold text-primary">{stat.value}</p>
                        <p className="text-xs text-muted-foreground mt-1">{stat.subtext}</p>
                      </div>
                    ))}
                  </div>
                )}

                {pattern.table && (
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow className="bg-muted/50">
                          {pattern.table.headers.map((header: string, hIdx: number) => (
                            <TableHead key={hIdx} className="font-semibold">{header}</TableHead>
                          ))}
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {pattern.table.rows.map((row: string[], rIdx: number) => (
                          <TableRow key={rIdx} className="hover:bg-muted/50">
                            {row.map((cell, cIdx) => (
                              <TableCell key={cIdx} className={cIdx === 0 ? "font-medium" : (cIdx === row.length - 1 ? "font-semibold text-primary" : "")}>
                                {cell}
                              </TableCell>
                            ))}
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                )}

                {pattern.footerSections && (
                  <div className="grid md:grid-cols-2 gap-4 p-4 bg-muted/30 rounded-lg">
                    {pattern.footerSections.map((sec: any, fsIdx: number) => (
                      <div key={fsIdx}>
                        <p className="font-semibold mb-2 flex items-center gap-2">
                          {getIcon(sec.icon)}
                          {sec.title}
                        </p>
                        <ul className="space-y-1 text-sm text-muted-foreground">
                          {sec.items.map((item: string, iIdx: number) => (
                            <li key={iIdx}>• {item}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        ))}

        {/* Eligibility Criteria */}
        {data.eligibility && (
          <Card id="eligibility">
            <CardHeader className="bg-muted/50">
              <CardTitle>Eligibility Criteria</CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="grid md:grid-cols-2 gap-6">
                {data.eligibility.map((group, gIdx) => ( group.items && (
                  <div key={gIdx} className="space-y-4">
                    <h4 className="font-semibold flex items-center gap-2">
                      {getIcon(group.icon)}
                      {group.title}
                    </h4>
                    <ul className="space-y-3 text-sm text-muted-foreground">
                      {group.items.map((item: string, iIdx: number) => (
                        <li key={iIdx} className="flex items-start gap-2">
                          <LucideIcons.CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Syllabus */}
        {data.syllabus && (
          <Card id="syllabus">
            <CardHeader className="bg-muted/50">
              <CardTitle className="flex items-center gap-2">
                {getIcon("BookOpen")}
                Syllabus
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <p className="text-sm text-muted-foreground mb-6">
                {data.syllabus.description}
              </p>
              <div className="grid md:grid-cols-3 gap-4">
                {data.syllabus.topics.map((item: any, idx: number) => (
                  <Card key={idx} className="bg-gradient-to-br from-primary/5 to-primary/10 hover:shadow-lg transition-shadow">
                    <CardContent className="pt-6 space-y-3">
                      <h4 className="font-bold text-lg text-primary">{item.subject}</h4>
                      <p className="text-sm text-muted-foreground leading-relaxed">{item.content}</p>
                      <Button variant="outline" size="sm" className="w-full gap-2">
                        {getIcon("Download")}
                        Download Syllabus
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Preparation Tips */}
        {data.prepTips && (
          <Card id="prepTips">
            <CardHeader className="bg-muted/50">
              <CardTitle>How to Prepare</CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <Accordion type="single" collapsible className="w-full">
                {data.prepTips.map((item, index) => (
                  <AccordionItem key={index} value={`item-${index}`}>
                    <AccordionTrigger className="hover:text-primary text-left">
                      <span className="flex items-center gap-2">
                        {getIcon("CheckCircle2")}
                        {item.title}
                      </span>
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground pl-6">
                      {item.content}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>
        )}

        {/* Important Dates */}
        {data.importantDates && (
          <Card id="dates">
            <CardHeader className="bg-muted/50">
              <CardTitle className="flex items-center gap-2">
                {getIcon("Calendar")}
                Important Dates
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  {data.importantDates.map((session, idx) => (
                    <div key={idx} className={`p-4 rounded-lg border ${session.highlight ? 'bg-primary/5 border-primary/20' : 'bg-muted/30 border-border opacity-75'}`}>
                      <p className={`text-sm font-semibold mb-2 ${session.highlight ? 'text-primary' : ''}`}>{session.session}</p>
                      <div className="space-y-2 text-sm">
                        {session.dates.map((date: any, dIdx: number) => (
                          <div key={dIdx} className="flex justify-between">
                            <span className="text-muted-foreground">{date.label}</span>
                            <span className="font-medium">{date.value}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Resources */}
        {data.resourceLinks && (
          <Card>
            <CardHeader className="bg-muted/50">
              <CardTitle className="flex items-center gap-2">
                {getIcon("Download")}
                Download Resources
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                {data.resourceLinks.map((item, idx) => (
                  <Button key={idx} variant="outline" className="h-auto py-4 flex-col gap-2 hover:bg-primary/5 hover:border-primary">
                    <div className="text-primary">
                       {getLargeIcon(item.icon)}
                    </div>
                    <span className="text-sm font-medium">{item.label}</span>
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* CTA Section */}
        <Card className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground border-0 shadow-2xl">
          <CardContent className="p-10 text-center space-y-6">
            <div className="space-y-3">
              <h3 className="text-3xl font-heading font-bold">
                Need Expert Guidance?
              </h3>
              <p className="text-lg opacity-95 max-w-2xl mx-auto">
                Get personalized counseling from our expert mentors and create a winning preparation strategy
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-4">
              <Button size="lg" variant="secondary" className="gap-2 shadow-lg hover:shadow-xl">
                {getIcon("Users")}
                Book Free Counseling
              </Button>
              <Button size="lg" variant="outline" className="gap-2 bg-white/10 hover:bg-white/20 border-white/30 text-white">
                {getIcon("Download")}
                Download Study Plan
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
