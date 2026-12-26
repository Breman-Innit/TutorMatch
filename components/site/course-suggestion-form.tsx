"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, Plus } from "lucide-react";
import { Input } from "@/components/ui/input";
import { buttonStyles } from "@/components/ui/button";
import { pentecostProgrammeGroups } from "@/lib/programmes";

export function CourseSuggestionForm() {
  const [open, setOpen] = useState(false);
  const [previewReady, setPreviewReady] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setPreviewReady(true);
  };

  return (
    <div className="rounded-xl border bg-background p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-sm font-semibold">Can&apos;t find a course?</h2>
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">Suggest it for administrator review. This preview will not send or save a suggestion.</p>
        </div>
        <button type="button" aria-expanded={open} aria-controls="course-suggestion-form" onClick={() => { setOpen((current) => !current); setPreviewReady(false); }} className={buttonStyles({ variant: "outline", size: "md" })}>
          <Plus className="size-4" aria-hidden="true" />{open ? "Close suggestion" : "Suggest a course"}
        </button>
      </div>

      {open && <form id="course-suggestion-form" onSubmit={handleSubmit} onChange={() => setPreviewReady(false)} className="mt-4 grid gap-3 border-t pt-4 sm:grid-cols-2">
        <label htmlFor="suggested-course-code" className="grid gap-1.5 text-sm font-medium">Course code
          <Input id="suggested-course-code" name="courseCode" required placeholder="e.g. ACCT 201" />
        </label>
        <label htmlFor="suggested-course-name" className="grid gap-1.5 text-sm font-medium">Course name
          <Input id="suggested-course-name" name="courseName" required placeholder="Enter the course name" />
        </label>
        <label htmlFor="suggested-course-programme" className="grid gap-1.5 text-sm font-medium sm:col-span-2">Related programme <span className="font-normal text-muted-foreground">(optional)</span>
          <select id="suggested-course-programme" name="programme" defaultValue="" className="h-11 w-full rounded-md border bg-background px-3.5 text-sm text-foreground">
            <option value="">Choose a programme if known</option>
            {pentecostProgrammeGroups.map((group) => <optgroup key={group.name} label={group.name}>{group.programmes.map((programme) => <option key={programme}>{programme}</option>)}</optgroup>)}
          </select>
        </label>
        <div className="flex flex-wrap items-center gap-3 sm:col-span-2">
          <button type="submit" className={buttonStyles({ size: "md" })}>Preview suggestion <ArrowRight className="size-4" aria-hidden="true" /></button>
          <span className="text-xs text-muted-foreground">An administrator would review it before it appears in the course catalogue.</span>
        </div>
        {previewReady && <p role="status" className="rounded-lg border border-primary/25 bg-primary/5 px-3 py-2.5 text-sm leading-relaxed sm:col-span-2">Suggestion preview ready. Nothing was sent or added to the catalogue.</p>}
      </form>}
    </div>
  );
}
