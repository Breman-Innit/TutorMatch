"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Container } from "@/components/site/container";
import { footerLinks } from "@/lib/site";

export function Footer() {
  const pathname = usePathname();
  const isStudentArea = pathname === "/dashboard" || pathname === "/tutors" || pathname.startsWith("/tutors/") || pathname === "/tutor-dashboard";

  if (isStudentArea) {
    return (
      <footer className="mt-auto border-t">
        <Container className="flex flex-wrap items-center justify-between gap-2 py-5 text-xs text-muted-foreground">
          <span>© {new Date().getFullYear()} TutorMatch</span>
          <span>Pentecost University student community</span>
        </Container>
      </footer>
    );
  }

  return (
    <footer className="mt-16 border-t">
      <Container className="py-12">
        <div className="grid gap-10 md:grid-cols-[1.5fr_repeat(3,1fr)]">
          <div>
            <p className="text-lg font-semibold tracking-tight">TutorMatch</p>
            <p className="mt-2 max-w-xs text-sm text-muted-foreground">
              A frontend preview of peer tutoring for university students.
            </p>
          </div>
          {footerLinks.map((group) => (
            <div key={group.title}>
              <p className="text-sm font-medium">{group.title}</p>
              <ul className="mt-3 space-y-2">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-12 text-xs text-muted-foreground">
          © {new Date().getFullYear()} TutorMatch. Currently serving Pentecost University.
        </p>
      </Container>
    </footer>
  );
}
