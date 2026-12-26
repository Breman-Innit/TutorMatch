"use client";

import { useState, type FormEvent } from "react";
import { CalendarClock, CheckCircle2, ClipboardList, Scale, TriangleAlert } from "lucide-react";
import { buttonStyles } from "@/components/ui/button";

type CaseStatus = "Open" | "Under review" | "Review note recorded";
type CaseKind = "Cancellation" | "Rescheduling" | "No-show" | "Dispute";
type ReviewCase = { id: string; kind: CaseKind; booking: string; summary: string; status: CaseStatus };

const initialCases: ReviewCase[] = [
  { id: "case-101", kind: "Cancellation", booking: "B-101", summary: "Sample student cancellation request", status: "Open" },
  { id: "case-102", kind: "Rescheduling", booking: "B-102", summary: "Sample tutor rescheduling request", status: "Open" },
  { id: "case-103", kind: "No-show", booking: "B-103", summary: "Sample student reported a missed session", status: "Open" },
  { id: "case-104", kind: "Dispute", booking: "B-104", summary: "Sample post-session dispute", status: "Open" },
];

const caseIcon = (kind: CaseKind) => kind === "Cancellation" || kind === "Rescheduling" ? CalendarClock : kind === "Dispute" ? Scale : TriangleAlert;

export function AdminBookingDisputePreview() {
  const [cases, setCases] = useState(initialCases);
  const [activeCaseId, setActiveCaseId] = useState<string | null>(null);
  const [note, setNote] = useState("");
  const [notes, setNotes] = useState<Record<string, string>>({});

  const startReview = (caseItem: ReviewCase) => {
    setCases((current) => current.map((item) => item.id === caseItem.id ? { ...item, status: "Under review" } : item));
  };

  const saveNote = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const targetCase = cases.find((item) => item.id === activeCaseId);
    const trimmedNote = note.trim();
    if (!targetCase || !trimmedNote) return;
    setNotes((current) => ({ ...current, [targetCase.id]: trimmedNote }));
    setCases((current) => current.map((item) => item.id === targetCase.id ? { ...item, status: "Review note recorded" } : item));
    setActiveCaseId(null);
    setNote("");
  };

  return (
    <section id="booking-disputes" aria-labelledby="booking-disputes-heading" className="mt-5 scroll-mt-24 rounded-xl border bg-background p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-primary">Interactive UI preview</p>
          <h2 id="booking-disputes-heading" className="mt-1 text-lg font-semibold">Booking and dispute review</h2>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">Review fictional cancellation, rescheduling, no-show, and dispute cases. Notes only update this page.</p>
        </div>
        <span className="rounded-full border bg-muted/40 px-2.5 py-1 text-xs font-medium text-muted-foreground">Sample cases</span>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {cases.map((caseItem) => {
          const Icon = caseIcon(caseItem.kind);
          return <article key={caseItem.id} className="rounded-lg border p-4">
            <div className="flex items-start justify-between gap-2"><span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary"><Icon className="size-4" aria-hidden="true" /></span><span className="rounded-full border bg-muted/40 px-2 py-1 text-[11px] font-medium text-muted-foreground">{caseItem.status}</span></div>
            <p className="mt-3 text-xs font-medium text-primary">{caseItem.kind} - {caseItem.booking}</p>
            <h3 className="mt-1 text-sm font-semibold">{caseItem.summary}</h3>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground">Fictional record. No booking details, evidence, or payment data are attached.</p>
            {caseItem.status === "Open" && <button type="button" onClick={() => startReview(caseItem)} className={buttonStyles({ variant: "outline", size: "md", className: "mt-3 w-full" })}>Start review preview</button>}
            {caseItem.status !== "Open" && activeCaseId !== caseItem.id && <button type="button" onClick={() => { setActiveCaseId(caseItem.id); setNote(notes[caseItem.id] ?? ""); }} className={buttonStyles({ variant: "outline", size: "md", className: "mt-3 w-full" })}>{notes[caseItem.id] ? "Edit review note" : "Add review note"}</button>}
            {activeCaseId === caseItem.id && <form onSubmit={saveNote} className="mt-3">
              <label htmlFor={`review-note-${caseItem.id}`} className="grid gap-1.5 text-xs font-medium">Admin review note
                <textarea id={`review-note-${caseItem.id}`} value={note} onChange={(event) => setNote(event.target.value)} required minLength={3} rows={3} placeholder="Record what was reviewed" className="w-full resize-y rounded-md border bg-background px-2.5 py-2 text-xs font-normal leading-relaxed placeholder:text-muted-foreground" />
              </label>
              <div className="mt-2 flex gap-2"><button type="submit" disabled={!note.trim()} className={buttonStyles({ size: "md", className: "flex-1 px-2" })}>Save note preview</button><button type="button" onClick={() => { setActiveCaseId(null); setNote(""); }} className={buttonStyles({ variant: "outline", size: "md", className: "px-2" })}>Cancel</button></div>
            </form>}
            {notes[caseItem.id] && <p className="mt-3 rounded-md bg-muted/40 p-2 text-xs leading-relaxed"><span className="font-medium">Local note:</span> {notes[caseItem.id]}</p>}
          </article>;
        })}
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-[0.9fr_1.1fr]">
        <section aria-labelledby="completion-confirmation-heading" className="rounded-lg border bg-muted/20 p-4">
          <div className="flex items-center gap-2"><CheckCircle2 className="size-4 text-primary" aria-hidden="true" /><h3 id="completion-confirmation-heading" className="text-sm font-semibold">Session completion</h3></div>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">The sample confirmed session B-100 is waiting on student and tutor completion confirmations. This admin preview does not confirm a session on either party&apos;s behalf.</p>
        </section>
        <section aria-labelledby="policy-boundaries-heading" className="rounded-lg border bg-muted/20 p-4">
          <div className="flex items-center gap-2"><ClipboardList className="size-4 text-primary" aria-hidden="true" /><h3 id="policy-boundaries-heading" className="text-sm font-semibold">Policy boundaries</h3></div>
          <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-muted-foreground">
            <li>Cancellation windows and refund amounts are not set.</li>
            <li>Rescheduling requires both parties and a newly available time.</li>
            <li>Completion deadlines and one-sided confirmation handling are undecided.</li>
            <li>No-show and dispute notes do not trigger payment or payout changes.</li>
          </ul>
        </section>
      </div>
      <p role="status" className="mt-4 text-xs leading-relaxed text-muted-foreground">Review notes and case statuses are local preview state only. No booking, refund, dispute outcome, or payout was changed.</p>
    </section>
  );
}
