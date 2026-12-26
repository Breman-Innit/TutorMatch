import type { Metadata } from "next";
import { Container } from "@/components/site/container";

export const metadata: Metadata = {
  title: "Terms of use",
  description: "Terms of use status for the TutorMatch preview.",
};

export default function TermsPage() {
  return (
    <section className="py-12 sm:py-16">
      <Container>
        <div className="mx-auto max-w-2xl">
          <p className="text-sm font-medium text-primary">TutorMatch policies</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight">Terms of use</h1>
          <div className="mt-6 rounded-xl border bg-muted/30 p-5 sm:p-6">
            <p className="font-medium">Terms are still being prepared.</p>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">Booking, payment, cancellation, refund, and dispute rules have not been finalized. TutorMatch is currently a frontend preview and does not create bookings or process payments.</p>
          </div>
        </div>
      </Container>
    </section>
  );
}
