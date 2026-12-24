"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, BadgeCheck, BookOpen, Check, CheckCircle2, Clock3, Eye, EyeOff, FileCheck2, Upload, Video, MapPin } from "lucide-react";
import { buttonStyles } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { sampleCourses } from "@/lib/sample-data";
import { pentecostProgrammeGroups } from "@/lib/programmes";

const steps = ["Account", "Tutor profile", "Courses", "Rate & availability", "Results", "Review"];
const weekdays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const formats = ["Online", "In person"] as const;
const gradeOptions = ["A", "B+", "B", "C+", "C", "Other"];
const selectClass = "h-11 w-full rounded-md border bg-background px-3.5 text-sm text-foreground";
const fieldClass = "grid gap-1.5 text-sm font-medium";

type TutorCourse = (typeof sampleCourses)[number];

export function TutorApplicationWizard() {
  const [step, setStep] = useState(0);
  const [complete, setComplete] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [studentId, setStudentId] = useState("");
  const [studentIdFile, setStudentIdFile] = useState("");
  const [programme, setProgramme] = useState("");
  const [level, setLevel] = useState("");
  const [bio, setBio] = useState("");
  const [selectedCourses, setSelectedCourses] = useState<string[]>([]);
  const [rate, setRate] = useState("40");
  const [selectedFormats, setSelectedFormats] = useState<Array<(typeof formats)[number]>>(["Online"]);
  const [selectedDays, setSelectedDays] = useState<string[]>([]);
  const [availability, setAvailability] = useState("Afternoons · 12:00 PM–4:00 PM");
  const [grades, setGrades] = useState<Record<string, string>>({});
  const [resultsFile, setResultsFile] = useState("");

  const courses = sampleCourses;
  const accountReady = Boolean(name.trim().length >= 2 && email.includes("@") && password.length >= 8 && password === confirmPassword && studentId.trim() && studentIdFile && programme && level);
  const profileReady = bio.trim().length >= 20;
  const coursesReady = selectedCourses.length > 0;
  const scheduleReady = Number(rate) > 0 && selectedFormats.length > 0 && selectedDays.length > 0;
  const resultsReady = Boolean(resultsFile) && selectedCourses.every((code) => Boolean(grades[code]));
  const canContinue = [accountReady, profileReady, coursesReady, scheduleReady, resultsReady, true][step];

  const toggleCourse = (course: TutorCourse) => {
    if (selectedCourses.includes(course.code)) {
      setSelectedCourses((current) => current.filter((code) => code !== course.code));
    } else {
      setGrades((currentGrades) => ({ ...currentGrades, [course.code]: currentGrades[course.code] ?? "" }));
      setSelectedCourses((current) => [...current, course.code]);
    }
  };

  const toggleFormat = (format: (typeof formats)[number]) => {
    setSelectedFormats((current) => current.includes(format) ? current.filter((item) => item !== format) : [...current, format]);
  };

  const toggleDay = (day: string) => {
    setSelectedDays((current) => current.includes(day) ? current.filter((item) => item !== day) : [...current, day]);
  };

  const handleFile = (event: ChangeEvent<HTMLInputElement>) => setResultsFile(event.target.files?.[0]?.name ?? "");
  const handleStudentIdFile = (event: ChangeEvent<HTMLInputElement>) => setStudentIdFile(event.target.files?.[0]?.name ?? "");
  const selectedCourseDetails = selectedCourses.map((code) => courses.find((course) => course.code === code)).filter((course): course is TutorCourse => Boolean(course));

  const handleNext = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!canContinue) return;
    if (step === steps.length - 1) setComplete(true);
    else setStep((current) => current + 1);
  };

  if (complete) {
    return (
      <section aria-live="polite" className="rounded-2xl border bg-background p-6 text-center shadow-sm sm:p-10">
        <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-primary/10 text-primary"><CheckCircle2 className="size-7" aria-hidden="true" /></span>
        <h2 className="mt-5 text-2xl font-semibold tracking-tight">Application preview complete</h2>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">Your tutor application is ready to submit. This preview has not been sent or saved.</p>
        <div className="mx-auto mt-6 max-w-md rounded-xl border bg-muted/25 p-4 text-left text-sm">
          <p className="font-medium">{name}</p>
          <p className="mt-1 text-muted-foreground">{selectedCourseDetails.length} {selectedCourseDetails.length === 1 ? "course" : "courses"} · GH₵{rate}/hour</p>
          <p className="mt-1 text-muted-foreground">{selectedDays.length} available {selectedDays.length === 1 ? "day" : "days"} each week</p>
        </div>
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <button type="button" onClick={() => setComplete(false)} className={buttonStyles({ variant: "outline", size: "lg" })}>Back to application</button>
          <Link href="/" className={buttonStyles({ size: "lg" })}>Return to TutorMatch</Link>
        </div>
      </section>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border bg-background shadow-sm">
      <div className="border-b px-5 py-5 sm:px-8 sm:py-6">
        <ol aria-label="Tutor account and application progress" className="grid grid-cols-6 gap-2">
          {steps.map((label, index) => {
            const active = index === step;
            const passed = index < step;
            return <li key={label} aria-current={active ? "step" : undefined} className={`border-t-2 pt-2 ${active ? "border-primary text-foreground" : passed ? "border-primary/50 text-muted-foreground" : "border-muted text-muted-foreground"}`}>
              <span className="flex items-center gap-1.5 text-[11px] font-medium sm:text-xs">
                <span className="flex size-5 shrink-0 items-center justify-center rounded-full border text-[10px]">{passed ? <Check className="size-3" aria-hidden="true" /> : index + 1}</span>
                <span className="hidden sm:inline">{label}</span>
              </span>
            </li>;
          })}
        </ol>
        <p className="mt-4 text-xs font-medium text-primary">Step {step + 1} of {steps.length}</p>
        <h2 className="mt-1 text-xl font-semibold tracking-tight sm:text-2xl">{steps[step]}</h2>
      </div>

      <form onSubmit={handleNext}>
        <div className="min-h-[380px] px-5 py-6 sm:px-8 sm:py-8">
          {step === 0 && <div>
            <p className="text-sm leading-relaxed text-muted-foreground">Create your Pentecost University tutor account. These details also help reviewers verify your student status.</p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <label className={fieldClass} htmlFor="tutor-name">Full name<Input id="tutor-name" value={name} onChange={(event) => setName(event.target.value)} autoComplete="name" placeholder="Your name as it appears on your results" required /></label>
              <label className={fieldClass} htmlFor="tutor-email">Email address<Input id="tutor-email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} autoComplete="email" placeholder="you@example.com" required /></label>
              <label className={fieldClass} htmlFor="tutor-password">Password
                <span className="relative block"><Input id="tutor-password" type={showPassword ? "text" : "password"} value={password} onChange={(event) => setPassword(event.target.value)} autoComplete="new-password" minLength={8} placeholder="At least 8 characters" required className="pr-12" /><button type="button" onClick={() => setShowPassword((visible) => !visible)} aria-label={showPassword ? "Hide password" : "Show password"} className="absolute inset-y-0 right-0 flex w-11 items-center justify-center text-muted-foreground hover:text-foreground"><Eye className={showPassword ? "hidden" : "size-4"} aria-hidden="true" /><EyeOff className={showPassword ? "size-4" : "hidden"} aria-hidden="true" /></button></span>
              </label>
              <label className={fieldClass} htmlFor="tutor-confirm-password">Confirm password
                <span className="relative block"><Input id="tutor-confirm-password" type={showConfirmPassword ? "text" : "password"} value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} autoComplete="new-password" minLength={8} placeholder="Enter your password again" required className="pr-12" /><button type="button" onClick={() => setShowConfirmPassword((visible) => !visible)} aria-label={showConfirmPassword ? "Hide password confirmation" : "Show password confirmation"} className="absolute inset-y-0 right-0 flex w-11 items-center justify-center text-muted-foreground hover:text-foreground"><Eye className={showConfirmPassword ? "hidden" : "size-4"} aria-hidden="true" /><EyeOff className={showConfirmPassword ? "size-4" : "hidden"} aria-hidden="true" /></button></span>
              </label>
              <label className={fieldClass} htmlFor="tutor-student-id">Student ID number<Input id="tutor-student-id" value={studentId} onChange={(event) => setStudentId(event.target.value)} autoComplete="off" placeholder="Your university ID" required /></label>
              <label className={fieldClass} htmlFor="tutor-programme">Programme
                <select id="tutor-programme" value={programme} onChange={(event) => setProgramme(event.target.value)} className={selectClass} required>
                  <option value="" disabled>Select your programme</option>
                  {pentecostProgrammeGroups.map((group) => <optgroup key={group.name} label={group.name}>{group.programmes.map((item) => <option key={item}>{item}</option>)}</optgroup>)}
                </select>
              </label>
              <label className={fieldClass} htmlFor="tutor-level">Current level
                <select id="tutor-level" value={level} onChange={(event) => setLevel(event.target.value)} className={selectClass} required>
                  <option value="" disabled>Select your level</option><option>Level 100</option><option>Level 200</option><option>Level 300</option><option>Level 400</option><option>Postgraduate</option>
                </select>
              </label>
              <label className={`${fieldClass} sm:col-span-2`} htmlFor="tutor-student-id-card">Student ID card
                <span className="relative flex min-h-20 cursor-pointer items-center gap-3 rounded-md border border-dashed px-4 py-3 text-muted-foreground transition-colors hover:border-primary hover:bg-muted/50"><Upload className="size-5 shrink-0 text-primary" aria-hidden="true" /><span className="min-w-0"><span className="block truncate text-sm font-medium text-foreground">{studentIdFile || "Choose an image to attach"}</span><span className="mt-0.5 block text-xs font-normal">JPG or PNG</span></span><input id="tutor-student-id-card" type="file" accept="image/jpeg,image/png" onChange={handleStudentIdFile} required className="absolute inset-0 cursor-pointer opacity-0" aria-label="Choose student ID card image" /></span>
              </label>
              {!accountReady && <p className="text-xs text-muted-foreground sm:col-span-2">Complete your account details, use a valid email, and make sure both passwords match.</p>}
            </div>
          </div>}

          {step === 1 && <div className="max-w-2xl">
            <div className="rounded-xl border bg-muted/25 p-4 text-sm"><p className="font-medium">{name} · {programme}</p><p className="mt-1 text-xs text-muted-foreground">{level} · {email}</p></div>
            <label className={`${fieldClass} mt-5`} htmlFor="tutor-bio">Short introduction
              <textarea id="tutor-bio" value={bio} onChange={(event) => setBio(event.target.value)} minLength={20} maxLength={400} rows={5} required placeholder="Tell students how you explain difficult topics and what they can expect in a session." className="w-full resize-y rounded-md border bg-background px-3.5 py-3 text-sm font-normal leading-relaxed placeholder:text-muted-foreground" />
              <span className="text-xs font-normal text-muted-foreground">At least 20 characters · {bio.length}/400</span>
            </label>
            {!profileReady && <p className="mt-3 text-xs text-muted-foreground">Write at least 20 characters so students can get a feel for how you teach.</p>}
          </div>}

          {step === 2 && <div>
            <p className="text-sm leading-relaxed text-muted-foreground">Choose the courses you’ve passed and feel ready to teach. You’ll add your result for each course next.</p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {courses.map((course) => {
                const checked = selectedCourses.includes(course.code);
                return <button key={course.code} type="button" aria-pressed={checked} onClick={() => toggleCourse(course)} className={`flex min-h-20 items-start gap-3 rounded-xl border p-4 text-left transition-colors ${checked ? "border-primary bg-primary/5" : "hover:bg-muted/50"}`}>
                  <span className={`mt-0.5 flex size-5 shrink-0 items-center justify-center rounded border ${checked ? "border-primary bg-primary text-primary-foreground" : "bg-background"}`}>{checked && <Check className="size-3.5" aria-hidden="true" />}</span>
                  <span className="min-w-0"><span className="flex items-center gap-2 text-sm font-medium"><BookOpen className="size-4 text-primary" aria-hidden="true" />{course.code}</span><span className="mt-1 block text-sm text-muted-foreground">{course.name}</span></span>
                </button>;
              })}
            </div>
            <p className="mt-4 text-xs text-muted-foreground">Selected: {selectedCourses.length} {selectedCourses.length === 1 ? "course" : "courses"}</p>
            {!coursesReady && <p className="mt-2 text-xs text-amber-700">Choose at least one course to continue.</p>}
          </div>}

          {step === 3 && <div className="grid gap-7 lg:grid-cols-2">
            <div>
              <label className={fieldClass} htmlFor="tutor-rate">Your tutoring rate
                <span className="relative block"><span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-sm text-muted-foreground">GH₵</span><Input id="tutor-rate" type="number" min="1" max="1000" step="1" value={rate} onChange={(event) => setRate(event.target.value)} className="pl-12" required /></span>
                <span className="text-xs font-normal text-muted-foreground">Per hour. Students will see this before booking.</span>
              </label>
              <fieldset className="mt-6">
                <legend className="text-sm font-medium">How can you meet students?</legend>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  {formats.map((format) => {
                    const checked = selectedFormats.includes(format);
                    return <button key={format} type="button" aria-pressed={checked} onClick={() => toggleFormat(format)} className={`inline-flex h-11 items-center justify-center gap-2 rounded-md border text-sm ${checked ? "border-primary bg-primary/5 text-primary" : "hover:bg-muted"}`}>{format === "Online" ? <Video className="size-4" aria-hidden="true" /> : <MapPin className="size-4" aria-hidden="true" />}{format}</button>;
                  })}
                </div>
              </fieldset>
            </div>
            <fieldset>
              <legend className="text-sm font-medium">Weekly availability</legend>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">Choose days and a typical time window. You can update these later.</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {weekdays.map((day) => {
                  const checked = selectedDays.includes(day);
                  return <button key={day} type="button" aria-pressed={checked} onClick={() => toggleDay(day)} className={`rounded-full border px-3 py-2 text-xs font-medium ${checked ? "border-primary bg-primary text-primary-foreground" : "hover:bg-muted"}`}>{day.slice(0, 3)}</button>;
                })}
              </div>
              <label className={`${fieldClass} mt-5`} htmlFor="availability-window">Typical time window
                <select id="availability-window" value={availability} onChange={(event) => setAvailability(event.target.value)} className={selectClass}>
                  <option>Morning · 8:00 AM–12:00 PM</option><option>Afternoons · 12:00 PM–4:00 PM</option><option>Evenings · 4:00 PM–8:00 PM</option><option>Flexible · arrange with student</option>
                </select>
              </label>
              {!scheduleReady && <p className="mt-3 text-xs text-muted-foreground">Add a rate, choose a meeting format, and select at least one day.</p>}
            </fieldset>
          </div>}

          {step === 4 && <div className="max-w-2xl">
            <div className="flex gap-3 rounded-xl border border-primary/20 bg-primary/5 p-4">
              <FileCheck2 className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
              <p className="text-sm leading-relaxed">Add your academic results and enter the grade you earned in each selected course. These help reviewers check your course requests.</p>
            </div>
            <div className="mt-5 divide-y border-y">
              {selectedCourseDetails.map((course) => <label key={course.code} className="flex flex-wrap items-center justify-between gap-3 py-3.5 text-sm">
                <span><span className="block font-medium">{course.code}</span><span className="mt-0.5 block text-xs text-muted-foreground">{course.name}</span></span>
                <select aria-label={`Grade for ${course.code}`} value={grades[course.code] ?? ""} onChange={(event) => setGrades((current) => ({ ...current, [course.code]: event.target.value }))} className="h-10 min-w-32 rounded-md border bg-background px-3 text-sm">
                  <option value="" disabled>Select grade</option>{gradeOptions.map((grade) => <option key={grade}>{grade}</option>)}
                </select>
              </label>)}
            </div>
            <label className={`${fieldClass} mt-5`} htmlFor="results-upload">Academic results document
              <span className="relative flex min-h-24 cursor-pointer items-center gap-4 rounded-lg border border-dashed px-4 py-4 text-muted-foreground transition-colors hover:border-primary hover:bg-muted/50">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary"><Upload className="size-5" aria-hidden="true" /></span>
                <span className="min-w-0"><span className="block truncate text-sm font-medium text-foreground">{resultsFile || "Choose a transcript or results file"}</span><span className="mt-1 block text-xs font-normal">PDF, JPG, or PNG · One file covering your selected courses</span></span>
                <input id="results-upload" type="file" accept="application/pdf,image/jpeg,image/png" onChange={handleFile} className="absolute inset-0 cursor-pointer opacity-0" aria-label="Choose academic results document" />
              </span>
            </label>
            {!resultsReady && <p className="mt-3 text-xs text-muted-foreground">Select a grade for each course and attach your results document to continue.</p>}
          </div>}

          {step === 5 && <div className="grid gap-5 lg:grid-cols-2">
            <section className="rounded-xl border p-4 sm:p-5">
              <div className="flex items-center gap-2"><BadgeCheck className="size-4 text-primary" aria-hidden="true" /><h3 className="font-semibold">Tutor account and profile</h3></div>
              <dl className="mt-4 space-y-3 text-sm">
                <div><dt className="text-xs text-muted-foreground">Name</dt><dd className="mt-0.5 font-medium">{name}</dd></div>
                <div><dt className="text-xs text-muted-foreground">Email</dt><dd className="mt-0.5 font-medium">{email}</dd></div>
                <div><dt className="text-xs text-muted-foreground">Programme · level</dt><dd className="mt-0.5 font-medium">{programme} · {level}</dd></div>
                <div><dt className="text-xs text-muted-foreground">Student ID</dt><dd className="mt-0.5 font-medium">••••{studentId.slice(-4)}</dd></div>
                <div><dt className="text-xs text-muted-foreground">Student ID card</dt><dd className="mt-0.5 font-medium">{studentIdFile}</dd></div>
                <div><dt className="text-xs text-muted-foreground">Introduction</dt><dd className="mt-0.5 leading-relaxed">{bio}</dd></div>
              </dl>
            </section>
            <section className="rounded-xl border p-4 sm:p-5">
              <div className="flex items-center gap-2"><BookOpen className="size-4 text-primary" aria-hidden="true" /><h3 className="font-semibold">Courses and results</h3></div>
              <ul className="mt-4 divide-y text-sm">{selectedCourseDetails.map((course) => <li key={course.code} className="flex justify-between gap-3 py-2.5"><span><span className="block font-medium">{course.code}</span><span className="text-xs text-muted-foreground">{course.name}</span></span><span className="shrink-0">Grade {grades[course.code]}</span></li>)}</ul>
              <p className="mt-3 flex items-center gap-2 border-t pt-3 text-xs text-muted-foreground"><FileCheck2 className="size-4 text-primary" aria-hidden="true" />{resultsFile}</p>
            </section>
            <section className="rounded-xl border p-4 sm:col-span-2 sm:p-5">
              <div className="flex items-center gap-2"><Clock3 className="size-4 text-primary" aria-hidden="true" /><h3 className="font-semibold">Rate and availability</h3></div>
              <dl className="mt-4 grid gap-4 text-sm sm:grid-cols-3">
                <div><dt className="text-xs text-muted-foreground">Rate</dt><dd className="mt-1 font-medium">GH₵{rate} / hour</dd></div>
                <div><dt className="text-xs text-muted-foreground">Meeting format</dt><dd className="mt-1 font-medium">{selectedFormats.join(" and ")}</dd></div>
                <div><dt className="text-xs text-muted-foreground">Days</dt><dd className="mt-1 font-medium">{selectedDays.join(", ")}</dd></div>
                <div className="sm:col-span-3"><dt className="text-xs text-muted-foreground">Typical time</dt><dd className="mt-1 font-medium">{availability}</dd></div>
              </dl>
            </section>
          </div>}
        </div>

        <div className="flex flex-col-reverse gap-3 border-t bg-muted/15 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          {step > 0 ? <button type="button" onClick={() => setStep((current) => current - 1)} className={buttonStyles({ variant: "outline", size: "lg" })}><ArrowLeft className="size-4" aria-hidden="true" />Back</button> : <span className="text-xs text-muted-foreground">Your progress stays on this page while you work.</span>}
          <button type="submit" disabled={!canContinue} className={buttonStyles({ size: "lg" })}>
            {step === steps.length - 1 ? "Finish application preview" : "Continue"}<ArrowRight className="size-4" aria-hidden="true" />
          </button>
        </div>
      </form>
    </div>
  );
}
