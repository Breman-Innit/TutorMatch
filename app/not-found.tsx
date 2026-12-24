import type { Metadata } from "next";
import { Container } from "@/components/site/container";
import { EmptyState } from "@/components/ui/empty-state";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <Container className="py-16">
      <h1 className="mb-6 text-3xl font-semibold tracking-tight">Page not found</h1>
      <EmptyState
        message="The page you are looking for does not exist or has moved."
        actionLabel="Back to home"
        actionHref="/"
      />
    </Container>
  );
}
