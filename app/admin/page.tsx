import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BadgeCheck, BookOpen, ClipboardList, CreditCard, FileCheck2, History, MessageSquareWarning, Scale, ShieldAlert, Users } from "lucide-react";
import { Container } from "@/components/site/container";
import { AdminReviewPreview } from "@/components/site/admin-review-preview";
import { AdminCatalogueReviewPreview } from "@/components/site/admin-catalogue-review-preview";
import { AdminCatalogueManagerPreview } from "@/components/site/admin-catalogue-manager-preview";
import { AdminUserAuditPreview } from "@/components/site/admin-user-audit-preview";
import { AdminBookingDisputePreview } from "@/components/site/admin-booking-dispute-preview";

export const metadata: Metadata = {
  title: "Administrator dashboard",
  description: "Preview the TutorMatch administrator dashboard and its review and oversight sections.",
};

const overviewItems = [
  { label: "Registered users", icon: Users },
  { label: "Pending verifications", icon: ShieldAlert },
  { label: "Tutor applications", icon: FileCheck2 },
  { label: "Active bookings", icon: ClipboardList },
  { label: "Open disputes", icon: Scale },
  { label: "Failed payouts", icon: CreditCard },
];

const sections = [
  { id: "verifications", title: "Student verification", icon: BadgeCheck, summary: "Review ID submissions, approve or reject verification, request more information, and review resubmissions.", state: "No verification queue is connected.", href: "/verification", linkLabel: "View student verification preview" },
  { id: "applications", title: "Tutor qualification review", icon: FileCheck2, summary: "Review academic results and approve or reject each requested course independently, with a reason or request for more information.", state: "No tutor application records are connected.", href: "/become-a-tutor", linkLabel: "View tutor application preview" },
  { id: "catalogue", title: "Universities, programmes, and courses", icon: BookOpen, summary: "Manage institutions and their catalogues, and review suggestions for missing courses.", state: "The current sample catalogue is not editable here.", href: "/tutors", linkLabel: "View sample course discovery" },
  { id: "users", title: "User and role management", icon: Users, summary: "Search accounts, review status, and manage suspensions and administrator permissions.", state: "No user records or admin roles are connected.", href: undefined, linkLabel: undefined },
  { id: "bookings", title: "Bookings and sessions", icon: ClipboardList, summary: "Review booking records, cancellations, rescheduling requests, and reported no-shows.", state: "No booking records are connected.", href: undefined, linkLabel: undefined },
  { id: "finance", title: "Payments, refunds, and payouts", icon: CreditCard, summary: "Review transactions, commission, refunds, tutor balances, payout failures, and reconciliation.", state: "No payment provider or financial records are connected.", href: undefined, linkLabel: undefined },
  { id: "disputes", title: "Dispute management", icon: Scale, summary: "Review reports and evidence, record decisions, and track any affected payout.", state: "No disputes or evidence are connected.", href: undefined, linkLabel: undefined },
  { id: "moderation", title: "Reviews and reports", icon: MessageSquareWarning, summary: "Review reported content, record moderation decisions, and preserve relevant history.", state: "No reviews or reports are connected.", href: undefined, linkLabel: undefined },
  { id: "audit", title: "Administrator activity", icon: History, summary: "Track sensitive document access and important review, financial, dispute, and permission actions.", state: "No administrator activity log is connected.", href: undefined, linkLabel: undefined },
];

export default function AdminDashboardPage() {
  return (
    <section className="py-8 sm:py-12 lg:py-14">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-primary">Administrator workspace</p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">Platform overview</h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">Review queues and platform operations in one place.</p>
          </div>
          <span className="rounded-full border bg-muted/40 px-3 py-1.5 text-xs font-medium text-muted-foreground">Admin UI preview</span>
        </div>

        <div role="note" className="mt-6 flex gap-3 rounded-xl border border-amber-500/25 bg-amber-500/5 p-4 sm:p-5">
          <ShieldAlert className="mt-0.5 size-5 shrink-0 text-amber-700" aria-hidden="true" />
          <div>
            <p className="text-sm font-semibold">Administrator access and records are not connected</p>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">This is a layout preview, not a protected admin system. It has no user records, ID images, academic results, payment data, or audit history. Do not enter or upload real sensitive information here.</p>
          </div>
        </div>

        <section aria-labelledby="overview-heading" className="mt-8">
          <h2 id="overview-heading" className="text-lg font-semibold">Overview</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {overviewItems.map((item) => {
              const Icon = item.icon;
              return <div key={item.label} className="rounded-xl border bg-background p-4">
                <div className="flex items-center gap-2 text-xs text-muted-foreground"><Icon className="size-4 text-primary" aria-hidden="true" />{item.label}</div>
                <p className="mt-3 text-sm font-medium">Not connected</p>
              </div>;
            })}
          </div>
        </section>

        <nav aria-label="Administrator dashboard sections" className="mt-8 flex flex-wrap gap-2 border-y py-4">
          {sections.map((section) => <a key={section.id} href={`#${section.id}`} className="whitespace-nowrap rounded-full border px-3 py-2 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">{section.title}</a>)}
          <a href="#sample-review" className="whitespace-nowrap rounded-full border px-3 py-2 text-xs font-medium text-primary transition-colors hover:bg-primary/5">Interactive sample review</a>
          <a href="#catalogue-review" className="whitespace-nowrap rounded-full border px-3 py-2 text-xs font-medium text-primary transition-colors hover:bg-primary/5">Sample course suggestion</a>
          <a href="#catalogue-management" className="whitespace-nowrap rounded-full border px-3 py-2 text-xs font-medium text-primary transition-colors hover:bg-primary/5">Catalogue management</a>
          <a href="#user-management" className="whitespace-nowrap rounded-full border px-3 py-2 text-xs font-medium text-primary transition-colors hover:bg-primary/5">Users and audit</a>
          <a href="#booking-disputes" className="whitespace-nowrap rounded-full border px-3 py-2 text-xs font-medium text-primary transition-colors hover:bg-primary/5">Bookings and disputes</a>
        </nav>

        <AdminReviewPreview />
        <AdminCatalogueReviewPreview />
        <AdminCatalogueManagerPreview />
        <AdminUserAuditPreview />
        <AdminBookingDisputePreview />

        <div className="mt-8 grid gap-4 lg:grid-cols-2">
          {sections.map((section) => {
            const Icon = section.icon;
            return <section key={section.id} id={section.id} aria-labelledby={`${section.id}-heading`} className="scroll-mt-24 rounded-xl border bg-background p-5 sm:p-6">
              <div className="flex items-start gap-3">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary"><Icon className="size-4" aria-hidden="true" /></span>
                <div className="min-w-0 flex-1">
                  <h2 id={`${section.id}-heading`} className="font-semibold">{section.title}</h2>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{section.summary}</p>
                </div>
              </div>
              <p className="mt-4 rounded-lg border border-dashed px-3 py-2.5 text-sm text-muted-foreground">{section.state}</p>
              {section.href && section.linkLabel && <Link href={section.href} className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-primary underline underline-offset-4">{section.linkLabel}<ArrowRight className="size-4" aria-hidden="true" /></Link>}
            </section>;
          })}
        </div>

        <div className="mt-5 rounded-xl border bg-muted/25 p-4 text-xs leading-relaxed text-muted-foreground">
          A production administrator workspace needs server-side role checks, least-privilege access, and audit records for sensitive actions. None of those controls are part of this UI preview.
        </div>
      </Container>
    </section>
  );
}
