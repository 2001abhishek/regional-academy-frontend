"use client"

import { useState } from "react"
import Link from "next/link"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Search, Filter, ArrowRight } from "lucide-react"



const EXAMS = [
  // National Exams
  { name: "JEE Main", slug: "jee-main", description: "National-level engineering entrance exam for NITs, IIITs, and top engineering colleges across India.", examDate: "12 Feb 2026", deadline: "15 Jan 2026", mode: "Online", state: "All India", grade: "12th Pass" },
  { name: "NEET", slug: "neet", description: "Medical entrance exam for MBBS, BDS, and AYUSH courses across India.", examDate: "05 May 2026", deadline: "10 Apr 2026", mode: "Offline", state: "All India", grade: "12th Pass" },
  { name: "CAT", slug: "cat", description: "Common Admission Test for IIMs and top MBA colleges in India.", examDate: "24 Nov 2026", deadline: "20 Sep 2026", mode: "Online", state: "All India", grade: "Undergraduate" },
  { name: "JEE Advanced", slug: "jee-advanced", description: "Gateway to India's Premier IITs - The most prestigious engineering entrance examination.", examDate: "17 May 2026", deadline: "To be announced", mode: "Online", state: "All India", grade: "12th Pass" },
  { name: "GATE", slug: "gate", description: "Graduate Aptitude Test in Engineering for M.Tech admissions and PSU recruitment.", examDate: "02 Feb 2026", deadline: "10 Jan 2026", mode: "Online", state: "All India", grade: "Undergraduate" },
  { name: "CUET UG", slug: "cuet", description: "Common University Entrance Test for UG programs in Central Universities and participating state institutions.", examDate: "May 2026", deadline: "Apr 2026", mode: "Online", state: "All India", grade: "12th Pass" },
  { name: "CLAT", slug: "clat", description: "Common Law Admission Test for admission to National Law Universities across India.", examDate: "Dec 2026", deadline: "Sep 2026", mode: "Online", state: "All India", grade: "12th Pass" },
  // State Level
  { name: "MHT CET", slug: "mht-cet", description: "Maharashtra Common Entrance Test for Engineering, Pharmacy, and Agriculture programmes.", examDate: "May 2026", deadline: "Mar 2026", mode: "Online", state: "Maharashtra", grade: "12th Pass" },
  { name: "MAH MBA CET", slug: "mah-mba-cet", description: "Maharashtra state-level entrance exam for MBA/MMS admissions in government and private colleges.", examDate: "Mar 2026", deadline: "Feb 2026", mode: "Online", state: "Maharashtra", grade: "Undergraduate" },
  { name: "WBJEE", slug: "wbjee", description: "West Bengal Joint Entrance Exam for Engineering, Technology, Pharmacy, and Architecture.", examDate: "Apr 2026", deadline: "Jan 2026", mode: "Offline", state: "West Bengal", grade: "12th Pass" },
  { name: "KCET", slug: "kcet", description: "Karnataka Common Entrance Test for Engineering, Farm Science, and Pharmacy courses.", examDate: "Apr 2026", deadline: "Feb 2026", mode: "Offline", state: "Karnataka", grade: "12th Pass" },
  { name: "COMEDK UGET", slug: "comedk-uget", description: "Consortium entrance test for private Engineering colleges in Karnataka.", examDate: "May 2026", deadline: "Apr 2026", mode: "Online", state: "Karnataka", grade: "12th Pass" },
  { name: "TS EAMCET", slug: "ts-eamcet", description: "Telangana State Engineering, Agriculture & Medical Common Entrance Test.", examDate: "May 2026", deadline: "Mar 2026", mode: "Online", state: "Telangana", grade: "12th Pass" },
  { name: "AP EAMCET", slug: "ap-eamcet", description: "Andhra Pradesh Engineering, Agriculture and Pharmacy Common Entrance Test.", examDate: "May 2026", deadline: "Mar 2026", mode: "Online", state: "Andhra Pradesh", grade: "12th Pass" },
  { name: "OJEE", slug: "ojee", description: "Odisha Joint Entrance Examination for B.Pharm, MBA, MCA, M.Tech, and Lateral Entry programmes.", examDate: "May 2026", deadline: "Mar 2026", mode: "Online", state: "Odisha", grade: "Undergraduate" },
  { name: "KEAM", slug: "keam", description: "Kerala Engineering Architecture Medical Entrance Examination for professional degree courses.", examDate: "May 2026", deadline: "Apr 2026", mode: "Offline", state: "Kerala", grade: "12th Pass" },
  { name: "TANCET", slug: "tancet", description: "Tamil Nadu Common Entrance Test for MBA, MCA, and M.E/M.Tech degree programme admissions.", examDate: "Mar 2026", deadline: "Feb 2026", mode: "Offline", state: "Tamil Nadu", grade: "Undergraduate" },
  { name: "Odisha CPET", slug: "odisha-cpet", description: "Common PG Entrance Test for admission into postgraduate courses in Odisha state universities.", examDate: "Jun 2026", deadline: "May 2026", mode: "Computer-Based Test", state: "Odisha", grade: "Postgraduate" },
  { name: "Odisha B.Ed Entrance Exam", slug: "odisha-bed-entrance", description: "State-level entrance exam for admission into B.Ed courses in Odisha.", examDate: "Jun 2026", deadline: "May 2026", mode: "Offline", state: "Odisha", grade: "Postgraduate" },
  { name: "BCECE", slug: "bcece", description: "Bihar Combined Entrance Competitive Examination conducted by Bihar Government for admission into Engineering, Medical and Agriculture courses.", examDate: "Jun 2026", deadline: "May 2026", mode: "Offline", state: "Bihar", grade: "Undergraduate" },
  { name: "GUJCET", slug: "gujcet", description: "Gujarat Common Entrance Test conducted for admission into UG Engineering and Pharmacy courses in Gujarat.", examDate: "Apr 2026", deadline: "Jan 2026", mode: "Offline", state: "Gujarat", grade: "Undergraduate" },
  { name: "REAP", slug: "reap", description: "Rajasthan Engineering Admission Process for admission into UG Engineering (B.Tech) courses in Rajasthan.", examDate: "Jul 2026", deadline: "Jun 2026", mode: "Online Counselling", state: "Rajasthan", grade: "Undergraduate" },
  { name: "RMAT", slug: "rmat", description: "Rajasthan Management Aptitude Test conducted for admission into MBA programmes in Rajasthan (conducted in selected years).", examDate: "Varies", deadline: "Varies", mode: "Offline", state: "Rajasthan", grade: "Postgraduate" },
  { name: "MP PPT", slug: "mp-ppt", description: "Madhya Pradesh Pre Polytechnic Test conducted for admission into diploma polytechnic engineering courses in Madhya Pradesh.", examDate: "Jun 2026", deadline: "May 2026", mode: "Offline", state: "Madhya Pradesh", grade: "Undergraduate" },
  { name: "CUET-UG", slug: "cuet", description: "Common University Entrance Test (UG) used by many Uttar Pradesh state universities for admission into undergraduate programmes.", examDate: "May 2026", deadline: "Mar 2026", mode: "Computer-Based Test", state: "Uttar Pradesh", grade: "Undergraduate" },
  { name: "JCECE", slug: "jcece", description: "Jharkhand Combined Entrance Competitive Examination conducted for admission into UG Engineering and Agriculture courses in Jharkhand.", examDate: "May 2026", deadline: "Apr 2026", mode: "Offline", state: "Jharkhand", grade: "Undergraduate" },
  { name: "CG PET", slug: "cg-pet", description: "Chhattisgarh Pre Engineering Test conducted for admission into UG Engineering (B.Tech) courses in Chhattisgarh.", examDate: "May 2026", deadline: "Apr 2026", mode: "Offline", state: "Chhattisgarh", grade: "Undergraduate" },
  { name: "CG PPHT", slug: "cg-ppht", description: "Chhattisgarh Pre Pharmacy Test conducted for admission into B.Pharm and D.Pharm courses in Chhattisgarh.", examDate: "May 2026", deadline: "Apr 2026", mode: "Offline", state: "Chhattisgarh", grade: "Undergraduate" },
  {
  name: "OUAT", slug: "ouat", description: "Odisha University of Agriculture and Technology Entrance Exam conducted for admission into UG courses in agriculture, horticulture, forestry, agricultural engineering, and related fields in Odisha.", examDate: "June 2026",deadline: "Apr 2026",mode: "Online",state: "Odisha",grade: "Undergraduate"
}
]
const GRADE_COLORS: Record<string, string> = {
  "12th Pass": "bg-violet-50 text-violet-700 border-violet-100",
  "Undergraduate": "bg-sky-50 text-sky-700 border-sky-100",
  "Postgraduate": "bg-emerald-50 text-emerald-700 border-emerald-100",
}

