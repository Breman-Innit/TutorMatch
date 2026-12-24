"use client";

import { motion, type Variants } from "motion/react";
import { ease } from "@/lib/motion";

const viewport = { once: true, margin: "-80px" } as const;

export function Reveal({
  children,
  className,
  delay = 0,
  onMount = false,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  /** Animate on load instead of on scroll (use for above-the-fold content). */
  onMount?: boolean;
}) {
  const target = { opacity: 1, y: 0 };
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 16 }}
      {...(onMount ? { animate: target } : { whileInView: target, viewport })}
      transition={{ duration: 0.6, ease, delay }}
    >
      {children}
    </motion.div>
  );
}

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease } },
};

export function Stagger({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div
      className={className}
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={viewport}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div className={className} variants={item}>
      {children}
    </motion.div>
  );
}

export function HeroHeadline({ text, className }: { text: string; className?: string }) {
  return (
    <motion.h1
      className={className}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease }}
    >
      {text}
    </motion.h1>
  );
}
