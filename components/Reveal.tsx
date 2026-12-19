"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

/**
 * A single, quiet fade-in used on the inner pages only. The homepage keeps the
 * prototype's original behaviour. Reduced motion is handled by MotionProvider;
 * a <noscript> rule in the root layout keeps content visible without JavaScript.
 */
export default function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      data-reveal=""
      className={className}
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
