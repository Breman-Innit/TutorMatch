"use client";

import { useState, type FormEvent } from "react";
import { ArrowLeft, ArrowRight, BookOpen, CalendarDays, Check, CheckCircle2, Clock3, MapPin, Video } from "lucide-react";
import { buttonStyles } from "@/components/ui/button";
import { sampleCourses, type TutorPreview } from "@/lib/sample-data";

type BookingStep = "details" | "review" | "confirmed";
const durations = [1, 1.5, 2];

export function TutorBookingPanel({ tutor }: { tutor: TutorPreview }) {
  const [course, setCourse] = useState(tutor.courses[0] ?? "");
  const [format, setFormat] = useState<TutorPreview["formats"][number]>(tutor.formats[0]);
  const [duration, setDuration] = useState(1);
  const [time, setTime] = useState("");
  const [step, setStep] = useState<BookingStep>("details");
  const timeOptions = tutor.availability === "Today"
    ? ["Today · 2:00 PM", "Today · 4:30 PM"]
    : ["Tomorrow · 10:00 AM", "Friday · 1:30 PM"];
  const courseName = sampleCourses.find((item) => item.code === course)?.name;
  const total = tutor.price * duration;

  const reviewBooking = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStep("review");
  };

  const stepNumber = step === "details" ? 1 : step === "review" ? 2 : 3;

  return (
    <aside className="h-fit rounded-xl border bg-background p-5 shadow-sm sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm text-muted-foreground">Session rate</p>
          <p className="mt-1 text-3xl font-semibold tracking-tight">GH₵{tutor.price}<span className="ml-1 text-sm font-normal text-muted-foreground">/ hour</span></p>
        </div>
        {step !== "details" && <button type="button" onClick={() => setStep("details")} className="rounded-md px-2 py-1 text-xs font-medium text-primary hover:bg-primary/5">Edit</button>}
      </div>

      <ol aria-label="Booking steps" className="mt-5 grid grid-cols-3 gap-2">
        {["Details", "Review", "Preview"].map((label, index) => {
          const number = index + 1;
          const active = number === stepNumber;
          const complete = number < stepNumber;
          return <li key={label} aria-current={active ? "step" : undefined} className={`border-t-2 pt-2 text-xs ${active ? "border-primary font-medium text-foreground" : complete ? "border-primary/45 text-muted-foreground" : "border-muted text-muted-foreground"}`}>
            <span className="mr-1.5">{complete ? "✓" : `0${number}`}</span>{label}
          </li>;
        })}
      </ol>

      {step === "details" && (
        <form onSubmit={reviewBooking} className="mt-6">
          <fieldset>
            <legend className="text-sm font-medium">What course do you need help with?</legend>
            <div className="mt-2 grid gap-2">
              {tutor.courses.map((item) => {
                const name = sampleCourses.find((courseItem) => courseItem.code === item)?.name;
                return <button key={item} type="button" aria-pressed={course === item} onClick={() => setCourse(item)} className={`flex min-h-12 items-center gap-2 rounded-md border px-3 py-2 text-left text-sm ${course === item ? "border-primary bg-primary/5 text-primary" : "hover:bg-muted"}`}>
                  <BookOpen className="size-4 shrink-0" aria-hidden="true" />
                  <span><span className="block font-medium">{item}</span>{name && <span className="mt-0.5 block text-xs text-muted-foreground">{name}</span>}</span>
                  {course === item && <Check className="ml-auto size-4 shrink-0" aria-hidden="true" />}
                </button>;
              })}
            </div>
          </fieldset>

          <fieldset className="mt-5">
            <legend className="text-sm font-medium">Meeting format</legend>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {tutor.formats.map((item) => (
                <button key={item} type="button" aria-pressed={format === item} onClick={() => setFormat(item)} className={`inline-flex h-10 items-center justify-center gap-2 rounded-md border px-2 text-sm ${format === item ? "border-primary bg-primary/5 text-primary" : "hover:bg-muted"}`}>
                  {item === "Online" ? <Video className="size-4" aria-hidden="true" /> : <MapPin className="size-4" aria-hidden="true" />}{item}
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset className="mt-5">
            <legend className="text-sm font-medium">Session length</legend>
            <div className="mt-2 grid grid-cols-3 gap-2">
              {durations.map((item) => <button key={item} type="button" aria-pressed={duration === item} onClick={() => setDuration(item)} className={`h-10 rounded-md border text-sm ${duration === item ? "border-primary bg-primary/5 font-medium text-primary" : "hover:bg-muted"}`}>{item} {item === 1 ? "hour" : "hours"}</button>)}
            </div>
          </fieldset>

          <fieldset className="mt-5">
            <legend className="text-sm font-medium">Choose a time</legend>
            <div className="mt-2 grid gap-2">
              {timeOptions.map((option) => (
                <button key={option} type="button" aria-pressed={time === option} onClick={() => setTime(option)} className={`flex h-10 items-center gap-2 rounded-md border px-3 text-sm ${time === option ? "border-primary bg-primary/5 text-primary" : "hover:bg-muted"}`}>
                  <Clock3 className="size-4" aria-hidden="true" />{option}
                </button>
              ))}
            </div>
          </fieldset>

          <div className="mt-5 flex items-center justify-between border-t pt-4 text-sm">
            <span className="text-muted-foreground">Estimated total</span><span className="font-semibold">GH₵{total}</span>
          </div>
          <button type="submit" disabled={!course || !time} className={`${buttonStyles({ size: "lg" })} mt-4 w-full`}>
            Review booking <ArrowRight className="size-4" aria-hidden="true" />
          </button>
        </form>
      )}

      {step === "review" && (
        <div className="mt-6">
          <h2 className="text-base font-semibold">Review your session</h2>
          <p className="mt-1 text-sm text-muted-foreground">Check the details and estimated cost before continuing.</p>
          <dl className="mt-5 divide-y border-y text-sm">
            <div className="flex justify-between gap-4 py-3"><dt className="text-muted-foreground">Tutor</dt><dd className="text-right font-medium">{tutor.name}</dd></div>
            <div className="flex justify-between gap-4 py-3"><dt className="text-muted-foreground">Course</dt><dd className="max-w-[65%] text-right font-medium">{course}{courseName && <span className="mt-0.5 block text-xs font-normal text-muted-foreground">{courseName}</span>}</dd></div>
            <div className="flex justify-between gap-4 py-3"><dt className="text-muted-foreground">Format</dt><dd className="text-right font-medium">{format}</dd></div>
            <div className="flex justify-between gap-4 py-3"><dt className="text-muted-foreground">Time</dt><dd className="text-right font-medium">{time}</dd></div>
            <div className="flex justify-between gap-4 py-3"><dt className="text-muted-foreground">Length</dt><dd className="text-right font-medium">{duration} {duration === 1 ? "hour" : "hours"}</dd></div>
            <div className="flex justify-between gap-4 py-3"><dt className="text-muted-foreground">Rate</dt><dd className="text-right font-medium">GH₵{tutor.price} / hour</dd></div>
          </dl>
          <div className="mt-4 flex items-center justify-between text-base"><span className="font-medium">Estimated total</span><span className="text-xl font-semibold">GH₵{total}</span></div>
          <button type="button" onClick={() => setStep("confirmed")} className={`${buttonStyles({ size: "lg" })} mt-5 w-full`}>
            Continue to confirmation <ArrowRight className="size-4" aria-hidden="true" />
          </button>
          <button type="button" onClick={() => setStep("details")} className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-md px-4 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">
            <ArrowLeft className="size-4" aria-hidden="true" /> Edit session details
          </button>
        </div>
      )}

      {step === "confirmed" && (
        <div className="mt-8 text-center">
          <span className="mx-auto flex size-12 items-center justify-center rounded-full bg-primary/10 text-primary"><CheckCircle2 className="size-6" aria-hidden="true" /></span>
          <h2 className="mt-4 text-lg font-semibold">Booking preview ready</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">Your {duration}-hour {course} session with {tutor.name} is ready to review. No session has been requested or saved.</p>
          <div className="mt-5 rounded-lg bg-muted/60 px-4 py-3 text-left text-sm">
            <p className="flex items-center gap-2"><CalendarDays className="size-4 text-primary" aria-hidden="true" />{time}</p>
            <p className="mt-2 flex items-center gap-2">{format === "Online" ? <Video className="size-4 text-primary" aria-hidden="true" /> : <MapPin className="size-4 text-primary" aria-hidden="true" />}{format} · GH₵{total}</p>
          </div>
          <button type="button" onClick={() => setStep("details")} className="mt-5 text-sm font-medium text-primary underline underline-offset-4">Edit booking details</button>
        </div>
      )}
    </aside>
  );
}
