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

export default function JeeMainPage() {
  return (
    <section className="bg-background py-16">
      <div className="container mx-auto max-w-7xl px-4 space-y-16">

        {/* HERO */}
        <div className="space-y-4">
          <h1 className="text-3xl md:text-4xl font-heading font-extrabold">
            JEE Main 2026
          </h1>
          <p className="text-muted-foreground text-lg max-w-3xl">
            Joint Entrance Examination (JEE) Main is a national-level engineering
            entrance exam conducted by NTA for admission into NITs, IIITs, and
            other top engineering colleges in India.
          </p>

          <div className="flex flex-wrap gap-3">
            <Badge>Engineering</Badge>
            <Badge variant="secondary">National Level</Badge>
            <Badge variant="outline">Online Exam</Badge>
          </div>

          <div className="flex gap-4 pt-4">
            <Button>Check Eligibility</Button>
            <Button variant="outline">Download Syllabus</Button>
          </div>
        </div>

        {/* QUICK INFO CARDS */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            ["Conducting Body", "NTA"],
            ["Mode", "Online (CBT)"],
            ["Courses", "B.Tech / B.E"],
            ["Attempts", "Maximum 3"],
          ].map(([title, value]) => (
            <Card key={title}>
              <CardContent className="pt-6 text-center">
                <p className="text-sm text-muted-foreground">{title}</p>
                <p className="font-semibold mt-1">{value}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* ELIGIBILITY */}
        <Card>
          <CardHeader>
            <CardTitle>JEE Main Eligibility Criteria</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
              <li>Passed Class 12 or equivalent examination.</li>
              <li>Physics and Mathematics compulsory subjects.</li>
              <li>No age limit (year of passing rules apply).</li>
              <li>Maximum of 3 attempts allowed.</li>
            </ul>
          </CardContent>
        </Card>

        {/* SYLLABUS */}
        <Card>
          <CardHeader>
            <CardTitle>JEE Main Syllabus</CardTitle>
          </CardHeader>
          <CardContent className="grid md:grid-cols-3 gap-6">
            {["Physics", "Chemistry", "Mathematics"].map((subject) => (
              <div key={subject}>
                <h4 className="font-semibold mb-1">{subject}</h4>
                <p className="text-sm text-muted-foreground">
                  NCERT-based syllabus from Class XI & XII.
                </p>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* EXAM PATTERN */}
        <Card>
          <CardHeader>
            <CardTitle>JEE Main Exam Pattern</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Section</TableHead>
                  <TableHead>Questions</TableHead>
                  <TableHead>Marks</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {[
                  ["Physics", "25", "100"],
                  ["Chemistry", "25", "100"],
                  ["Mathematics", "25", "100"],
                ].map((row) => (
                  <TableRow key={row[0]}>
                    <TableCell>{row[0]}</TableCell>
                    <TableCell>{row[1]}</TableCell>
                    <TableCell>{row[2]}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* HOW TO PREPARE */}
        <Card>
          <CardHeader>
            <CardTitle>How to Prepare for JEE Main</CardTitle>
          </CardHeader>
          <CardContent>
            <Accordion type="single" collapsible>
              {[
                ["Follow NCERT Books", "NCERT textbooks are the base of JEE Main syllabus."],
                ["Practice Mock Tests", "Regular mock tests help with time management."],
                ["Solve PYQs", "Previous year questions show exam trends."],
              ].map(([title, desc], index) => (
                <AccordionItem key={index} value={`item-${index}`}>
                  <AccordionTrigger>{title}</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    {desc}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </CardContent>
        </Card>

        {/* PREVIOUS YEAR PAPERS */}
        <Card>
          <CardHeader>
            <CardTitle>Previous Year Question Papers</CardTitle>
          </CardHeader>
          <CardContent className="flex items-center justify-between flex-wrap gap-4">
            <p className="text-muted-foreground max-w-xl">
              Download previous year JEE Main question papers to understand
              difficulty level and exam structure.
            </p>
            <Button variant="outline">Download Papers</Button>
          </CardContent>
        </Card>

        {/* CTA */}
        <Card className="bg-primary text-primary-foreground">
          <CardContent className="p-10 text-center space-y-4">
            <h3 className="text-2xl font-heading font-bold">
              Need Guidance for JEE Main?
            </h3>
            <p className="opacity-90">
              Talk to our expert counselors and get a personalized preparation plan.
            </p>
            <Button variant="secondary">Book Free Counseling</Button>
          </CardContent>
        </Card>

      </div>
    </section>
  )
}
