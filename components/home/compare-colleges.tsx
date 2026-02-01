"use client"

import Image from "next/image"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Card } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command"
import { Check, ChevronsUpDown, Download, Briefcase, MapPin, Clock, Users } from "lucide-react"
import { cn } from "@/lib/utils"

// Data
const colleges = [
  {
    value: "iit-delhi",
    label: "IIT Delhi",
    location: "New Delhi, Delhi | NIRF #2",
    duration: "4 Years",
    students: "10,000+ Students",
    placement: "Avg. 20.5 LPA",
    fee: "₹ 2.54 Lakhs",
    img: "/law-college-building-with-columns.jpg"
  },
  {
    value: "iit-bombay",
    label: "IIT Bombay",
    location: "Mumbai, Maharashtra | NIRF #3",
    duration: "4 Years",
    students: "12,000+ Students",
    placement: "Avg. 22.8 LPA",
    fee: "₹ 2.30 Lakhs",
    img: "/law-college-building-with-columns.jpg"
  },
  {
    value: "bits-pilani",
    label: "BITS Pilani",
    location: "Pilani, Rajasthan | NAAC A++",
    duration: "4 Years",
    students: "15,000+ Students",
    placement: "Avg. 18.2 LPA",
    fee: "₹ 19.5 Lakhs",
    img: "/law-college-building-with-columns.jpg"
  },
  {
    value: "nit-trichy",
    label: "NIT Trichy",
    location: "Tiruchirappalli, TN | NIRF #9",
    duration: "4 Years",
    students: "6,000+ Students",
    placement: "Avg. 12.5 LPA",
    fee: "₹ 5.5 Lakhs",
    img: "/law-college-building-with-columns.jpg"
  },
  {
    value: "vit-vellore",
    label: "VIT Vellore",
    location: "Vellore, TN | NAAC A++",
    duration: "4 Years",
    students: "25,000+ Students",
    placement: "Avg. 8.5 LPA",
    fee: "₹ 7.8 Lakhs",
    img: "/law-college-building-with-columns.jpg"
  },
]

const courseOptions = ["B.Tech", "M.Tech", "MBA", "BBA", "MCA"]

// Common styles
const labelClass = "text-base md:text-lg font-semibold text-muted-foreground font-poppins"
const triggerClass = "!h-12 md:!h-14 rounded-xl md:rounded-2xl text-base md:text-lg px-4 md:px-5 w-full"

