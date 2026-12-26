"use client";

import { useState, type FormEvent } from "react";
import { BookOpen, Check, Info } from "lucide-react";
import { buttonStyles } from "@/components/ui/button";

type SuggestionStatus = "Pending" | "Approved" | "Rejected" | "More information required";
type DecisionAction = "reject" | "request-info";

function statusStyles(status: SuggestionStatus) {
  if (status === "Approved") return "border-primary/25 bg-primary/5 text-primary";
  if (status === "Rejected") return "border-rose-500/25 bg-rose-500/5 text-rose-700";
  if (status === "More information required") return "border-amber-500/25 bg-amber-500/5 text-amber-800";
  return "border-border bg-muted/40 text-muted-foreground";
}

export function AdminCatalogueReviewPreview() {
  const [status, setStatus] = useState<SuggestionStatus>("Pending");
  const [action, setAction] = useState<DecisionAction | null>(null);
  const [reason, setReason] = useState("");
  const [activity, setActivity] = useState("");

  const approve = () => {
    setStatus("Approved");
    setActivity("Sample suggestion marked approved. The real catalogue did not change.");
  };

  const submitDecision = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!action || !reason.trim()) return;
    const nextStatus = action === "reject" ? "Rejected" : "More information required";
    setStatus(nextStatus);
    setActivity(`Sample suggestion marked ${nextStatus.toLowerCase()}: ${reason.trim()}. The real catalogue did not change.`);
    setAction(null);
    setReason("");
  };

  return (
    <section id="catalogue-review" aria-labelledby="catalogue-review-heading" className="mt-5 scroll-mt-24 rounded-xl border bg-background p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary"><BookOpen className="size-4" aria-hidden="true" /></span>
          <div><p className="text-xs font-medium text-primary">Interactive UI preview</p><h2 id="catalogue-review-heading" className="mt-1 font-semibold">Sample course suggestion C-001</h2><p className="mt-0.5 text-xs text-muted-foreground">Fictional suggestion - no student record attached</p></div>
        </div>
        <span className={`rounded-full border px-2.5 py-1 text-xs font-medium ${statusStyles(status)}`}>{status}</span>
      </div>

      <dl className="mt-5 grid gap-3 rounded-lg bg-muted/35 p-4 text-sm sm:grid-cols-3">
        <div><dt className="text-xs text-muted-foreground">Course code</dt><dd className="mt-1 font-medium">DEMO 301</dd></div>
        <div><dt className="text-xs text-muted-foreground">Course name</dt><dd className="mt-1 font-medium">Example course title</dd></div>
        <div><dt className="text-xs text-muted-foreground">Programme</dt><dd className="mt-1 font-medium">Sample programme</dd></div>
      </dl>

      <div className="mt-4 flex gap-2 rounded-lg border border-sky-500/20 bg-sky-500/5 p-3 text-sm leading-relaxed text-muted-foreground">
        <Info className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
        <p>Approve, reject, or request more information in this local preview. Approval does not add a real course or change the sample directory.</p>
      </div>

      {action ? <form onSubmit={submitDecision} className="mt-4">
        <label htmlFor="catalogue-decision-reason" className="grid gap-1.5 text-sm font-medium">{action === "reject" ? "Reason for rejection" : "Information to request"}
          <textarea id="catalogue-decision-reason" value={reason} onChange={(event) => setReason(event.target.value)} required minLength={3} rows={3} placeholder="Explain the decision clearly" className="w-full resize-y rounded-md border bg-background px-3 py-2.5 text-sm font-normal leading-relaxed placeholder:text-muted-foreground" />
        </label>
        <div className="mt-3 flex flex-wrap gap-2">
          <button type="submit" disabled={!reason.trim()} className={buttonStyles({ size: "md" })}>Save decision preview</button>
          <button type="button" onClick={() => { setAction(null); setReason(""); }} className={buttonStyles({ variant: "outline", size: "md" })}>Cancel</button>
        </div>
      </form> : <div className="mt-4 flex flex-wrap gap-2">
        <button type="button" disabled={status === "Approved"} onClick={approve} className={buttonStyles({ size: "md" })}><Check className="size-4" aria-hidden="true" />Approve suggestion</button>
        <button type="button" disabled={status === "Approved"} onClick={() => { setAction("request-info"); setReason(""); }} className={buttonStyles({ variant: "outline", size: "md" })}>Request information</button>
        <button type="button" disabled={status === "Approved"} onClick={() => { setAction("reject"); setReason(""); }} className={buttonStyles({ variant: "outline", size: "md" })}>Reject suggestion</button>
      </div>}

      <p role="status" className="mt-3 text-xs text-muted-foreground">{activity || "Decision state is local to this page and resets on refresh."}</p>
    </section>
  );
}
