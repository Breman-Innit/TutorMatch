import type { Metadata } from "next";
import { Container } from "@/components/site/container";
import { TutorApplicationWizard } from "@/components/site/tutor-application-wizard";

export const metadata: Metadata = {
  title: "Become a tutor",
  description: "Use your TutorMatch account to preview a peer tutor application.",
};

export default function BecomeATutorPage() {
  return (
    <section className="py-8 sm:py-12 lg:py-16">
      <Container>
        <div className="mx-auto max-w-4xl">
          <p className="text-sm font-medium text-primary">Tutor application</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">Become a TutorMatch tutor</h1>
          <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">Use your existing account to choose courses, set your availability, and prepare your results for review. Student verification is required before you can apply.</p>
          <div className="mt-6 rounded-xl border bg-muted/30 px-4 py-3 text-sm text-muted-foreground sm:px-5">
            You can explore and review the application steps here. The preview stays in your browser and is not submitted or saved.
          </div>
          <div className="mt-8"><TutorApplicationWizard /></div>
        </div>
      </Container>
    </section>
  );
}
