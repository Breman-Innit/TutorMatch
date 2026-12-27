"use client";

import { useState } from "react";
import { Bell, Check, CircleDot } from "lucide-react";
import { buttonStyles } from "@/components/ui/button";

type NotificationItem = { id: string; title: string; detail: string; label: string; read: boolean };

function sampleNotifications(role: "student" | "tutor"): NotificationItem[] {
  return role === "student" ? [
    { id: "student-verification", title: "Verification update", detail: "Sample status: Under review. No account status was changed.", label: "Account", read: false },
    { id: "student-session", title: "Session reminder", detail: "Sample reminder for an ACCT 201 session with Sample tutor A.", label: "Session", read: false },
    { id: "student-booking", title: "Booking update", detail: "Sample session status: Confirmed. No booking record exists.", label: "Booking", read: true },
  ] : [
    { id: "tutor-course", title: "Course review update", detail: "Sample course status: ACCT 201 approved for this fictional tutor.", label: "Application", read: false },
    { id: "tutor-booking", title: "Booking update", detail: "Sample session record for STAT 210. No student booking exists.", label: "Booking", read: false },
    { id: "tutor-session", title: "Session reminder", detail: "Sample reminder for a scheduled tutoring session.", label: "Session", read: true },
  ];
}

export function NotificationCenterPreview({ role }: { role: "student" | "tutor" }) {
  const [items, setItems] = useState(() => sampleNotifications(role));
  const unreadCount = items.filter((item) => !item.read).length;

  const toggleRead = (id: string) => setItems((current) => current.map((item) => item.id === id ? { ...item, read: !item.read } : item));
  const markAllRead = () => setItems((current) => current.map((item) => ({ ...item, read: true })));

  return (
    <section id="notifications" aria-labelledby={`notifications-heading-${role}`} className="scroll-mt-24 rounded-xl border bg-background p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3"><span className="flex size-9 items-center justify-center rounded-full bg-primary/10 text-primary"><Bell className="size-4" aria-hidden="true" /></span><div><h2 id={`notifications-heading-${role}`} className="font-semibold">Notifications</h2><p className="mt-0.5 text-xs text-muted-foreground">{unreadCount} unread sample {unreadCount === 1 ? "item" : "items"}</p></div></div>
        <button type="button" disabled={unreadCount === 0} onClick={markAllRead} className={buttonStyles({ variant: "outline", size: "md" })}>Mark all read</button>
      </div>
      <p className="mt-3 text-xs leading-relaxed text-muted-foreground">These event cards are fictional. No email, SMS, or in-app notification was sent.</p>
      <ul className="mt-4 divide-y rounded-lg border">
        {items.map((item) => <li key={item.id} className={`p-3 sm:p-4 ${item.read ? "bg-background" : "bg-primary/5"}`}>
          <div className="flex items-start gap-3">
            <span className={`mt-0.5 ${item.read ? "text-muted-foreground" : "text-primary"}`}>{item.read ? <Check className="size-4" aria-hidden="true" /> : <CircleDot className="size-4" aria-hidden="true" />}</span>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2"><h3 className="text-sm font-semibold">{item.title}</h3><span className="rounded-full border px-2 py-0.5 text-[10px] font-medium text-muted-foreground">{item.label}</span><span className="text-[10px] text-muted-foreground">{item.read ? "Read" : "Unread"}</span></div>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.detail}</p>
            </div>
            <button type="button" onClick={() => toggleRead(item.id)} className="min-h-11 shrink-0 rounded-md px-2 text-xs font-medium text-primary underline underline-offset-4">Mark {item.read ? "unread" : "read"}</button>
          </div>
        </li>)}
      </ul>
      <p role="status" className="mt-3 text-[11px] text-muted-foreground">Read states are local preview state and reset on refresh.</p>
    </section>
  );
}
