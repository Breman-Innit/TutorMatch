"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck, Clock3, MapPin, Search, Star, Video, X } from "lucide-react";
import type { TutorPreview } from "@/lib/sample-data";
import { Input } from "@/components/ui/input";

const selectClass = "h-11 w-full rounded-md border bg-background px-3 text-sm text-foreground";
const avatarColors = ["bg-sky-100 text-sky-800", "bg-amber-100 text-amber-800", "bg-emerald-100 text-emerald-800", "bg-violet-100 text-violet-800", "bg-rose-100 text-rose-800", "bg-cyan-100 text-cyan-800"];

export function TutorDirectory({ tutors }: { tutors: TutorPreview[] }) {
  const [query, setQuery] = useState("");
  const [course, setCourse] = useState("");
  const [format, setFormat] = useState("");
  const [availability, setAvailability] = useState("");
  const [sort, setSort] = useState("rating");

  const filteredTutors = useMemo(() => {
    const search = query.trim().toLowerCase();
    return tutors
      .filter((tutor) => {
        const searchable = [tutor.name, tutor.programme, ...tutor.courses].join(" ").toLowerCase();
        return (!search || searchable.includes(search))
          && (!course || tutor.courses.includes(course))
          && (!format || tutor.formats.includes(format as "Online" | "In person"))
          && (!availability || tutor.availability === availability);
      })
      .sort((a, b) => sort === "price" ? a.price - b.price : b.rating - a.rating || b.reviews - a.reviews);
  }, [availability, course, format, query, sort, tutors]);

  const clearFilters = () => {
    setQuery("");
    setCourse("");
    setFormat("");
    setAvailability("");
    setSort("rating");
  };

  return (
    <>
      <div className="rounded-2xl border bg-background p-4 shadow-sm sm:p-5">
        <label htmlFor="tutor-search" className="sr-only">Search tutors or courses</label>
        <div className="relative">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
          <Input id="tutor-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search a course, course code, or tutor" className="h-12 pl-10" autoComplete="off" />
        </div>
        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          <label className="sr-only" htmlFor="course-filter">Filter by course</label>
          <select id="course-filter" value={course} onChange={(event) => setCourse(event.target.value)} className={selectClass}>
            <option value="">All courses</option>
            <option>ACCT 201</option><option>CSC 205</option><option>ECON 101</option><option>MATH 151</option><option>STAT 210</option><option>THEO 201</option>
          </select>
          <label className="sr-only" htmlFor="format-filter">Filter by meeting format</label>
          <select id="format-filter" value={format} onChange={(event) => setFormat(event.target.value)} className={selectClass}>
            <option value="">Any meeting format</option><option>Online</option><option>In person</option>
          </select>
          <label className="sr-only" htmlFor="availability-filter">Filter by availability</label>
          <select id="availability-filter" value={availability} onChange={(event) => setAvailability(event.target.value)} className={selectClass}>
            <option value="">Any availability</option><option>Today</option><option>This week</option>
          </select>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-2 border-t pt-4">
          <span className="mr-1 text-xs font-medium text-muted-foreground">Popular:</span>
          {["ACCT 201", "CSC 205", "ECON 101", "MATH 151"].map((code) => (
            <button key={code} type="button" onClick={() => setCourse(course === code ? "" : code)} aria-pressed={course === code} className={`rounded-full border px-3 py-1.5 text-xs transition-colors ${course === code ? "border-primary bg-primary text-primary-foreground" : "hover:bg-muted"}`}>
              {code}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-xl font-semibold tracking-tight">Tutors for your courses</h2>
          <p className="mt-1 text-sm text-muted-foreground" aria-live="polite">{filteredTutors.length} {filteredTutors.length === 1 ? "tutor" : "tutors"} available</p>
        </div>
        <div className="flex items-center gap-2">
          {(query || course || format || availability) && <button type="button" onClick={clearFilters} className="inline-flex h-10 items-center gap-1.5 rounded-md px-3 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"><X className="size-4" aria-hidden="true" /> Clear filters</button>}
          <label className="sr-only" htmlFor="sort-tutors">Sort tutors</label>
          <select id="sort-tutors" value={sort} onChange={(event) => setSort(event.target.value)} className="h-10 rounded-md border bg-background px-3 text-sm">
            <option value="rating">Top rated</option><option value="price">Lowest rate</option>
          </select>
        </div>
      </div>

      {filteredTutors.length ? (
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredTutors.map((tutor, index) => (
            <Link key={tutor.id} href={`/tutors/${tutor.id}`} className="group block rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
            <article className="h-full rounded-xl border bg-background p-5 transition-all group-hover:-translate-y-0.5 group-hover:shadow-md">
              <div className="flex items-start gap-3">
                <div className={`relative size-12 shrink-0 overflow-hidden rounded-full ${avatarColors[index % avatarColors.length]}`}>
                  <Image src={tutor.photo} alt={tutor.name} fill sizes="48px" className="object-cover" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5"><h3 className="truncate font-semibold">{tutor.name}</h3><BadgeCheck className="size-4 shrink-0 text-primary" aria-label="Course verified tutor" /></div>
                  <p className="mt-0.5 truncate text-xs text-muted-foreground">{tutor.programme} · Level {tutor.level}</p>
                  <p className="mt-2 flex items-center gap-1 text-sm"><Star className="size-3.5 fill-amber-400 text-amber-400" aria-hidden="true" /><span className="font-medium">{tutor.rating.toFixed(1)}</span><span className="text-muted-foreground">({tutor.reviews} reviews)</span></p>
                </div>
                <p className="shrink-0 text-right text-sm font-semibold">GH₵{tutor.price}<span className="block text-xs font-normal text-muted-foreground">per hour</span></p>
              </div>
              <div className="mt-5 border-t pt-4">
                <p className="text-xs font-medium text-muted-foreground">COURSES</p>
                <div className="mt-2 flex flex-wrap gap-1.5">{tutor.courses.map((item) => <span key={item} className="rounded-full bg-muted px-2.5 py-1 text-xs">{item}</span>)}</div>
                <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-foreground">
                  {tutor.formats.map((item) => <span key={item} className="inline-flex items-center gap-1.5">{item === "Online" ? <Video className="size-3.5" aria-hidden="true" /> : <MapPin className="size-3.5" aria-hidden="true" />}{item}</span>)}
                  <span className="inline-flex items-center gap-1.5"><Clock3 className="size-3.5" aria-hidden="true" />Available {tutor.availability.toLowerCase()}</span>
                </div>
              </div>
              <div className="mt-5 flex items-center justify-between border-t pt-4 text-sm font-medium text-primary">
                <span>View tutor profile</span><ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </div>
            </article>
            </Link>
          ))}
        </div>
      ) : (
        <div className="mt-4 rounded-xl border border-dashed px-6 py-12 text-center">
          <h3 className="font-medium">No tutors match those filters</h3>
          <p className="mt-1 text-sm text-muted-foreground">Try another course or clear the filters to see everyone.</p>
          <button type="button" onClick={clearFilters} className="mt-4 text-sm font-medium text-primary underline underline-offset-4">Clear filters</button>
        </div>
      )}
    </>
  );
}
