"use client"

import Image from "next/image"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Card } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command"
import { Check, ChevronsUpDown } from "lucide-react"
import { cn } from "@/lib/utils"

// Data
const colleges = [
  { value: "iit-delhi", label: "IIT Delhi" },
  { value: "iit-bombay", label: "IIT Bombay" },
  { value: "bits-pilani", label: "BITS Pilani" },
  { value: "nit-trichy", label: "NIT Trichy" },
  { value: "vit-vellore", label: "VIT Vellore" },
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
      className="relative py-16 md:py-24 lg:py-36 overflow-hidden"
      style={{ background: "linear-gradient(to bottom, var(--muted), white, white)" }}
    >
      {/* Background glow */}
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[600px] md:w-[900px] h-[300px] md:h-[420px] bg-primary/10 blur-[120px] md:blur-[160px]" />

      <div className="relative max-w-screen-xl mx-auto px-4 md:px-6">
        {/* Header */}
        <div className="text-left mb-12 md:mb-16 lg:mb-20">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-foreground font-heading">
            Compare Colleges
          </h2>
          <p className="mt-3 md:mt-4 text-base md:text-lg lg:text-xl text-muted-foreground font-poppins max-w-2xl">
            Select two colleges and a course to compare
          </p>
        </div>

        {/* Selection Card */}
        <Card
          className="relative z-10  w-full bg-card/90 backdrop-blur-xl rounded-[24px] md:rounded-[40px] border-0 p-6 md:p-8 lg:p-12 mb-12 md:mb-16 lg:mb-20"
          style={{ boxShadow: "var(--shadow-card-highlight)" }}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {/* College 1 Combobox */}
            <div className="space-y-2 md:space-y-3">
              <Label className={labelClass}>College 1</Label>
              <Popover open={open1} onOpenChange={setOpen1}>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    role="combobox"
                    aria-expanded={open1}
                    className={cn(triggerClass, "justify-between font-normal border-input")}
                  >
                    <span className={college1 ? "text-foreground" : "text-muted-foreground"}>
                      {college1 ? colleges.find((c) => c.value === college1)?.label : "Select college"}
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
                            onSelect={(value) => {
                              setCollege1(value === college1 ? "" : value)
                              setOpen1(false)
                            }}
                          >
                            <Check className={cn("mr-2 h-4 w-4", college1 === c.value ? "opacity-100" : "opacity-0")} />
                            {c.label}
                          </CommandItem>
                        ))}
                      </CommandGroup>
                    </CommandList>
                  </Command>
                </PopoverContent>
              </Popover>
            </div>

            {/* College 2 Combobox */}
            <div className="space-y-2 md:space-y-3">
              <Label className={labelClass}>College 2</Label>
              <Popover open={open2} onOpenChange={setOpen2}>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    role="combobox"
                    aria-expanded={open2}
                    className={cn(triggerClass, "justify-between font-normal border-input")}
                  >
                    <span className={college2 ? "text-foreground" : "text-muted-foreground"}>
                      {college2 ? colleges.find((c) => c.value === college2)?.label : "Select college"}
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
                            onSelect={(value) => {
                              setCollege2(value === college2 ? "" : value)
                              setOpen2(false)
                            }}
                          >
                            <Check className={cn("mr-2 h-4 w-4", college2 === c.value ? "opacity-100" : "opacity-0")} />
                            {c.label}
                          </CommandItem>
                        ))}
                      </CommandGroup>
                    </CommandList>
                  </Command>
                </PopoverContent>
              </Popover>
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
          <div className={`relative grid gap-8 md:gap-12 lg:gap-20 items-center mb-12 md:mb-16 lg:mb-20 ${college1 && college2 ? "md:grid-cols-[1fr_auto_1fr]" : "grid-cols-1 place-items-center"
            }`}>
            {college1 && <CollegeCard label="College 1" name={colleges.find((c) => c.value === college1)?.label || ""} />}
            {college1 && college2 && (
              <div className="hidden md:flex items-center justify-center">
                <div className="size-12 lg:size-14 rounded-full bg-card shadow-xl flex items-center justify-center text-lg lg:text-xl font-bold text-primary font-heading">
                  VS
                </div>
              </div>
            )}
            {college2 && <CollegeCard label="College 2" name={colleges.find((c) => c.value === college2)?.label || ""} />}
          </div>
        )}

        {/* Compare Button */}
        <div className="flex justify-center">
          <Button
            disabled={!ready}
            size="lg"
            className={`h-12 md:h-14 lg:h-16 px-8 md:px-12 lg:px-20 rounded-full text-base md:text-lg lg:text-xl font-semibold transition-all duration-300 ${ready ? "bg-gradient-to-r from-primary to-secondary shadow-2xl hover:scale-[1.04]" : "opacity-40 cursor-not-allowed"
              }`}
          >
            Compare Colleges →
          </Button>
        </div>
      </div>
    </section>
  )
}

// College Card Component
function CollegeCard({ label, name }: { label: string; name: string }) {
  return (
    <Card
      className="relative rounded-[24px] md:rounded-[36px] overflow-hidden border-0 hover:scale-[1.015] transition-all duration-700 animate-in fade-in slide-in-from-bottom-6"
      style={{ boxShadow: "var(--shadow-card-highlight)" }}
    >
      <div className="relative h-48 sm:h-64 md:h-72 lg:h-80 w-full max-w-[520px]">
        <Image src="/law-college-building-with-columns.jpg" alt="College campus" fill priority className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
      </div>
      <div className="absolute bottom-4 md:bottom-8 left-4 md:left-8 bg-card/90 backdrop-blur px-4 md:px-8 py-3 md:py-4 rounded-xl md:rounded-2xl shadow-xl">
        <p className="text-xs md:text-sm text-muted-foreground font-poppins">{label}</p>
        <p className="text-base md:text-xl font-semibold text-foreground font-heading truncate max-w-[200px] md:max-w-none">
          {name || "Selected"}
        </p>
      </div>
    </Card>
  )
}