export default function ExamCalendar() {
  const [search, setSearch] = useState("")
  const [selectedState, setSelectedState] = useState("All")
  const [selectedGrade, setSelectedGrade] = useState("All")

  const states = ["All", ...Array.from(new Set(EXAMS.map(e => e.state))).sort()]
  const grades = ["All", ...Array.from(new Set(EXAMS.map(e => e.grade))).sort()]

  const filtered = EXAMS.filter((exam) => {
    const q = search.toLowerCase()
    const matchSearch = !q || exam.name.toLowerCase().includes(q) || exam.description.toLowerCase().includes(q) || exam.state.toLowerCase().includes(q)
    const matchState = selectedState === "All" || exam.state === selectedState
    const matchGrade = selectedGrade === "All" || exam.grade === selectedGrade
    return matchSearch && matchState && matchGrade
  })

  return (
    <section className="bg-[var(--section-bg)] py-16 md:py-24">
      <div className="container mx-auto max-w-7xl px-4">

        {/* ── Heading ── */}
        <div className="mb-10 text-center max-w-3xl mx-auto">
          <Badge variant="outline" className="mb-4 py-1.5 px-4 text-sm border-primary/20 bg-primary/5 text-primary">
            Exam Schedule
          </Badge>
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-3">
            Entrance Exam Calendar 2026
          </h2>
          <p className="text-muted-foreground text-base md:text-lg leading-relaxed">
            Find key dates for national &amp; state-level entrance exams. Search or filter to discover the right exam for you.
          </p>
        </div>

        {/* ── Search + Filters ── */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6 max-w-3xl mx-auto">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
            <Input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search exams by name, state…"
              className="pl-9 bg-card border-border/60"
            />
          </div>

          {/* State Filter */}
          <div className="flex items-center gap-2 shrink-0">
            <Filter className="w-4 h-4 text-muted-foreground hidden sm:block" />
            <Select value={selectedState} onValueChange={setSelectedState}>
              <SelectTrigger className="w-[165px] bg-card border-border/60">
                <SelectValue placeholder="All States" />
              </SelectTrigger>
              <SelectContent>
                {states.map(s => (
                  <SelectItem key={s} value={s}>{s === "All" ? "All States" : s}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Grade Filter */}
          <div className="shrink-0">
            <Select value={selectedGrade} onValueChange={setSelectedGrade}>
              <SelectTrigger className="w-[165px] bg-card border-border/60">
                <SelectValue placeholder="All Grades" />
              </SelectTrigger>
              <SelectContent>
                {grades.map(g => (
                  <SelectItem key={g} value={g}>{g === "All" ? "All Grades" : g}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* result count */}
        <p className="text-xs text-muted-foreground mb-4 max-w-3xl mx-auto">
          Showing <span className="font-semibold text-foreground">{filtered.length}</span> of {EXAMS.length} exams
        </p>

        {/* ── Table Card ── */}
        <div className="rounded-2xl border border-border/60 bg-card shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/60 hover:bg-muted/60 border-b border-border/60">
                  <TableHead className="w-[190px] py-3.5 font-semibold text-foreground text-sm">Exam</TableHead>
                  <TableHead className="min-w-[240px] py-3.5 font-semibold text-foreground text-sm">Description</TableHead>
                  <TableHead className="w-[130px] py-3.5 text-center font-semibold text-foreground text-sm">State</TableHead>
                  <TableHead className="w-[120px] py-3.5 text-center font-semibold text-foreground text-sm">Grade</TableHead>
                  <TableHead className="w-[130px] py-3.5 text-center font-semibold text-foreground text-sm">Exam Date</TableHead>
                  <TableHead className="w-[100px] py-3.5 text-center font-semibold text-foreground text-sm">Mode</TableHead>
                  <TableHead className="w-[110px] py-3.5 text-center font-semibold text-foreground text-sm">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.length > 0 ? (
                  filtered.map((exam, i) => (
                    <TableRow
                      key={exam.name}
                      className={`border-b border-border/40 transition-colors duration-150 hover:bg-primary/5 ${i % 2 === 0 ? "bg-card" : "bg-muted/20"}`}
                    >
                      {/* Exam Name */}
                      <TableCell className="py-4 align-top">
                        <div className="flex items-start gap-2.5">
                          <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary text-xs font-bold uppercase">
                            {exam.name.slice(0, 2)}
                          </span>
                          <span className="font-semibold text-foreground text-sm leading-snug pt-1">{exam.name}</span>
                        </div>
                      </TableCell>

                      {/* Description */}
                      <TableCell className="py-4 align-top pr-4">
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {exam.description.split(" ").slice(0, 5).join(" ")}...
                        </p>
                      </TableCell>

                      {/* State */}
                      <TableCell className="py-4 align-top text-center">
                        <span className="text-xs text-muted-foreground">{exam.state}</span>
                      </TableCell>

                      {/* Grade */}
                      <TableCell className="py-4 align-top text-center">
                        <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${GRADE_COLORS[exam.grade] ?? "bg-muted text-muted-foreground"}`}>
                          {exam.grade}
                        </span>
                      </TableCell>

                      {/* Exam Date */}
                      <TableCell className="py-4 align-top text-center">
                        <span className="text-sm font-medium text-foreground">{exam.examDate}</span>
                      </TableCell>

                      {/* Mode */}
                      <TableCell className="py-4 align-top text-center">
                        <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${exam.mode === "Online" ? "bg-blue-50 text-blue-700 border-blue-100" : "bg-orange-50 text-orange-700 border-orange-100"}`}>
                          {exam.mode}
                        </span>
                      </TableCell>

                      {/* Action */}
                      <TableCell className="py-4 align-top text-center">
                        <Link href={`/exams/${exam.slug}`}>
                          <Button size="sm" variant="ghost" className="h-8 gap-1 text-primary hover:text-primary hover:bg-primary/5 text-xs font-medium">
                            Details <ArrowRight className="w-3 h-3" />
                          </Button>
                        </Link>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={7} className="h-28 text-center text-muted-foreground text-sm">
                      No exams found matching your search or filters.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </div>

        {/* Footer note */}
        <p className="mt-5 text-center text-xs text-muted-foreground">
          * Exam dates are tentative and subject to change by the conducting authorities.
        </p>
      </div>
    </section>
  )
}
