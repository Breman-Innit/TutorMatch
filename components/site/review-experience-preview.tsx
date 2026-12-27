import { MessageSquareText, ShieldCheck, Star } from "lucide-react";

const sampleReviews = [
  {
    name: "Sample student A",
    course: "ACCT 201 - sample completed session",
    rating: 5,
    text: "The practice examples made the topic much easier to follow. We worked at a good pace and focused on the questions I brought.",
    response: "Thanks for coming prepared with questions. I'm glad the examples helped.",
  },
  {
    name: "Sample student B",
    course: "STAT 210 - sample completed session",
    rating: 4,
    text: "Clear explanations and a useful review of the main steps. I left knowing what to practise next.",
    response: "Thank you for the thoughtful feedback. Keep practising those examples.",
  },
];

function Rating({ value }: { value: number }) {
  return (
    <span className="inline-flex items-center gap-1" aria-label={`${value} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, index) => <Star key={index} className={`size-3.5 ${index < value ? "fill-amber-500 text-amber-600" : "text-muted-foreground/40"}`} aria-hidden="true" />)}
      <span className="ml-1 text-xs font-medium text-muted-foreground">{value}.0</span>
    </span>
  );
}

export function ReviewExperiencePreview({ role }: { role: "student" | "tutor" }) {
  const isStudent = role === "student";

  return (
    <section id="reviews" aria-labelledby={`reviews-heading-${role}`} className="scroll-mt-24 rounded-xl border bg-background p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="flex size-9 items-center justify-center rounded-full bg-primary/10 text-primary"><Star className="size-4" aria-hidden="true" /></span>
          <div><h2 id={`reviews-heading-${role}`} className="font-semibold">{isStudent ? "Session reviews" : "Ratings and reviews"}</h2><p className="mt-0.5 text-xs text-muted-foreground">Sample content - preview only</p></div>
        </div>
        <span className="rounded-full border bg-muted/40 px-2.5 py-1 text-xs font-medium text-muted-foreground">Fictional examples</span>
      </div>

      <div role="note" className="mt-4 flex gap-3 rounded-lg border bg-muted/25 p-3.5">
        <ShieldCheck className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
        <div>
          <p className="text-sm font-medium">Reviews unlock after a completed session</p>
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">In a live account, only a student with a completed booking could submit a review for that session. A pending, cancelled, or unfinished booking would not qualify. This preview has no booking records and cannot submit or save reviews.</p>
        </div>
      </div>

      {isStudent ? (
        <div className="mt-4 rounded-lg border border-dashed p-4">
          <p className="text-sm font-medium">Your eligible sessions</p>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">Completed session history is not connected, so there are no review invitations to show. A review form would appear here after an eligible session.</p>
        </div>
      ) : (
        <div className="mt-4 space-y-3">
          {sampleReviews.map((review) => (
            <article key={review.name} className="rounded-lg border p-4">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div><h3 className="text-sm font-medium">{review.name}</h3><p className="mt-1 text-xs text-muted-foreground">{review.course}</p></div>
                <Rating value={review.rating} />
              </div>
              <p className="mt-3 text-sm leading-relaxed">&ldquo;{review.text}&rdquo;</p>
              <div className="mt-3 rounded-md bg-muted/40 p-3">
                <p className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground"><MessageSquareText className="size-3.5" aria-hidden="true" /> Sample tutor response</p>
                <p className="mt-1.5 text-sm leading-relaxed">{review.response}</p>
              </div>
            </article>
          ))}
        </div>
      )}
      <p className="mt-3 text-xs leading-relaxed text-muted-foreground">Names and review text are fictional examples. No rating, review, or response is connected to an account or stored.</p>
    </section>
  );
}
