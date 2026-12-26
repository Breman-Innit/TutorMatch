import type { Metadata } from "next";
import { Container } from "@/components/site/container";

export const metadata: Metadata = {
  title: "Privacy information",
  description: "Privacy policy status for the TutorMatch preview.",
};

export default function PrivacyPage() {
  return (
    <section className="py-12 sm:py-16">
      <Container>
        <div className="mx-auto max-w-2xl">
          <p className="text-sm font-medium text-primary">TutorMatch policies</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight">Privacy information</h1>
          <div className="mt-6 rounded-xl border bg-muted/30 p-5 sm:p-6">
            <p className="font-medium">A final privacy policy is not available yet.</p>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">TutorMatch is currently a frontend preview. Forms do not send or save their contents. Do not enter real student ID details or upload real identity documents.</p>
          </div>
        </div>
      </Container>
    </section>
  );
}
