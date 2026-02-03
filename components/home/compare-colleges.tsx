"use client"

import Image from "next/image"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command"
import { Check, ChevronsUpDown, Briefcase, MapPin, Clock, Users } from "lucide-react"
import { cn } from "@/lib/utils"
import { useRouter } from "next/navigation"

export interface College {
  name: string
  location: string
  duration: string
  students: string
  image: string
  slug: string
  salary: string
  country: string
  type: string
}

interface CompareCollegesProps {
  availableColleges: College[]
}

const courseOptions = ["B.Tech", "M.Tech", "MBA", "BBA", "MCA"]

// Common styles
const labelClass = "text-base md:text-lg font-semibold text-muted-foreground font-poppins"
const triggerClass = "!h-12 md:!h-14 rounded-xl md:rounded-2xl text-base md:text-lg px-4 md:px-5 w-full"

export default function CompareColleges({ availableColleges }: CompareCollegesProps) {
  const router = useRouter()
  const [college1, setCollege1] = useState("")
  const [college2, setCollege2] = useState("")
  const [course, setCourse] = useState("")
  const [open1, setOpen1] = useState(false)
  const [open2, setOpen2] = useState(false)
  const ready = college1 && college2 && course

  const handleCompare = () => {
    if (college1 && college2) {
      router.push(`/institutions-comparison?college1=${college1}&college2=${college2}`)
    }
  }

  return (
    <section
      id="compare-colleges"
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
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 items-end">
            {/* College 1 */}
            <div className="space-y-2 md:space-y-3">
              <Label className={labelClass}>College 1</Label>
              <CollegeSelector
                value={college1}
                setValue={setCollege1}
                open={open1}
                setOpen={setOpen1}
                options={availableColleges}
                disabledValue={college2}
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
                options={availableColleges}
                disabledValue={college1}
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

            {/* Compare Button */}
            <Button
              disabled={!ready}
              onClick={handleCompare}
              className={`!h-12 md:!h-14 rounded-xl md:rounded-2xl w-full text-base md:text-lg font-semibold transition-all duration-300 ${ready ? "bg-gradient-to-r from-primary to-secondary shadow-lg hover:scale-[1.02]" : "opacity-40 cursor-not-allowed"}`}
            >
              Compare
            </Button>
          </div>
        </Card>

        {/* College Cards Preview */}
        {(college1 || college2) && (
          <div className={`relative grid gap-8 md:gap-12 lg:gap-20 items-start ${college1 && college2 ? "md:grid-cols-[1fr_auto_1fr]" : "grid-cols-1 place-items-center"}`}>
            {college1 && <CollegeCard data={availableColleges.find(c => c.slug === college1)!} />}
            {college1 && college2 && (
              <div className="hidden md:flex items-center justify-center mt-32">
                <div className="size-12 lg:size-14 rounded-full bg-card shadow-xl flex items-center justify-center text-lg lg:text-xl font-bold text-primary font-heading z-20">
                  VS
                </div>
              </div>
            )}
            {college2 && <CollegeCard data={availableColleges.find(c => c.slug === college2)!} />}
          </div>
        )}
      </div>
    </section>
  )
}

// Reusable Selector Component
function CollegeSelector({
  value,
  setValue,
  open,
  setOpen,
  options,
  disabledValue
}: {
  value: string,
  setValue: (v: string) => void,
  open: boolean,
  setOpen: (v: boolean) => void,
  options: College[],
  disabledValue: string
}) {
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
            {value ? options.find((c) => c.slug === value)?.name : "Select college"}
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
              {options.map((c) => (
                <CommandItem
                  key={c.slug}
                  value={c.slug}
                  disabled={c.slug === disabledValue}
                  onSelect={(currentValue) => {
                    setValue(currentValue === value ? "" : currentValue)
                    setOpen(false)
                  }}
                  className={cn(c.slug === disabledValue ? "opacity-50 cursor-not-allowed" : "")}
                >
                  <Check className={cn("mr-2 h-4 w-4", value === c.slug ? "opacity-100" : "opacity-0")} />
                  {c.name}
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
function CollegeCard({ data }: { data: College }) {
  if (!data) return null;

  return (
    <Card className="group relative overflow-hidden rounded-2xl border-border shadow-md hover:shadow-xl transition-all duration-500 w-full max-w-md mx-auto animate-in fade-in slide-in-from-bottom-6 border p-0 gap-0">
      {/* Image Wrapper */}
      <div className="relative h-48 sm:h-52 w-full bg-muted">
        <Image
          src={data.image}
          alt={data.name}
          fill
          className="object-cover transition-transform duration-700 ease-in-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition duration-300" />
      </div>

      {/* Content */}
      <CardContent className="p-5 space-y-4">
        <div>
          <div className="flex items-start justify-between gap-2 mb-1">
            <p className="text-xs text-muted-foreground flex items-center gap-1">
              <MapPin className="w-3 h-3" /> {data.location}
            </p>
          </div>
          <h3 className="font-heading font-bold text-lg md:text-xl text-foreground line-clamp-2 leading-tight">
            {data.name}
          </h3>
        </div>

        <div className="flex items-center gap-4 text-xs text-muted-foreground border-b border-border pb-4">
          <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" /> {data.duration}</span>
          <span className="flex items-center gap-1.5"><Users className="w-3.5 h-3.5" /> {data.students}</span>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-1">
          <Badge
            variant="secondary"
            className="flex items-center gap-1.5 text-xs font-semibold text-emerald-600 bg-emerald-50 hover:bg-emerald-100 rounded-full py-1 px-2.5 border-none"
          >
            <Briefcase className="w-3.5 h-3.5" />
            {data.salary}
          </Badge>

          <span className="text-sm font-medium text-foreground hover:text-primary hover:underline underline-offset-4 transition-all cursor-pointer">
            View Details
          </span>
        </div>
      </CardContent>
    </Card>
  )
}
