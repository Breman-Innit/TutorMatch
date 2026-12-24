"use client";

import { useState, type FormEvent } from "react";
import { Check, Clock3, Video } from "lucide-react";
import { buttonStyles } from "@/components/ui/button";
import type { TutorPreview } from "@/lib/sample-data";

export function TutorBookingPanel({ tutor }: { tutor: TutorPreview }) {
  const [format, setFormat] = useState<TutorPreview["formats"][number]>(tutor.formats[0]);
  const [time, setTime] = useState("");
  const [notice, setNotice] = useState(false);
  const timeOptions = tutor.availability === "Today"
    ? ["Today · 2:00 PM", "Today · 4:30 PM"]
    : ["Tomorrow · 10:00 AM", "Friday · 1:30 PM"];

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setNotice(true);
  };

  return (
    <aside className="h-fit rounded-xl border bg-background p-5 shadow-sm sm:p-6">
      <p className="text-sm text-muted-foreground">Session rate</p>
      <p className="mt-1 text-3xl font-semibold tracking-tight">GH₵{tutor.price}<span className="ml-1 text-sm font-normal text-muted-foreground">/ hour</span></p>
      <p className="mt-2 text-xs text-muted-foreground">You can review the details before confirming a real session.</p>

      <form onSubmit={handleSubmit} className="mt-6">
        <fieldset>
          <legend className="text-sm font-medium">Meeting format</legend>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {tutor.formats.map((item) => (
              <button key={item} type="button" aria-pressed={format === item} onClick={() => { setFormat(item); setNotice(false); }} className={`inline-flex h-10 items-center justify-center gap-2 rounded-md border px-2 text-sm ${format === item ? "border-primary bg-primary/5 text-primary" : "hover:bg-muted"}`}>
                {item === "Online" ? <Video className="size-4" aria-hidden="true" /> : <span className="size-2 rounded-full bg-current" aria-hidden="true" />}{item}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset className="mt-5">
          <legend className="text-sm font-medium">Available times</legend>
          <div className="mt-2 grid gap-2">
            {timeOptions.map((option) => (
              <button key={option} type="button" aria-pressed={time === option} onClick={() => { setTime(option); setNotice(false); }} className={`flex h-10 items-center gap-2 rounded-md border px-3 text-sm ${time === option ? "border-primary bg-primary/5 text-primary" : "hover:bg-muted"}`}>
                <Clock3 className="size-4" aria-hidden="true" />{option}
              </button>
            ))}
          </div>
        </fieldset>

        {notice && <p role="status" className="mt-4 rounded-md border border-primary/25 bg-primary/5 px-3 py-2.5 text-sm leading-relaxed">Your booking preview is ready. No session has been requested or saved.</p>}
        <button type="submit" disabled={!time} className={`${buttonStyles({ size: "lg" })} mt-5 w-full`}>
          <Check className="size-4" aria-hidden="true" /> Request a session
        </button>
      </form>
    </aside>
  );
}
