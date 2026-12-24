"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck, Clock3, MapPin, Search, Star, Video, X } from "lucide-react";
import { sampleCourses, type TutorPreview } from "@/lib/sample-data";
import { Input } from "@/components/ui/input";
import { pentecostProgrammeGroups } from "@/lib/programmes";

const selectClass = "h-11 w-full rounded-md border bg-background px-3 text-sm text-foreground";
const avatarColors = ["bg-sky-100 text-sky-800", "bg-amber-100 text-amber-800", "bg-emerald-100 text-emerald-800", "bg-violet-100 text-violet-800", "bg-rose-100 text-rose-800", "bg-cyan-100 text-cyan-800"];

const normalize = (value: string) => value.toLocaleLowerCase().replace(/&/g, " and ").replace(/[^a-z0-9]+/g, " ").trim().replace(/\s+/g, " ");

function isCloseWord(query: string, candidate: string) {
  if (candidate.startsWith(query) || query.startsWith(candidate)) return true;
  if (query.length < 5 || Math.abs(query.length - candidate.length) > 1) return false;

  let differences = 0;
  let left = 0;
  let right = 0;
  while (left < query.length && right < candidate.length) {
    if (query[left] === candidate[right]) {
      left += 1;
      right += 1;
      continue;
    }
    differences += 1;
    if (differences > 1) return false;
    if (query.length > candidate.length) left += 1;
    else if (candidate.length > query.length) right += 1;
    else { left += 1; right += 1; }
  }
  return differences + (left < query.length || right < candidate.length ? 1 : 0) <= 1;
}

function tutorSearchFields(tutor: TutorPreview) {
  const courses = tutor.courses.map((code) => {
    const course = sampleCourses.find((item) => normalize(item.code) === normalize(code));
    return [code, course?.name ?? "", course?.programme ?? ""].join(" ");
  });
  return {
    name: normalize(tutor.name),
    programme: normalize(tutor.programme),
    courses: courses.map(normalize),
    all: normalize([tutor.name, tutor.programme, tutor.level, ...courses, ...tutor.formats, tutor.availability].join(" ")),
  };
}

function getMatchScore(tutor: TutorPreview, query: string) {
  if (!query) return 0;
  const fields = tutorSearchFields(tutor);
  const normalizedQuery = normalize(query);
  const terms = normalizedQuery.split(" ").filter(Boolean);
  const words = fields.all.split(" ");
  if (!terms.every((term) => words.some((word) => isCloseWord(term, word)))) return -1;

  let score = terms.length * 5;
  if (fields.name === normalizedQuery) score += 120;
  else if (fields.name.startsWith(normalizedQuery)) score += 90;
  else if (fields.name.includes(normalizedQuery)) score += 65;
  if (fields.programme === normalizedQuery) score += 100;
  else if (fields.programme.startsWith(normalizedQuery)) score += 75;
  else if (fields.programme.includes(normalizedQuery)) score += 50;
  if (fields.courses.some((field) => field === normalizedQuery)) score += 115;
  else if (fields.courses.some((field) => field.startsWith(normalizedQuery))) score += 85;
  else if (fields.courses.some((field) => field.includes(normalizedQuery))) score += 60;
  return score;
}

export function TutorDirectory({ tutors, initialQuery = "", initialProgramme = "", initialCourse = "" }: { tutors: TutorPreview[]; initialQuery?: string; initialProgramme?: string; initialCourse?: string }) {
  const [query, setQuery] = useState(initialQuery);
  const [programme, setProgramme] = useState(initialProgramme);
  const [course, setCourse] = useState(initialCourse);
  const [format, setFormat] = useState("");
  const [availability, setAvailability] = useState("");
  const [sort, setSort] = useState("relevance");

  const filteredTutors = useMemo(() => {
    return tutors
      .filter((tutor) => {
        return getMatchScore(tutor, query) >= 0
          && (!programme || tutor.programme === programme)
          && (!course || tutor.courses.includes(course))
          && (!format || tutor.formats.includes(format as "Online" | "In person"))
          && (!availability || tutor.availability === availability);
      })
      .sort((a, b) => {
        if (sort === "price") return a.price - b.price || b.rating - a.rating;
        if (sort === "reviews") return b.reviews - a.reviews || b.rating - a.rating;
        if (sort === "rating") return b.rating - a.rating || b.reviews - a.reviews;
        return getMatchScore(b, query) - getMatchScore(a, query) || b.rating - a.rating || b.reviews - a.reviews;
      });
  }, [availability, course, format, programme, query, sort, tutors]);

  const clearFilters = () => {
    setQuery("");
    setProgramme("");
    setCourse("");
    setFormat("");
    setAvailability("");
    setSort("relevance");
  };

  return (
    <>
      <div className="rounded-2xl border bg-background p-4 shadow-sm sm:p-5">
        <label htmlFor="tutor-search" className="sr-only">Search tutors, programmes, or courses</label>
        <div className="relative">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
          <Input id="tutor-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Try a tutor, programme, or course name or code" className={`h-12 pl-10 ${query ? "pr-11" : ""}`} autoComplete="off" aria-describedby="tutor-search-help" />
          {query && <button type="button" onClick={() => setQuery("")} aria-label="Clear search" className="absolute right-2 top-1/2 flex size-8 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground"><X className="size-4" aria-hidden="true" /></button>}
        </div>
        <p id="tutor-search-help" className="mt-2 text-xs text-muted-foreground">Search matches keywords across tutor names, programmes, course codes, and course titles. Small spelling mistakes are okay.</p>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <label className="sr-only" htmlFor="programme-filter">Filter by programme</label>
          <select id="programme-filter" value={programme} onChange={(event) => setProgramme(event.target.value)} className={selectClass}>
            <option value="">All programmes</option>
            {pentecostProgrammeGroups.map((group) => (
              <optgroup key={group.name} label={group.name}>
                {group.programmes.map((item) => <option key={item} value={item}>{item}</option>)}
              </optgroup>
            ))}
          </select>
          <label className="sr-only" htmlFor="course-filter">Filter by course</label>
          <select id="course-filter" value={course} onChange={(event) => setCourse(event.target.value)} className={selectClass}>
            <option value="">All courses</option>
            {Array.from(new Set(tutors.flatMap((tutor) => tutor.courses))).sort().map((code) => <option key={code}>{code}</option>)}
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
          {(query || programme || course || format || availability) && <button type="button" onClick={clearFilters} className="inline-flex h-10 items-center gap-1.5 rounded-md px-3 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"><X className="size-4" aria-hidden="true" /> Clear filters</button>}
          <label className="sr-only" htmlFor="sort-tutors">Sort tutors</label>
          <select id="sort-tutors" value={sort} onChange={(event) => setSort(event.target.value)} className="h-10 rounded-md border bg-background px-3 text-sm">
            <option value="relevance">Best match</option><option value="rating">Top rated</option><option value="price">Lowest rate</option><option value="reviews">Most reviewed</option>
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
                <div className="mt-2 flex flex-wrap gap-1.5">{tutor.courses.map((item) => {
                  const courseName = sampleCourses.find((courseItem) => normalize(courseItem.code) === normalize(item))?.name;
                  return <span key={item} title={courseName} className="rounded-full bg-muted px-2.5 py-1 text-xs">{item}{courseName && <span className="text-muted-foreground"> · {courseName}</span>}</span>;
                })}</div>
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
