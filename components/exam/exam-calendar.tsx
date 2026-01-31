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
export default function ExamCalendar() {
  const exams = [
    {
      name: "JEE Main",
      slug: "jee-main",
      description:
        "National-level engineering entrance exam for admission into NITs, IIITs, and top engineering colleges in India.",
      examDate: "12 Feb 2026",
      deadline: "15 Jan 2026",
      mode: "Online",
    },
    {
      name: "NEET",
      slug: "neet",
      description:
        "Medical entrance examination for MBBS, BDS, AYUSH, and other medical courses across India.",
      examDate: "05 May 2026",
      deadline: "10 Apr 2026",
      mode: "Offline",
    },
    {
      name: "CAT",
       slug: "cat",
      description:
        "Common Admission Test for admission into IIMs and other top MBA colleges in India.",
      examDate: "24 Nov 2026",
      deadline: "20 Sep 2026",
      mode: "Online",
    },
    {
      name: "GATE",
      slug: "gate",
      description:
        "Graduate Aptitude Test in Engineering for M.Tech admissions and PSU recruitment.",
      examDate: "02 Feb 2026",
      deadline: "10 Jan 2026",
      mode: "Online",
    },
  ]
  return (
    <section className="bg-background py-20">
      <div className="container mx-auto max-w-7xl px-4">
        {/* Heading */}
        <div className="mb-12 text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-heading font-extrabold">
            Entrance Exam Calendar 2026
          </h2>
          <p className="mt-4 text-muted-foreground text-base md:text-lg leading-relaxed">
            Stay updated with important national-level entrance exams, application
            deadlines, exam modes, and key details to plan your preparation effectively.
          </p>
        </div>
        {/* Table */}
        <div className="overflow-x-auto rounded-2xl border bg-card shadow-sm">
          <Table className="table-fixed w-full">
            {/* HEADER */}
            <TableHeader className="bg-muted">
              <TableRow>
                <TableHead className="w-[140px]">Exam</TableHead>
                <TableHead className="w-[420px]">Description</TableHead>
                <TableHead className="w-[140px] text-center">
                  Exam Date
                </TableHead>
                <TableHead className="w-[200px] text-center">
                  Application Deadline
                </TableHead>
                <TableHead className="w-[120px] text-center">
                  Mode
                </TableHead>
                <TableHead className="w-[140px] text-center">
                  Action
                </TableHead>
              </TableRow>
            </TableHeader>
            {/* BODY */}
            <TableBody>
              {exams.map((exam) => (
                <TableRow
                  key={exam.name}
                  className="transition hover:bg-muted/50"
                >
                  <TableCell className="font-semibold align-top">
                    {exam.name}
                  </TableCell>
                  {/* ✅ Paragraph description */}
                  <TableCell className="align-top">
                    <p className="text-sm text-muted-foreground leading-relaxed whitespace-normal">
                      {exam.description}
                    </p>
                  </TableCell>
                  <TableCell className="text-center align-top">
                    {exam.examDate}
                  </TableCell>
                  <TableCell className="text-center align-top">
                    {exam.deadline}
                  </TableCell>
                  <TableCell className="text-center align-top">
                    <span
                      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium
                        ${
                          exam.mode === "Online"
                            ? "bg-blue-100 text-blue-600"
                            : "bg-green-100 text-green-600"
                        }
                      `}
                    >
                      {exam.mode}
                    </span>
                  </TableCell>
                  <TableCell className="text-center align-top">
                    <Link href={`/exams/${exam.slug}`}>
                    <Button variant="outline" size="sm">
                    View Details
                   </Button>
                   </Link>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </section>
  )
}
