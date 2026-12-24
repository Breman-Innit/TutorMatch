import Link from "next/link";
import { Star } from "lucide-react";
import type { TutorPreview } from "@/lib/sample-data";

export function TutorCard({ tutor }: { tutor: TutorPreview }) {
  return (
    <Link
      href={`/tutors/${tutor.id}`}
      className="group block transition-transform duration-300 ease-brand hover:-translate-y-1"
    >
      <div
        className="aspect-square overflow-hidden rounded-md bg-muted"
        role="img"
        aria-label={`Profile photo placeholder for ${tutor.name}`}
      >
        <div className="flex size-full items-center justify-center text-3xl font-semibold text-muted-foreground transition-transform duration-500 ease-brand group-hover:scale-105">
          {tutor.name.charAt(0)}
        </div>
      </div>
      <p className="mt-3 truncate text-sm font-medium group-hover:underline underline-offset-4">{tutor.name}</p>
      <p className="truncate text-sm text-muted-foreground">
        {tutor.programme}, Level {tutor.level}
      </p>
      <p className="mt-1 flex items-center gap-1 text-sm text-muted-foreground">
        <Star className="size-3.5 fill-current" aria-hidden />
        <span className="text-foreground">{tutor.rating.toFixed(1)}</span>
        <span>({tutor.reviews})</span>
        <span className="ml-auto">GH₵{tutor.price}/hr</span>
      </p>
    </Link>
  );
}
