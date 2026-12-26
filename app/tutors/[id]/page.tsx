import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, BadgeCheck, Star } from "lucide-react";
import { Container } from "@/components/site/container";
import { TutorBookingPanel } from "@/components/site/tutor-booking-panel";
import { sampleCourses, sampleTutors } from "@/lib/sample-data";

type PageProps = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const tutor = sampleTutors.find((item) => item.id === id);
  return { title: tutor ? `${tutor.name} | Tutor profile` : "Tutor profile" };
}

export default async function TutorProfilePage({ params }: PageProps) {
  const { id } = await params;
  const tutor = sampleTutors.find((item) => item.id === id);
  if (!tutor) notFound();

  const coursesByCode = new Map(sampleCourses.map((course) => [course.code, course.name]));
  return (
    <section className="py-8 sm:py-12">
      <Container>
        <Link href="/tutors" className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground">
          <ArrowLeft className="size-4" aria-hidden="true" /> Back to tutors
        </Link>

        <p className="mt-4 rounded-lg border bg-muted/30 px-4 py-3 text-xs leading-relaxed text-muted-foreground">Sample tutor profile: course approvals, reviews, rates, and available times are preview data, not live records.</p>

        <div className="mt-6 grid items-start gap-6 lg:grid-cols-[1fr_360px]">
          <div className="grid gap-6">
            <section className="rounded-xl border bg-background p-5 sm:p-7">
              <div className="flex flex-wrap items-start gap-4">
                <div className="relative size-16 shrink-0 overflow-hidden rounded-full bg-sky-100">
                  <Image src={tutor.photo} alt={tutor.name} fill sizes="64px" priority className="object-cover" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-primary">Student tutor</p>
                  <div className="mt-1 flex flex-wrap items-center gap-2"><h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">{tutor.name}</h1><BadgeCheck className="size-5 text-primary" aria-label="Sample course approval" /></div>
                  <p className="mt-1 text-sm text-muted-foreground">{tutor.programme} · Level {tutor.level}</p>
                  <p className="mt-3 flex items-center gap-1.5 text-sm"><Star className="size-4 fill-amber-400 text-amber-400" aria-hidden="true" /><span className="font-medium">{tutor.rating.toFixed(1)}</span><span className="text-muted-foreground">from {tutor.reviews} student reviews</span></p>
                </div>
              </div>
              <div className="mt-6 border-t pt-5">
                <h2 className="text-base font-semibold">About</h2>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">I help students understand challenging topics step by step, work through examples, and build confidence in their courses.</p>
              </div>
            </section>

            <section className="rounded-xl border bg-background p-5 sm:p-7">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div><h2 className="text-base font-semibold">Sample course approvals</h2><p className="mt-1 text-sm text-muted-foreground">Example courses this tutor is approved to help with.</p></div>
                <BadgeCheck className="size-5 text-primary" aria-hidden="true" />
              </div>
              <ul className="mt-5 divide-y border-y">
                {tutor.courses.map((code) => (
                  <li key={code} className="flex items-center justify-between gap-4 py-3.5">
                    <span><span className="block text-sm font-medium">{coursesByCode.get(code) ?? code}</span><span className="mt-0.5 block text-xs text-muted-foreground">{code}</span></span>
                    <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-primary/5 px-2.5 py-1 text-xs font-medium text-primary"><BadgeCheck className="size-3.5" aria-hidden="true" /> Approved</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-xl border bg-background p-5 sm:p-7">
              <h2 className="text-base font-semibold">Session details</h2>
              <dl className="mt-4 grid gap-4 sm:grid-cols-2">
                <div><dt className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Meeting options</dt><dd className="mt-1 text-sm">{tutor.formats.join(" or ")}</dd></div>
                <div><dt className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Availability</dt><dd className="mt-1 text-sm">{tutor.availability}</dd></div>
              </dl>
            </section>
          </div>

          <TutorBookingPanel tutor={tutor} />
        </div>
      </Container>
    </section>
  );
}
