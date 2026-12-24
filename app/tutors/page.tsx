import type { Metadata } from "next";
import { BadgeCheck, BookOpenCheck } from "lucide-react";
import { Container } from "@/components/site/container";
import { TutorDirectory } from "@/components/site/tutor-directory";
import { sampleTutors } from "@/lib/sample-data";

export const metadata: Metadata = {
  title: "Find a tutor",
  description: "Find a peer tutor for your Pentecost University courses.",
};

export default function TutorsPage() {
  return (
    <section className="py-10 sm:py-14 lg:py-16">
      <Container>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-primary">Your student community</p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">Find your tutor</h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">Get course-specific help from students who have already taken the class.</p>
          </div>
          <div className="hidden items-center gap-2 rounded-full border bg-background px-3.5 py-2 text-xs text-muted-foreground sm:inline-flex">
            <BookOpenCheck className="size-4 text-primary" aria-hidden="true" /> Pentecost University
          </div>
        </div>

        <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2 border-y py-3 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1.5"><BadgeCheck className="size-4 text-primary" aria-hidden="true" /> Tutors approved for the courses they teach</span>
          <span>Choose online or in-person sessions</span>
          <span>See rates before you book</span>
        </div>

        <div className="mt-6">
          <TutorDirectory tutors={sampleTutors} />
        </div>
      </Container>
    </section>
  );
}
