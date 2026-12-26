"use client";

import { useState, type FormEvent } from "react";
import { History, ShieldCheck, UserRound } from "lucide-react";
import { buttonStyles } from "@/components/ui/button";

type UserStatus = "Active" | "Suspended";
type SampleUser = { id: string; label: string; role: string; verification: string; status: UserStatus };
type AuditEntry = { id: number; time: string; actor: string; action: string; target: string; reason: string };

const initialUsers: SampleUser[] = [
  { id: "U-001", label: "Sample student U-001", role: "Student", verification: "Pending (sample)", status: "Active" },
  { id: "U-002", label: "Sample tutor U-002", role: "Student + Tutor", verification: "Verified (sample)", status: "Active" },
];

export function AdminUserAuditPreview() {
  const [users, setUsers] = useState(initialUsers);
  const [activeUserId, setActiveUserId] = useState<string | null>(null);
  const [reason, setReason] = useState("");
  const [auditEntries, setAuditEntries] = useState<AuditEntry[]>([]);

  const submitStatusChange = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const user = users.find((item) => item.id === activeUserId);
    const trimmedReason = reason.trim();
    if (!user || !trimmedReason) return;

    const nextStatus: UserStatus = user.status === "Active" ? "Suspended" : "Active";
    const auditEntry: AuditEntry = {
      id: Date.now(),
      time: new Date().toLocaleString(),
      actor: "Sample administrator",
      action: `${nextStatus} account`,
      target: user.id,
      reason: trimmedReason,
    };
    setUsers((current) => current.map((item) => item.id === user.id ? { ...item, status: nextStatus } : item));
    setAuditEntries((current) => [auditEntry, ...current]);
    setActiveUserId(null);
    setReason("");
  };

  return (
    <section id="user-management" aria-labelledby="user-management-heading" className="mt-5 scroll-mt-24 rounded-xl border bg-background p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-primary">Interactive UI preview</p>
          <h2 id="user-management-heading" className="mt-1 text-lg font-semibold">User management and audit history</h2>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">Suspend or restore fictional sample accounts and see the local audit entry.</p>
        </div>
        <span className="rounded-full border bg-muted/40 px-2.5 py-1 text-xs font-medium text-muted-foreground">No real accounts</span>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
        <section aria-labelledby="sample-users-heading" className="rounded-lg border p-4">
          <div className="flex items-center gap-2"><UserRound className="size-4 text-primary" aria-hidden="true" /><h3 id="sample-users-heading" className="font-semibold">Sample accounts</h3></div>
          <ul className="mt-3 divide-y">
            {users.map((user) => <li key={user.id} className="py-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-sm font-medium">{user.label}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{user.role} - Verification: {user.verification}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`rounded-full border px-2.5 py-1 text-xs font-medium ${user.status === "Active" ? "border-primary/25 bg-primary/5 text-primary" : "border-rose-500/25 bg-rose-500/5 text-rose-700"}`}>{user.status}</span>
                  <button type="button" onClick={() => { setActiveUserId(user.id); setReason(""); }} className={buttonStyles({ variant: "outline", size: "md" })}>{user.status === "Active" ? "Suspend" : "Restore"}</button>
                </div>
              </div>
              {activeUserId === user.id && <form onSubmit={submitStatusChange} className="mt-3 rounded-lg bg-muted/30 p-3">
                <label htmlFor={`account-action-reason-${user.id}`} className="grid gap-1.5 text-sm font-medium">Reason for {user.status === "Active" ? "suspension" : "restoration"}
                  <textarea id={`account-action-reason-${user.id}`} value={reason} onChange={(event) => setReason(event.target.value)} required minLength={3} rows={2} placeholder="Add an audit reason" className="w-full resize-y rounded-md border bg-background px-3 py-2 text-sm font-normal leading-relaxed placeholder:text-muted-foreground" />
                </label>
                <div className="mt-2 flex flex-wrap gap-2">
                  <button type="submit" disabled={!reason.trim()} className={buttonStyles({ size: "md" })}>Save {user.status === "Active" ? "suspension" : "restoration"} preview</button>
                  <button type="button" onClick={() => { setActiveUserId(null); setReason(""); }} className={buttonStyles({ variant: "outline", size: "md" })}>Cancel</button>
                </div>
              </form>}
            </li>)}
          </ul>
          <p role="status" className="mt-2 text-xs leading-relaxed text-muted-foreground">Status changes only affect these sample rows until the page is refreshed.</p>
        </section>

        <section aria-labelledby="roles-heading" className="rounded-lg border p-4">
          <div className="flex items-center gap-2"><ShieldCheck className="size-4 text-primary" aria-hidden="true" /><h3 id="roles-heading" className="font-semibold">Administrator roles</h3></div>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">The project plan names two initial roles. Their actual permissions are not configured in this preview.</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li className="rounded-md bg-muted/40 px-3 py-2.5"><span className="font-medium">Super Administrator</span><span className="mt-0.5 block text-xs text-muted-foreground">Planned role - permission rules not connected</span></li>
            <li className="rounded-md bg-muted/40 px-3 py-2.5"><span className="font-medium">Operations Administrator</span><span className="mt-0.5 block text-xs text-muted-foreground">Planned role - permission rules not connected</span></li>
          </ul>
          <p className="mt-3 text-xs leading-relaxed text-muted-foreground">Production admin actions require server-side permission checks and least-privilege access.</p>
        </section>
      </div>

      <section aria-labelledby="audit-log-heading" className="mt-5 rounded-lg border bg-muted/20 p-4">
        <div className="flex items-center gap-2"><History className="size-4 text-primary" aria-hidden="true" /><h3 id="audit-log-heading" className="font-semibold">Local audit preview</h3></div>
        {auditEntries.length ? <ol className="mt-3 divide-y rounded-lg border bg-background">{auditEntries.map((entry) => <li key={entry.id} className="grid gap-1 p-3 text-sm sm:grid-cols-[10rem_1fr]">
          <time className="text-xs text-muted-foreground">{entry.time}</time>
          <p><span className="font-medium">{entry.actor}</span> {entry.action} for {entry.target}. <span className="text-muted-foreground">Reason: {entry.reason}</span></p>
        </li>)}</ol> : <p className="mt-2 text-sm text-muted-foreground">Account actions and reasons will appear here in this browser until refresh.</p>}
        <p className="mt-3 text-xs leading-relaxed text-muted-foreground">This local preview log is not persistent or tamper-resistant and is not a production audit log.</p>
      </section>
    </section>
  );
}
