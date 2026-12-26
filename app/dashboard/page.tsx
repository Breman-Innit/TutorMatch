import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Bell, BookOpen, BadgeCheck, CalendarDays, CreditCard, MessageCircle, Search, ShieldCheck, UserRound } from "lucide-react";
import { Container } from "@/components/site/container";
import { buttonStyles } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Student dashboard",
  description: "Preview the TutorMatch student dashboard and its account, session, and communication sections.",
};

const dashboardSections = [
  { label: "Sessions", href: "#sessions" },
  { label: "Messages", href: "#messages" },
  { label: "Notifications", href: "#notifications" },
  { label: "Payments", href: "#payments" },
];

const actions = [
  { title: "Find a tutor", description: "Search by course and compare sample tutor profiles.", href: "/tutors", icon: Search },
  { title: "Student verification", description: "See how email and student ID review fit into your account.", href: "/verification", icon: ShieldCheck },
  { title: "Become a tutor", description: "Preview the course application and results review steps.", href: "/become-a-tutor", icon: BookOpen },
];

export default function StudentDashboardPage() {
  return (
    <section className="py-8 sm:py-12 lg:py-14">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-primary">Student workspace</p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">Your dashboard</h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">A home for your sessions, account status, and TutorMatch activity.</p>
          </div>
          <span className="inline-flex items-center gap-2 rounded-full border bg-muted/40 px-3 py-1.5 text-xs font-medium text-muted-foreground">Preview dashboard</span>
        </div>

        <div role="note" className="mt-6 flex gap-3 rounded-xl border border-amber-500/25 bg-amber-500/5 p-4 sm:p-5">
          <BadgeCheck className="mt-0.5 size-5 shrink-0 text-amber-700" aria-hidden="true" />
          <div>
            <p className="text-sm font-semibold">Account activity is not connected in this preview</p>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">No verification status, bookings, messages, notifications, or payments are loaded or saved here. Browsing tutors is available; a real booking or tutor application requires approved student verification.</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <Link href="/verification" className={buttonStyles({ variant: "outline", size: "md" })}>Review verification <ArrowRight className="size-4" aria-hidden="true" /></Link>
              <Link href="/tutors" className={buttonStyles({ size: "md" })}>Find tutors <ArrowRight className="size-4" aria-hidden="true" /></Link>
            </div>
          </div>
        </div>

        <nav aria-label="Dashboard sections" className="mt-6 flex flex-wrap gap-2 border-b pb-4">
          {dashboardSections.map((item) => <a key={item.href} href={item.href} className="rounded-full border px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">{item.label}</a>)}
        </nav>

        <section aria-labelledby="quick-actions-heading" className="mt-8">
          <div className="flex items-center gap-2"><ArrowRight className="size-4 text-primary" aria-hidden="true" /><h2 id="quick-actions-heading" className="text-lg font-semibold">Quick actions</h2></div>
          <div className="mt-4 grid gap-3 md:grid-cols-3">
            {actions.map((action) => {
              const Icon = action.icon;
              return <Link key={action.href} href={action.href} className="group rounded-xl border bg-background p-4 transition-colors hover:bg-muted/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                <Icon className="size-5 text-primary" aria-hidden="true" />
                <h3 className="mt-3 flex items-center justify-between font-semibold">{action.title}<ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" /></h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{action.description}</p>
              </Link>;
            })}
          </div>
        </section>

        <div className="mt-8 grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
          <section id="sessions" aria-labelledby="sessions-heading" className="scroll-mt-24 rounded-xl border bg-background p-5 sm:p-6">
            <div className="flex items-center gap-3"><span className="flex size-9 items-center justify-center rounded-full bg-primary/10 text-primary"><CalendarDays className="size-4" aria-hidden="true" /></span><div><h2 id="sessions-heading" className="font-semibold">Sessions</h2><p className="mt-0.5 text-xs text-muted-foreground">Upcoming and past bookings</p></div></div>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <div className="rounded-lg border border-dashed p-4"><h3 className="text-sm font-medium">Upcoming</h3><p className="mt-2 text-sm text-muted-foreground">No upcoming session data is connected.</p></div>
              <div className="rounded-lg border border-dashed p-4"><h3 className="text-sm font-medium">Past</h3><p className="mt-2 text-sm text-muted-foreground">Completed session history will appear here.</p></div>
            </div>
            <Link href="/tutors" className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-primary underline underline-offset-4">Browse tutors and preview a booking<ArrowRight className="size-4" aria-hidden="true" /></Link>
          </section>

          <section aria-labelledby="account-heading" className="rounded-xl border bg-background p-5 sm:p-6">
            <div className="flex items-center gap-3"><span className="flex size-9 items-center justify-center rounded-full bg-primary/10 text-primary"><UserRound className="size-4" aria-hidden="true" /></span><div><h2 id="account-heading" className="font-semibold">Account and verification</h2><p className="mt-0.5 text-xs text-muted-foreground">Profile status is unavailable in preview mode</p></div></div>
            <div className="mt-5 rounded-lg bg-muted/40 p-4">
              <p className="text-sm font-medium">Student status: not connected</p>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">Your live account would show Pending, Under review, Verified, Rejected, or More information required.</p>
              <Link href="/verification" className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-primary underline underline-offset-4">View verification steps<ArrowRight className="size-4" aria-hidden="true" /></Link>
            </div>
            <Link href="/sign-in" className="mt-4 inline-flex items-center gap-1.5 text-sm text-muted-foreground underline underline-offset-4">Sign in to your account<UserRound className="size-3.5" aria-hidden="true" /></Link>
          </section>
        </div>

        <div className="mt-5 grid gap-5 md:grid-cols-3">
          <section id="messages" aria-labelledby="messages-heading" className="scroll-mt-24 rounded-xl border bg-background p-5">
            <div className="flex items-center gap-3"><MessageCircle className="size-5 text-primary" aria-hidden="true" /><h2 id="messages-heading" className="font-semibold">Messages</h2></div>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Conversations are not available in this preview. In the live dashboard, you’ll see messages with tutors here.</p>
          </section>
          <section id="notifications" aria-labelledby="notifications-heading" className="scroll-mt-24 rounded-xl border bg-background p-5">
            <div className="flex items-center gap-3"><Bell className="size-5 text-primary" aria-hidden="true" /><h2 id="notifications-heading" className="font-semibold">Notifications</h2></div>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">No notification feed is connected. Booking and verification updates would appear here.</p>
          </section>
          <section id="payments" aria-labelledby="payments-heading" className="scroll-mt-24 rounded-xl border bg-background p-5">
            <div className="flex items-center gap-3"><CreditCard className="size-5 text-primary" aria-hidden="true" /><h2 id="payments-heading" className="font-semibold">Payments</h2></div>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Payment history and refunds are not connected. No transactions have been made in this preview.</p>
          </section>
        </div>

        <div className="mt-5 rounded-xl border bg-muted/25 p-4 text-xs leading-relaxed text-muted-foreground">
          Dashboard sections are interface previews. Nothing here represents a saved account, session, message, notification, or payment.
        </div>
      </Container>
    </section>
  );
}
