"use client";
import Image from "next/image";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
export default function CompareColleges() {
  const [college1, setCollege1] = useState("");
  const [college2, setCollege2] = useState("");
  const [course, setCourse] = useState("");
  const ready = college1 && college2 && course;
  return (
    <section className="relative py-36 bg-gradient-to-b from-[#f4f7ff] via-white to-white overflow-hidden">
      {/* Background glow */}
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[420px] bg-primary/10 blur-[160px]" />
      <div className="relative max-w-7xl mx-auto px-6">
        {/* HERO */}
        <div className="text-center mb-20">
          <h2 className="text-5xl font-bold tracking-tight">
            Compare Colleges
          </h2>
          <p className="mt-4 text-xl text-muted-foreground">
            Select two colleges and a course to compare
          </p>
        </div>
        <div className="relative z-10 mx-auto max-w-6xl bg-white/90 backdrop-blur-xl rounded-[40px] shadow-[0_40px_100px_-35px_rgba(99,102,241,0.45)] p-12 mb-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <LargeInput
              label="College 1"
              value={college1}
              onChange={setCollege1}
            />
            <LargeInput
              label="College 2"
              value={college2}
              onChange={setCollege2}
            />
            <div>
              <label className="text-lg font-semibold text-muted-foreground">
                Select Course
              </label>
              <div className="relative mt-3">
                <select
                  value={course}
                  onChange={(e) => setCourse(e.target.value)}
                  className="h-16 w-full rounded-2xl border border-border bg-background px-5 pr-12 text-lg outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="">Choose course</option>
                  <option>B.Tech</option>
                  <option>M.Tech</option>
                  <option>MBA</option>
                </select>
                <ChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              </div>
            </div>
          </div>
          <div className="mt-6 text-center text-sm text-muted-foreground">
            Step 1: Select colleges → Step 2: Choose course → Step 3: Compare
          </div>
        </div>
        {(college1 || college2) && (
          <div
            className={`relative grid gap-20 items-center mb-20 ${
              college1 && college2
                ? "md:grid-cols-[1fr_auto_1fr]"
                : "md:grid-cols-1 place-items-center"
            }`}
          >
            {college1 && <LargeCard label="College 1" />}
            {college1 && college2 && (
              <div className="hidden md:flex items-center justify-center">
                <div className="w-14 h-14 rounded-full bg-white shadow-xl flex items-center justify-center text-xl font-bold text-primary">
                  VS
                </div>
              </div>
            )}
            {college2 && <LargeCard label="College 2" />}
          </div>
        )}
        <div className="flex justify-center">
          <Button
            disabled={!ready}
            className={`
              h-16 px-20 rounded-full text-xl font-semibold transition-all
              ${
                ready
                  ? "bg-gradient-to-r from-primary to-blue-600 shadow-2xl hover:scale-[1.04]"
                  : "opacity-40 cursor-not-allowed"
              }
            `}
          >
            Compare Colleges →
          </Button>
        </div>
      </div>
    </section>
  );
}
function LargeInput({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <label className="text-lg font-semibold text-muted-foreground">
        {label}
      </label>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Enter college name"
        className="mt-3 h-16 w-full rounded-2xl border border-border bg-background px-5 text-lg outline-none focus:ring-2 focus:ring-primary"
      />
    </div>
  );
}
function LargeCard({ label }: { label: string }) {
  return (
    <div className="relative rounded-[36px] overflow-hidden
      shadow-[0_50px_120px_-40px_rgba(99,102,241,0.6)]
      hover:scale-[1.015] transition-all duration-700
      animate-in fade-in slide-in-from-bottom-6">
      <div className="relative h-80 w-[520px] max-w-full">
        <Image
          src="/law-college-building-with-columns.jpg"
          alt="College campus"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
      </div>
      <div className="absolute bottom-8 left-8 bg-white/90 backdrop-blur px-8 py-4 rounded-2xl shadow-xl">
        <p className="text-sm text-muted-foreground">{label}</p>
        <p className="text-xl font-semibold text-foreground">
          Selected
        </p>
      </div>
    </div>
  );
}
