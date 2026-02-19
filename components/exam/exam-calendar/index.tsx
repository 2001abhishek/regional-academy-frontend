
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

export default function ExamCalendar() {
  const [selectedState, setSelectedState] = useState("All")
  const [selectedGrade, setSelectedGrade] = useState("All")

  const exams = [
    // National Exams
    {
      name: "JEE Main",
      slug: "jee-main",
      description: "National-level engineering entrance exam for NITs, IIITs, and top colleges.",
      examDate: "12 Feb 2026",
      deadline: "15 Jan 2026",
      mode: "Online",
      state: "All India",
      grade: "12th Pass",
    },
    {
      name: "NEET",
      slug: "neet",
      description: "Medical entrance exam for MBBS, BDS, and AYUSH courses across India.",
      examDate: "05 May 2026",
      deadline: "10 Apr 2026",
      mode: "Offline",
      state: "All India",
      grade: "12th Pass",
    },
    {
      name: "CAT",
      slug: "cat",
      description: "Common Admission Test for IIMs and top MBA colleges.",
      examDate: "24 Nov 2026",
      deadline: "20 Sep 2026",
      mode: "Online",
      state: "All India",
      grade: "Undergraduate",
    },
    {
      name: "GATE",
      slug: "gate",
      description: "Graduate Aptitude Test in Engineering for M.Tech and PSU recruitment.",
      examDate: "02 Feb 2026",
      deadline: "10 Jan 2026",
      mode: "Online",
      state: "All India",
      grade: "Undergraduate",
    },
    {
      name: "CUET UG",
      slug: "cuet-ug",
      description: "Common University Entrance Test for UG programs in Central Universities.",
      examDate: "May 2026",
      deadline: "Apr 2026",
      mode: "Online",
      state: "All India",
      grade: "12th Pass",
    },

    // State Level Exams
    {
      name: "MHT CET",
      slug: "mht-cet",
      description: "Maharashtra Common Entrance Test for Engineering, Pharmacy, and Agriculture.",
      examDate: "May 2026",
      deadline: "Mar 2026",
      mode: "Online",
      state: "Maharashtra",
      grade: "12th Pass",
    },
    {
      name: "WBJEE",
      slug: "wbjee",
      description: "West Bengal Joint Entrance Exam for Engineering, Tech, Pharmacy, and Architecture.",
      examDate: "Apr 2026",
      deadline: "Jan 2026",
      mode: "Offline",
      state: "West Bengal",
      grade: "12th Pass",
    },
    {
      name: "KCET",
      slug: "kcet",
      description: "Karnataka Common Entrance Test for Engineering, Farm Science, and Pharma courses.",
      examDate: "Apr 2026",
      deadline: "Feb 2026",
      mode: "Offline",
      state: "Karnataka",
      grade: "12th Pass",
    },
    {
      name: "COMEDK UGET",
      slug: "comedk-uget",
      description: "Entrance for Engineering courses in private colleges of Karnataka.",
      examDate: "May 2026",
      deadline: "Apr 2026",
      mode: "Online",
      state: "Karnataka",
      grade: "12th Pass",
    },
    {
      name: "TS EAMCET",
      slug: "ts-eamcet",
      description: "Telangana State Engineering, Agriculture & Medical Common Entrance Test.",
      examDate: "May 2026",
      deadline: "Mar 2026",
      mode: "Online",
      state: "Telangana",
      grade: "12th Pass",
    },
    {
      name: "AP EAMCET",
      slug: "ap-eamcet",
      description: "Andhra Pradesh Engineering, Agriculture and Pharmacy Common Entrance Test.",
      examDate: "May 2026",
      deadline: "Mar 2026",
      mode: "Online",
      state: "Andhra Pradesh",
      grade: "12th Pass",
    },
    {
      name: "OJEE",
      slug: "ojee",
      description: "Odisha Joint Entrance Examination for B.Pharm, MBA, MCA, M.Tech, and Lateral Entry.",
      examDate: "May 2026",
      deadline: "Mar 2026",
      mode: "Online",
      state: "Odisha",
      grade: "Undergraduate",
    },
    {
      name: "KEAM",
      slug: "keam",
      description: "Kerala Engineering Architecture Medical Entrance Exam.",
      examDate: "May 2026",
      deadline: "Apr 2026",
      mode: "Offline",
      state: "Kerala",
      grade: "12th Pass",
    },
    {
      name: "TANCET",
      slug: "tancet",
      description: "Tamil Nadu Common Entrance Test for MBA, MCA, M.E/M.Tech admissions.",
      examDate: "Mar 2026",
      deadline: "Feb 2026",
      mode: "Offline",
      state: "Tamil Nadu",
      grade: "Undergraduate",
    },
    {
      name: "MAH MBA CET",
      slug: "mah-mba-cet",
      description: "Maharashtra state-level entrance exam for admission to MBA/MMS programs.",
      examDate: "Mar 2026",
      deadline: "Feb 2026",
      mode: "Online",
      state: "Maharashtra",
      grade: "Undergraduate",
    },
  ]

  const filteredExams = exams.filter((exam) => {
    const matchState = selectedState === "All" || exam.state === selectedState;
    const matchGrade = selectedGrade === "All" || exam.grade === selectedGrade;
    return matchState && matchGrade;
  });

  // Unique lists for dropdowns
  const states = ["All", ...Array.from(new Set(exams.map(e => e.state)))].sort();
  const grades = ["All", ...Array.from(new Set(exams.map(e => e.grade)))].sort();

  return (
    <section className="bg-background py-16 md:py-24">
      <div className="container mx-auto max-w-7xl px-4">
        {/* Heading */}
        <div className="mb-12 text-center max-w-3xl mx-auto">
          <Badge variant="outline" className="mb-4 py-1.5 px-4 text-sm border-primary/20 bg-primary/5 text-primary">
            Exam Schedule
          </Badge>
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
            Entrance Exam Calendar 2026
          </h2>
          <p className="text-muted-foreground text-base md:text-lg leading-relaxed">
            Find key dates for national and state-level entrance exams. Filter by state or grade to find the right exam for you.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row justify-center gap-4 mb-8">
          <div className="w-full sm:w-[200px]">
            <Select value={selectedState} onValueChange={setSelectedState}>
              <SelectTrigger className="bg-card">
                <SelectValue placeholder="Select State" />
              </SelectTrigger>
              <SelectContent>
                {states.map(state => (
                  <SelectItem key={state} value={state}>{state === "All" ? "All States" : state}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="w-full sm:w-[200px]">
            <Select value={selectedGrade} onValueChange={setSelectedGrade}>
              <SelectTrigger className="bg-card">
                <SelectValue placeholder="Select Grade" />
              </SelectTrigger>
              <SelectContent>
                {grades.map(grade => (
                  <SelectItem key={grade} value={grade}>{grade === "All" ? "All Grades" : grade}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-hidden rounded-xl border bg-card shadow-sm">
          <div className="overflow-x-auto">
            <Table className="w-full">
              <TableHeader className="bg-muted/50">
                <TableRow>
                  <TableHead className="w-[180px] font-semibold">Exam</TableHead>
                  <TableHead className="min-w-[300px] font-semibold">Description</TableHead>
                  <TableHead className="w-[120px] text-center font-semibold">State</TableHead>
                  <TableHead className="w-[120px] text-center font-semibold">Grade</TableHead>
                  <TableHead className="w-[140px] text-center font-semibold">Exam Date</TableHead>
                  <TableHead className="w-[120px] text-center font-semibold">Mode</TableHead>
                  <TableHead className="w-[120px] text-center font-semibold">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredExams.length > 0 ? (
                  filteredExams.map((exam) => (
                    <TableRow key={exam.name} className="hover:bg-muted/30 transition-colors">
                      <TableCell className="font-semibold align-top text-primary">
                        {exam.name}
                      </TableCell>
                      <TableCell className="align-top">
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {exam.description}
                        </p>
                      </TableCell>
                      <TableCell className="text-center align-top text-sm">
                        {exam.state}
                      </TableCell>
                      <TableCell className="text-center align-top">
                        <Badge variant="secondary" className="font-normal text-xs">
                          {exam.grade}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-center align-top text-sm font-medium">
                        {exam.examDate}
                      </TableCell>
                      <TableCell className="text-center align-top">
                        <span
                          className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium
                            ${exam.mode === "Online"
                              ? "bg-blue-50 text-blue-700 border border-blue-100"
                              : "bg-orange-50 text-orange-700 border border-orange-100"
                            }
                            `}
                        >
                          {exam.mode}
                        </span>
                      </TableCell>
                      <TableCell className="text-center align-top">
                        <Link href={`/exams/${exam.slug}`}>
                          <Button variant="ghost" size="sm" className="h-8 text-primary hover:text-primary hover:bg-primary/5">
                            View Details
                          </Button>
                        </Link>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={7} className="h-24 text-center text-muted-foreground">
                      No exams found matching your filters.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </div>

        <div className="mt-6 text-center">
          <p className="text-sm text-muted-foreground">
            * Dates are tentative and subject to change by conducting authorities.
          </p>
        </div>
      </div>
    </section>
  )
}
