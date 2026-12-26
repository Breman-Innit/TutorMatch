"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Menu, UserRound, X } from "lucide-react";
import { Container } from "@/components/site/container";
import { buttonStyles } from "@/components/ui/button";
import { navLinks } from "@/lib/site";
import { ease } from "@/lib/motion";
import { cn } from "@/lib/utils";

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const isStudentArea = pathname === "/dashboard" || pathname === "/tutors" || pathname.startsWith("/tutors/");
  const isTutorArea = pathname === "/tutor-dashboard";
  const isWorkspace = isStudentArea || isTutorArea;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b bg-background">
      {isWorkspace ? (
        <Container className="flex h-16 items-center justify-between">
          <Link href="/dashboard" className="text-lg font-semibold tracking-tight">TutorMatch</Link>
          <nav aria-label="Student workspace" className="hidden items-center gap-5 sm:flex">
            <Link href="/dashboard" aria-current={pathname === "/dashboard" ? "page" : undefined} className="text-sm text-muted-foreground hover:text-foreground">Dashboard</Link>
            <Link href="/tutors" aria-current={pathname === "/tutors" || pathname.startsWith("/tutors/") ? "page" : undefined} className="text-sm text-muted-foreground hover:text-foreground">Find tutors</Link>
            <Link href="/tutor-dashboard" aria-current={isTutorArea ? "page" : undefined} className="text-sm text-muted-foreground hover:text-foreground">Tutor workspace</Link>
          </nav>
          <Link href={isTutorArea ? "/tutor-dashboard" : "/dashboard"} className="inline-flex items-center gap-2 rounded-full border bg-muted/40 px-3 py-1.5 text-xs font-medium text-muted-foreground">
            <UserRound className="size-4" aria-hidden="true" /> {isTutorArea ? "Tutor workspace" : "Student workspace"}
          </Link>
        </Container>
      ) : (
        <>
          <Container className="flex h-16 items-center justify-between">
            <Link href="/" className="text-lg font-semibold tracking-tight">
              TutorMatch
            </Link>
            <nav aria-label="Main" className="hidden items-center gap-7 md:flex">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={pathname === link.href ? "page" : undefined}
                  className={cn(
                    "text-sm text-muted-foreground transition-colors hover:text-foreground hover:underline underline-offset-4",
                    pathname === link.href && "text-foreground",
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <Link href="/sign-in" className={buttonStyles({ className: "hidden md:inline-flex" })}>
              Sign in
            </Link>

            <button
              type="button"
              className={buttonStyles({ variant: "ghost", className: "w-10 px-0 md:hidden" })}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
            </button>
          </Container>

          <AnimatePresence initial={false}>
            {open && (
              <motion.nav
                id="mobile-menu"
                aria-label="Mobile"
                className="border-t bg-background md:hidden"
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease }}
              >
                <Container className="flex flex-col py-3">
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="rounded-md px-3 py-3 text-sm hover:bg-muted"
                    >
                      {link.label}
                    </Link>
                  ))}
                  <Link
                    href="/sign-in"
                    onClick={() => setOpen(false)}
                    className={buttonStyles({ size: "lg", className: "mt-3" })}
                  >
                    Sign in
                  </Link>
                </Container>
              </motion.nav>
            )}
          </AnimatePresence>
        </>
      )}
    </header>
  );
}
