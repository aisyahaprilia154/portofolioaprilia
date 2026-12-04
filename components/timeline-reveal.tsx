"use client";

import { useInView } from "framer-motion";
import { useRef, type ReactNode } from "react";

export function TimelineReveal({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.1 });
  return <div ref={ref} className={seen ? "timeline-entered" : undefined}>{children}</div>;
}
