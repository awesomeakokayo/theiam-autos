"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

export function ImageReveal({
  children,
  className,
  delay = 0,
  scale = 1.06,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  scale?: number;
}) {
  const reduce = useReducedMotion();
  const classes = cn("absolute inset-0", className);

  if (reduce) {
    return (
      <div data-reveal className={classes}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      data-reveal
      className={classes}
      initial={{ scale }}
      whileInView={{ scale: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 1.35, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}
