import Link from "next/link";

export function EmptyState({
  message,
  actionLabel,
  actionHref,
}: {
  message: string;
  actionLabel: string;
  actionHref: string;
}) {
  return (
    <div className="rounded-md border border-dashed px-6 py-12 text-center">
      <p className="text-sm text-muted-foreground">{message}</p>
      <Link href={actionHref} className="mt-3 inline-block text-sm font-medium hover:underline">
        {actionLabel}
      </Link>
    </div>
  );
}
