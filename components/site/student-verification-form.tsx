"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import Link from "next/link";
import { ArrowRight, BadgeCheck, CircleDashed, FileCheck2, MailCheck, ShieldCheck, TriangleAlert, Upload } from "lucide-react";
import { Container } from "@/components/site/container";
import { Input } from "@/components/ui/input";
import { buttonStyles } from "@/components/ui/button";

const fieldClass = "grid gap-1.5 text-sm font-medium";
const selectClass = "h-11 w-full rounded-md border bg-background px-3.5 text-sm text-foreground";

const reviewStates = [
  { title: "Pending", description: "Your details are waiting for an authorised reviewer.", color: "text-muted-foreground" },
  { title: "Under review", description: "A reviewer is checking your student details and ID image.", color: "text-amber-600" },
  { title: "Verified", description: "Your student status is confirmed; booking and tutor applications can be unlocked.", color: "text-primary" },
  { title: "Rejected", description: "The decision includes a reason and next steps where a resubmission is allowed.", color: "text-destructive" },
  { title: "More information required", description: "You can review the request and provide updated information.", color: "text-muted-foreground" },
];

export function StudentVerificationForm() {
  const [fileName, setFileName] = useState("");
  const [previewReady, setPreviewReady] = useState(false);

  const handleFile = (event: ChangeEvent<HTMLInputElement>) => {
    setFileName(event.target.files?.[0]?.name ?? "");
    setPreviewReady(false);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setPreviewReady(true);
  };

  return (
    <section className="py-8 sm:py-12 lg:py-16">
      <Container>
        <div className="mx-auto max-w-5xl">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-primary">Student account</p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">Verify your student status</h1>
            <p className="mt-3 leading-relaxed text-muted-foreground">Email ownership and student identity are separate checks. You can browse tutors before identity verification; booking and tutor applications require verified student status.</p>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-[1.35fr_0.85fr]">
            <div className="rounded-2xl border bg-background p-5 sm:p-8">
              <section className="rounded-xl border bg-muted/25 p-4 sm:p-5" aria-labelledby="email-check-heading">
                <div className="flex items-start gap-3">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary"><MailCheck className="size-5" aria-hidden="true" /></span>
                  <div>
                    <h2 id="email-check-heading" className="font-semibold">Step 1: Confirm your email address</h2>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">In the full flow, TutorMatch sends a confirmation link to the address used at signup. Email confirmation proves you can access that inbox; it does not verify your university identity.</p>
                    <span className="mt-3 inline-flex items-center rounded-full border bg-background px-2.5 py-1 text-xs font-medium text-muted-foreground">Email confirmation preview</span>
                  </div>
                </div>
              </section>

              <form onSubmit={handleSubmit} onChange={() => setPreviewReady(false)}>
                <div className="mt-7 flex flex-wrap items-start justify-between gap-4 border-b pb-5">
                  <div>
                    <h2 className="text-lg font-semibold">Step 2: Submit student details</h2>
                    <p className="mt-1 text-sm text-muted-foreground">Enter the details shown on your university ID.</p>
                  </div>
                  <span className="inline-flex items-center gap-2 rounded-full border bg-muted/50 px-3 py-1.5 text-xs font-medium text-muted-foreground">
                    <span className="size-1.5 rounded-full bg-muted-foreground/60" aria-hidden="true" /> {previewReady ? "Preview ready" : "Not submitted"}
                  </span>
                </div>

                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  <label htmlFor="student-id" className={fieldClass}>Student ID number<Input id="student-id" name="studentId" autoComplete="off" placeholder="Enter your student ID" required /></label>
                  <label htmlFor="university" className={fieldClass}>University
                    <select id="university" name="university" defaultValue="pentecost" className={selectClass} required>
                      <option value="pentecost">Pentecost University</option>
                    </select>
                  </label>
                  <label htmlFor="programme" className={fieldClass}>Programme<Input id="programme" name="programme" placeholder="e.g. BSc Computer Science" required /></label>
                  <label htmlFor="academic-level" className={fieldClass}>Academic level
                    <select id="academic-level" name="academicLevel" defaultValue="" className={selectClass} required>
                      <option value="" disabled>Select your level</option>
                      <option>Level 100</option><option>Level 200</option><option>Level 300</option><option>Level 400</option>
                    </select>
                  </label>
                  <label htmlFor="id-card" className={`${fieldClass} sm:col-span-2`}>
                    Student ID card image
                    <span className="relative flex min-h-24 cursor-pointer items-center gap-4 rounded-lg border border-dashed px-4 py-4 text-muted-foreground transition-colors hover:border-primary hover:bg-muted/50 focus-within:border-primary focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2">
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary"><Upload className="size-5" aria-hidden="true" /></span>
                      <span className="min-w-0"><span className="block truncate text-sm font-medium text-foreground">{fileName || "Choose a photo or scan"}</span><span className="mt-1 block text-xs font-normal">JPG or PNG</span></span>
                      <input id="id-card" name="idCard" type="file" accept="image/jpeg,image/png" required onChange={handleFile} className="absolute inset-0 cursor-pointer opacity-0" aria-label="Choose student ID card image" />
                    </span>
                  </label>
                </div>

                <div className="mt-5 flex gap-3 rounded-lg bg-muted/50 p-4">
                  <ShieldCheck className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
                  <p className="text-xs leading-relaxed text-muted-foreground">A real submission must keep your ID image private and limit access to authorised reviewers. This preview does not upload or store the file.</p>
                </div>

                {previewReady && <div role="status" className="mt-5 rounded-lg border border-primary/25 bg-primary/5 px-4 py-3 text-sm leading-relaxed">
                  <p className="font-medium">Student verification preview ready</p>
                  <p className="mt-1 text-muted-foreground">Nothing was submitted or saved. In the real review flow, a submission would begin as Pending and its status would change after administrator review.</p>
                  <Link href="/tutors" className="mt-3 inline-flex items-center gap-1.5 font-medium text-primary underline underline-offset-4">Browse tutors<ArrowRight className="size-4" aria-hidden="true" /></Link>
                </div>}

                <button type="submit" className={`${buttonStyles({ size: "lg" })} mt-6 w-full sm:w-auto`}>
                  Preview verification submission <ArrowRight className="size-4" aria-hidden="true" />
                </button>
              </form>
            </div>

            <aside className="rounded-2xl border bg-muted/25 p-5 sm:p-7">
              <div className="flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-full bg-primary/10 text-primary"><FileCheck2 className="size-5" aria-hidden="true" /></span>
                <div><h2 className="font-semibold">Possible review statuses</h2><p className="mt-0.5 text-xs text-muted-foreground">Example states in the verification process</p></div>
              </div>
              <ol className="mt-6 space-y-5">
                {reviewStates.map((state, index) => {
                  const Icon = index === 2 ? BadgeCheck : index === 3 || index === 4 ? TriangleAlert : CircleDashed;
                  return (
                    <li key={state.title} className="relative flex gap-3">
                      {index < reviewStates.length - 1 && <span className="absolute left-[11px] top-7 h-[calc(100%+0.5rem)] w-px bg-border" aria-hidden="true" />}
                      <span className={`relative z-10 flex size-6 shrink-0 items-center justify-center rounded-full border bg-background ${state.color}`}><Icon className="size-3.5" aria-hidden="true" /></span>
                      <div className="pb-1"><h3 className="text-sm font-medium">{state.title}</h3><p className="mt-1 text-xs leading-relaxed text-muted-foreground">{state.description}</p></div>
                    </li>
                  );
                })}
              </ol>
              <div className="mt-6 border-t pt-5">
                <p className="text-xs leading-relaxed text-muted-foreground">Verification unlocks booking and tutor applications. It does not limit browsing the tutor directory.</p>
              </div>
            </aside>
          </div>
        </div>
      </Container>
    </section>
  );
}