export default function CompareColleges() {
  const [college1, setCollege1] = useState("")
  const [college2, setCollege2] = useState("")
  const [course, setCourse] = useState("")
  const [open1, setOpen1] = useState(false)
  const [open2, setOpen2] = useState(false)
  const ready = college1 && college2 && course

  return (
    <section
      className="relative py-16 md:py-24 lg:py-18 overflow-hidden bg-[var(--light-lavender)]"
    >
      {/* Background glow */}
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[600px] md:w-[900px] h-[300px] md:h-[420px] bg-primary/10 blur-[120px] md:blur-[160px]" />

      <div className="relative max-w-screen-xl mx-auto px-4 md:px-6">
        {/* ---------- HEADER ---------- */}
        <div className="mb-12">
          <h2 className="font-heading font-bold text-[32px] md:text-[44px] lg:text-[56px] tracking-[-0.02em]">
            <span className="text-foreground">Compare</span>{" "}
            <span className="text-primary">Colleges</span>
          </h2>
        </div>

        {/* Selection Card */}
        <Card
          className="relative z-10 w-full bg-card/90 backdrop-blur-xl rounded-[24px] md:rounded-[40px] border-0 p-6 md:p-8 lg:p-12 mb-12 md:mb-16 lg:mb-20"
          style={{ boxShadow: "var(--shadow-card-highlight)" }}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {/* College 1 */}
            <div className="space-y-2 md:space-y-3">
              <Label className={labelClass}>College 1</Label>
              <CollegeSelector
                value={college1}
                setValue={setCollege1}
                open={open1}
                setOpen={setOpen1}
              />
            </div>

            {/* College 2 */}
            <div className="space-y-2 md:space-y-3">
              <Label className={labelClass}>College 2</Label>
              <CollegeSelector
                value={college2}
                setValue={setCollege2}
                open={open2}
                setOpen={setOpen2}
              />
            </div>

            {/* Course Select */}
            <div className="space-y-2 md:space-y-3">
              <Label className={labelClass}>Select Course</Label>
              <Select value={course} onValueChange={setCourse}>
                <SelectTrigger className={triggerClass}>
                  <SelectValue placeholder="Choose course" />
                </SelectTrigger>
                <SelectContent>
                  {courseOptions.map((opt) => (
                    <SelectItem key={opt} value={opt.toLowerCase()}>{opt}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <p className="mt-6 text-center text-xs md:text-sm text-muted-foreground font-poppins">
            Step 1: Select colleges → Step 2: Choose course → Step 3: Compare
          </p>
        </Card>

        {/* College Cards Preview */}
        {(college1 || college2) && (
          <div className={`relative grid gap-8 md:gap-12 lg:gap-20 items-start mb-12 md:mb-16 lg:mb-20 ${college1 && college2 ? "md:grid-cols-[1fr_auto_1fr]" : "grid-cols-1 place-items-center"}`}>
            {college1 && <CollegeCard data={colleges.find(c => c.value === college1)!} />}
            {college1 && college2 && (
              <div className="hidden md:flex items-center justify-center mt-32">
                <div className="size-12 lg:size-14 rounded-full bg-card shadow-xl flex items-center justify-center text-lg lg:text-xl font-bold text-primary font-heading z-20">
                  VS
                </div>
              </div>
            )}
            {college2 && <CollegeCard data={colleges.find(c => c.value === college2)!} />}
          </div>
        )}

        {/* Compare Button */}
        <div className="flex justify-center">
          <Button
            disabled={!ready}
            size="lg"
            className={`h-12 md:h-14 lg:h-16 px-8 md:px-12 lg:px-20 rounded-full text-base md:text-lg lg:text-xl font-semibold transition-all duration-300 ${ready ? "bg-gradient-to-r from-primary to-secondary shadow-2xl hover:scale-[1.04]" : "opacity-40 cursor-not-allowed"}`}
          >
            Compare Colleges →
          </Button>
        </div>
      </div>
    </section>
  )
}

// Reusable Selector Component
function CollegeSelector({ value, setValue, open, setOpen }: { value: string, setValue: (v: string) => void, open: boolean, setOpen: (v: boolean) => void }) {
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className={cn(triggerClass, "justify-between font-normal border-input")}
        >
          <span className={value ? "text-foreground" : "text-muted-foreground"}>
            {value ? colleges.find((c) => c.value === value)?.label : "Select college"}
          </span>
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="p-0" align="start" style={{ width: "var(--radix-popover-trigger-width)" }}>
        <Command>
          <CommandInput placeholder="Search college..." />
          <CommandList>
            <CommandEmpty>No college found.</CommandEmpty>
            <CommandGroup>
              {colleges.map((c) => (
                <CommandItem
                  key={c.value}
                  value={c.value}
                  onSelect={(currentValue) => {
                    setValue(currentValue === value ? "" : currentValue)
                    setOpen(false)
                  }}
                >
                  <Check className={cn("mr-2 h-4 w-4", value === c.value ? "opacity-100" : "opacity-0")} />
                  {c.label}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  )
}

// Enhanced College Card Component
function CollegeCard({ data }: { data: typeof colleges[0] }) {
  return (
    <div className="group bg-card relative overflow-hidden rounded-2xl border border-border shadow-md hover:shadow-xl transition-all duration-500 w-full max-w-md mx-auto animate-in fade-in slide-in-from-bottom-6">
      {/* Image Wrapper */}
      <div className="relative overflow-hidden">
        <div className="relative h-48 sm:h-52 w-full">
          <Image
            src={data.img}
            alt={data.label}
            fill
            className="object-cover transition-transform duration-700 ease-in-out group-hover:scale-110"
          />
        </div>

        {/* Download Brochure Button */}
        <button className="absolute top-3 left-3 flex items-center gap-2 bg-gradient-to-br from-gray-900 via-indigo-950 to-primary text-white text-xs font-medium px-3 py-1.5 rounded-lg shadow-md hover:opacity-90 transition">
          <Download className="w-3.5 h-3.5" />
          <span>Brochure</span>
        </button>

        <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition duration-300" />
      </div>

      {/* Content */}
      <div className="p-5 space-y-4">
        <div>
          <div className="flex items-start justify-between gap-2 mb-1">
            <p className="text-xs text-muted-foreground flex items-center gap-1">
              <MapPin className="w-3 h-3" /> {data.location}
            </p>
          </div>
          <h3 className="font-heading font-bold text-lg md:text-xl text-foreground line-clamp-2 leading-tight">
            {data.label}
          </h3>
        </div>

        <div className="flex items-center gap-4 text-xs text-muted-foreground border-b border-border pb-4">
          <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" /> {data.duration}</span>
          <span className="flex items-center gap-1.5"><Users className="w-3.5 h-3.5" /> {data.students}</span>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-1">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-600 bg-emerald-50 px-2.5 py-1.5 rounded-full">
            <Briefcase className="w-3.5 h-3.5" />
            {data.placement}
          </div>

          <span className="text-sm font-medium text-foreground hover:text-primary transition-colors cursor-pointer">
            View Details
          </span>
        </div>
      </div>
    </div>
  )
}
