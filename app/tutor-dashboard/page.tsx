import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BadgeCheck, Bell, BookOpen, CalendarDays, Clock3, CreditCard, MessageCircle, Star, UserRound } from "lucide-react";
import { Container } from "@/components/site/container";
import { buttonStyles } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Tutor dashboard",
  description: "Preview the TutorMatch tutor dashboard and its application, sessions, and earnings sections.",
};

const sections = [
  { label: "Courses", href: "#courses" },
  { label: "Sessions", href: "#sessions" },
  { label: "Availability", href: "#availability" },
  { label: "Earnings", href: "#earnings" },
  { label: "Messages", href: "#messages" },
];

const activitySections = [
  { id: "messages", title: "Messages", detail: "Conversations with students would appear here.", icon: MessageCircle },
  { id: "notifications", title: "Notifications", detail: "Application, booking, and payout updates would appear here.", icon: Bell },
  { id: "reviews", title: "Ratings and reviews", detail: "Verified reviews from completed sessions would appear here.", icon: Star },
];

export default function TutorDashboardPage() {
  return (
    <section className="py-8 sm:py-12 lg:py-14">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-primary">Tutor workspace</p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">Tutor dashboard</h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">A place to manage your course applications, sessions, availability, and tutoring activity.</p>
          </div>
          <span className="rounded-full border bg-muted/40 px-3 py-1.5 text-xs font-medium text-muted-foreground">Preview dashboard</span>
        </div>

        <div role="note" className="mt-6 flex gap-3 rounded-xl border border-amber-500/25 bg-amber-500/5 p-4 sm:p-5">
          <UserRound className="mt-0.5 size-5 shrink-0 text-amber-700" aria-hidden="true" />
          <div>
            <p className="text-sm font-semibold">Tutor account activity is not connected</p>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">This preview has no signed-in tutor, application decisions, bookings, messages, or earnings. Course approval and payment status cannot be checked here.</p>
            <Link href="/become-a-tutor" className={`${buttonStyles({ size: "md" })} mt-3`}>Preview tutor application <ArrowRight className="size-4" aria-hidden="true" /></Link>
          </div>
        </div>

        <nav aria-label="Tutor dashboard sections" className="mt-6 flex flex-wrap gap-2 border-b pb-4">
          {sections.map((item) => <a key={item.href} href={item.href} className="rounded-full border px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">{item.label}</a>)}
          <a href="#notifications" className="rounded-full border px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">Notifications</a>
          <a href="#reviews" className="rounded-full border px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">Reviews</a>
        </nav>

        <div className="mt-8 grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
          <section aria-labelledby="application-heading" className="rounded-xl border bg-background p-5 sm:p-6">
            <div className="flex items-center gap-3"><span className="flex size-9 items-center justify-center rounded-full bg-primary/10 text-primary"><BadgeCheck className="size-4" aria-hidden="true" /></span><div><h2 id="application-heading" className="font-semibold">Tutor application</h2><p className="mt-0.5 text-xs text-muted-foreground">Application status is not connected</p></div></div>
            <div className="mt-5 rounded-lg bg-muted/40 p-4">
              <p className="text-sm font-medium">No application record in this preview</p>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">In the live flow, you must have approved student verification before applying. Administrators review each requested course separately.</p>
              <Link href="/become-a-tutor" className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-primary underline underline-offset-4">Review application steps<ArrowRight className="size-4" aria-hidden="true" /></Link>
            </div>
          </section>

          <section id="courses" aria-labelledby="courses-heading" className="scroll-mt-24 rounded-xl border bg-background p-5 sm:p-6">
            <div className="flex items-center gap-3"><span className="flex size-9 items-center justify-center rounded-full bg-primary/10 text-primary"><BookOpen className="size-4" aria-hidden="true" /></span><div><h2 id="courses-heading" className="font-semibold">Approved courses</h2><p className="mt-0.5 text-xs text-muted-foreground">Approval is tracked per course</p></div></div>
            <p className="mt-5 rounded-lg border border-dashed p-4 text-sm leading-relaxed text-muted-foreground">No approved course data is connected. Only courses approved by an administrator would be available for tutoring.</p>
          </section>
        </div>

        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          <section id="sessions" aria-labelledby="sessions-heading" className="scroll-mt-24 rounded-xl border bg-background p-5 sm:p-6">
            <div className="flex items-center gap-3"><span className="flex size-9 items-center justify-center rounded-full bg-primary/10 text-primary"><CalendarDays className="size-4" aria-hidden="true" /></span><div><h2 id="sessions-heading" className="font-semibold">Sessions</h2><p className="mt-0.5 text-xs text-muted-foreground">Upcoming and past bookings</p></div></div>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <div className="rounded-lg border border-dashed p-4"><h3 className="text-sm font-medium">Upcoming</h3><p className="mt-2 text-sm text-muted-foreground">No booking data is connected.</p></div>
              <div className="rounded-lg border border-dashed p-4"><h3 className="text-sm font-medium">Past sessions</h3><p className="mt-2 text-sm text-muted-foreground">Completed session history will appear here.</p></div>
            </div>
          </section>
          <section id="availability" aria-labelledby="availability-heading" className="scroll-mt-24 rounded-xl border bg-background p-5 sm:p-6">
            <div className="flex items-center gap-3"><span className="flex size-9 items-center justify-center rounded-full bg-primary/10 text-primary"><Clock3 className="size-4" aria-hidden="true" /></span><div><h2 id="availability-heading" className="font-semibold">Availability</h2><p className="mt-0.5 text-xs text-muted-foreground">Weekly schedule and blocked times</p></div></div>
            <p className="mt-5 rounded-lg border border-dashed p-4 text-sm leading-relaxed text-muted-foreground">No schedule is connected. In the live tutor workspace, changes would apply to unbooked times while confirmed sessions remain in place.</p>
            <Link href="/become-a-tutor" className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-primary underline underline-offset-4">Preview availability setup<ArrowRight className="size-4" aria-hidden="true" /></Link>
          </section>
        </div>

        <section id="earnings" aria-labelledby="earnings-heading" className="scroll-mt-24 mt-5 rounded-xl border bg-background p-5 sm:p-6">
          <div className="flex items-center gap-3"><span className="flex size-9 items-center justify-center rounded-full bg-primary/10 text-primary"><CreditCard className="size-4" aria-hidden="true" /></span><div><h2 id="earnings-heading" className="font-semibold">Earnings and payouts</h2><p className="mt-0.5 text-xs text-muted-foreground">No financial information is connected</p></div></div>
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {["Available earnings", "Pending earnings", "Payout history"].map((label) => <div key={label} className="rounded-lg border border-dashed p-4"><p className="text-xs text-muted-foreground">{label}</p><p className="mt-2 text-sm font-medium">Not available in preview</p></div>)}
          </div>
          <p className="mt-3 text-xs leading-relaxed text-muted-foreground">Payment provider, commission, and payout rules are still undecided. No earnings or payouts are represented here.</p>
        </section>

        <div className="mt-5 grid gap-5 md:grid-cols-3">
          {activitySections.map((item) => {
            const Icon = item.icon;
            return <section key={item.id} id={item.id} aria-labelledby={`${item.id}-heading`} className="scroll-mt-24 rounded-xl border bg-background p-5">
              <div className="flex items-center gap-3"><Icon className="size-5 text-primary" aria-hidden="true" /><h2 id={`${item.id}-heading`} className="font-semibold">{item.title}</h2></div>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.detail} This preview has no connected data.</p>
            </section>;
          })}
        </div>
        <p className="mt-5 rounded-xl border bg-muted/25 p-4 text-xs leading-relaxed text-muted-foreground">Every section on this page is a UI preview. No account, application, session, message, review, earning, or payout data is stored.</p>
      </Container>
    </section>
  );
}
