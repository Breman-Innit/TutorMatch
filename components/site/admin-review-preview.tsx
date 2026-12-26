"use client";

import { useState, type FormEvent } from "react";
import { BadgeCheck, FileCheck2, ShieldAlert } from "lucide-react";
import { buttonStyles } from "@/components/ui/button";

type VerificationStatus = "Pending" | "Under review" | "Verified" | "Rejected" | "More information required";
type CourseStatus = "Pending" | "Approved" | "Rejected" | "More information required";
type ReviewAction = "reject" | "request-info";

const sampleCourses = ["ACCT 201", "STAT 210", "ECON 101"];

function statusStyles(status: string) {
  if (status === "Verified" || status === "Approved") return "border-primary/25 bg-primary/5 text-primary";
  if (status === "Rejected") return "border-rose-500/25 bg-rose-500/5 text-rose-700";
  if (status === "More information required") return "border-amber-500/25 bg-amber-500/5 text-amber-800";
  return "border-border bg-muted/40 text-muted-foreground";
}

export function AdminReviewPreview() {
  const [verificationStatus, setVerificationStatus] = useState<VerificationStatus>("Pending");
  const [verificationAction, setVerificationAction] = useState<ReviewAction | null>(null);
  const [verificationReason, setVerificationReason] = useState("");
  const [courseStatuses, setCourseStatuses] = useState<Record<string, CourseStatus>>({
    "ACCT 201": "Pending",
    "STAT 210": "Pending",
    "ECON 101": "Pending",
  });
  const [courseAction, setCourseAction] = useState<{ code: string; action: ReviewAction } | null>(null);
  const [courseReason, setCourseReason] = useState("");
  const [activity, setActivity] = useState<string[]>([]);

  const recordAction = (message: string) => setActivity((current) => [message, ...current].slice(0, 5));
  const startCourseAction = (code: string, action: ReviewAction) => {
    setCourseReason("");
    setCourseAction({ code, action });
  };

  const approveVerification = () => {
    setVerificationStatus("Verified");
    setVerificationAction(null);
    recordAction("Sample verification marked verified");
  };

  const markVerificationUnderReview = () => {
    setVerificationStatus("Under review");
    recordAction("Sample verification marked under review");
  };

  const submitVerificationAction = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!verificationAction || !verificationReason.trim()) return;
    const nextStatus = verificationAction === "reject" ? "Rejected" : "More information required";
    setVerificationStatus(nextStatus);
    setVerificationAction(null);
    recordAction(`Sample verification ${nextStatus.toLowerCase()}: ${verificationReason.trim()}`);
    setVerificationReason("");
  };

  const approveCourse = (code: string) => {
    setCourseStatuses((current) => ({ ...current, [code]: "Approved" }));
    setCourseAction(null);
    recordAction(`Sample course ${code} marked approved`);
  };

  const submitCourseAction = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!courseAction || !courseReason.trim()) return;
    const nextStatus = courseAction.action === "reject" ? "Rejected" : "More information required";
    setCourseStatuses((current) => ({ ...current, [courseAction.code]: nextStatus }));
    recordAction(`Sample course ${courseAction.code} ${nextStatus.toLowerCase()}: ${courseReason.trim()}`);
    setCourseAction(null);
    setCourseReason("");
  };

  return (
    <section id="sample-review" aria-labelledby="sample-review-heading" className="mt-8 scroll-mt-24">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-primary">Interactive UI preview</p>
          <h2 id="sample-review-heading" className="mt-1 text-xl font-semibold tracking-tight">Sample review cases</h2>
        </div>
        <span className="rounded-full border bg-muted/40 px-3 py-1.5 text-xs font-medium text-muted-foreground">Local state only</span>
      </div>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">These fictional records contain no uploaded documents or real student information. Decisions and reasons only change this page until it is refreshed.</p>

      <div className="mt-4 grid gap-4 xl:grid-cols-2">
        <section aria-labelledby="sample-verification-heading" className="rounded-xl border bg-background p-5 sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="flex items-start gap-3"><span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary"><ShieldAlert className="size-4" aria-hidden="true" /></span><div><h3 id="sample-verification-heading" className="font-semibold">Sample verification V-001</h3><p className="mt-0.5 text-xs text-muted-foreground">Fictional student record - no ID image attached</p></div></div>
            <span className={`rounded-full border px-2.5 py-1 text-xs font-medium ${statusStyles(verificationStatus)}`}>{verificationStatus}</span>
          </div>
          <dl className="mt-5 grid gap-3 rounded-lg bg-muted/35 p-4 text-sm sm:grid-cols-2">
            <div><dt className="text-xs text-muted-foreground">Student identity</dt><dd className="mt-1 font-medium">Sample student 001</dd></div>
            <div><dt className="text-xs text-muted-foreground">Institution</dt><dd className="mt-1 font-medium">Pentecost University (sample)</dd></div>
            <div><dt className="text-xs text-muted-foreground">Review material</dt><dd className="mt-1 font-medium">No document in preview</dd></div>
            <div><dt className="text-xs text-muted-foreground">Email ownership</dt><dd className="mt-1 font-medium">Not connected</dd></div>
          </dl>
          {verificationAction ? <form onSubmit={submitVerificationAction} className="mt-4">
            <label htmlFor="verification-review-reason" className="grid gap-1.5 text-sm font-medium">{verificationAction === "reject" ? "Rejection reason" : "Information to request"}
              <textarea id="verification-review-reason" value={verificationReason} onChange={(event) => setVerificationReason(event.target.value)} required minLength={3} rows={3} placeholder="Enter a clear explanation for the student" className="w-full resize-y rounded-md border bg-background px-3 py-2.5 text-sm font-normal leading-relaxed placeholder:text-muted-foreground" />
            </label>
            <div className="mt-3 flex flex-wrap gap-2">
              <button type="submit" disabled={!verificationReason.trim()} className={buttonStyles({ size: "md" })}>{verificationAction === "reject" ? "Save rejection preview" : "Save information request preview"}</button>
              <button type="button" onClick={() => { setVerificationAction(null); setVerificationReason(""); }} className={buttonStyles({ variant: "outline", size: "md" })}>Cancel</button>
            </div>
          </form> : <div className="mt-4 flex flex-wrap gap-2">
            <button type="button" onClick={markVerificationUnderReview} disabled={verificationStatus !== "Pending"} className={buttonStyles({ variant: "outline", size: "md" })}>Mark under review</button>
            <button type="button" onClick={approveVerification} disabled={verificationStatus === "Verified"} className={buttonStyles({ size: "md" })}><BadgeCheck className="size-4" aria-hidden="true" />Mark verified</button>
            <button type="button" onClick={() => setVerificationAction("request-info")} disabled={verificationStatus === "Verified"} className={buttonStyles({ variant: "outline", size: "md" })}>Request information</button>
            <button type="button" onClick={() => setVerificationAction("reject")} disabled={verificationStatus === "Verified"} className={buttonStyles({ variant: "outline", size: "md" })}>Reject</button>
          </div>}
          <p role="status" className="mt-3 text-xs text-muted-foreground">Preview status: {verificationStatus}. No student account was changed.</p>
        </section>

        <section aria-labelledby="sample-application-heading" className="rounded-xl border bg-background p-5 sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="flex items-start gap-3"><span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary"><FileCheck2 className="size-4" aria-hidden="true" /></span><div><h3 id="sample-application-heading" className="font-semibold">Sample tutor application TA-001</h3><p className="mt-0.5 text-xs text-muted-foreground">Fictional applicant - no results document attached</p></div></div>
            <span className="rounded-full border bg-muted/40 px-2.5 py-1 text-xs font-medium text-muted-foreground">Review courses separately</span>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">Each course can receive its own decision. No grade cutoff is applied in this preview; the academic eligibility rule is still undecided.</p>
          <div className="mt-4 divide-y rounded-lg border">
            {sampleCourses.map((code) => {
              const status = courseStatuses[code];
              const reasonId = `course-reason-${code.toLowerCase().replace(/\s+/g, "-")}`;
              return <div key={code} className="p-4">
                <div className="flex flex-wrap items-center justify-between gap-2"><div><p className="text-sm font-semibold">{code}</p><p className="mt-0.5 text-xs text-muted-foreground">Sample course request - results not attached</p></div><span className={`rounded-full border px-2.5 py-1 text-xs font-medium ${statusStyles(status)}`}>{status}</span></div>
                {courseAction?.code === code ? <form onSubmit={submitCourseAction} className="mt-3">
                  <label htmlFor={reasonId} className="grid gap-1.5 text-sm font-medium">{courseAction.action === "reject" ? "Rejection reason" : "Information to request"}
                    <textarea id={reasonId} value={courseReason} onChange={(event) => setCourseReason(event.target.value)} required minLength={3} rows={2} placeholder="Explain the decision for this course" className="w-full resize-y rounded-md border bg-background px-3 py-2 text-sm font-normal leading-relaxed placeholder:text-muted-foreground" />
                  </label>
                  <div className="mt-2 flex flex-wrap gap-2"><button type="submit" disabled={!courseReason.trim()} className={buttonStyles({ size: "md" })}>Save course decision preview</button><button type="button" onClick={() => { setCourseAction(null); setCourseReason(""); }} className={buttonStyles({ variant: "outline", size: "md" })}>Cancel</button></div>
                </form> : <div className="mt-3 flex flex-wrap gap-2">
                  <button type="button" disabled={status === "Approved"} onClick={() => approveCourse(code)} className={buttonStyles({ size: "md" })}>Approve course</button>
                  <button type="button" disabled={status === "Approved"} onClick={() => startCourseAction(code, "request-info")} className={buttonStyles({ variant: "outline", size: "md" })}>Request information</button>
                  <button type="button" disabled={status === "Approved"} onClick={() => startCourseAction(code, "reject")} className={buttonStyles({ variant: "outline", size: "md" })}>Reject course</button>
                </div>}
              </div>;
            })}
          </div>
          <p role="status" className="mt-3 text-xs text-muted-foreground">Course decisions only change local preview state. No tutor profile or course eligibility was updated.</p>
        </section>
      </div>

      <section aria-labelledby="review-activity-heading" className="mt-4 rounded-xl border bg-muted/25 p-4 sm:p-5">
        <h3 id="review-activity-heading" className="font-semibold">Preview activity log</h3>
        {activity.length ? <ul className="mt-3 space-y-2 text-sm text-muted-foreground">{activity.map((item, index) => <li key={`${item}-${index}`} className="flex gap-2"><span aria-hidden="true">-</span><span>{item}</span></li>)}</ul> : <p className="mt-2 text-sm text-muted-foreground">Your sample review actions will appear here until the page is refreshed.</p>}
      </section>
    </section>
  );
}
