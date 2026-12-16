"use client";
import { domAnimation, LazyMotion, MotionConfig } from "framer-motion";
import * as m from "framer-motion/m";

const ease = [0.22, 1, 0.36, 1] as const;

/** Loads only the animation features this site uses. */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}

type Props = { children: React.ReactNode; className?: string; delay?: number; from?: "below" | "left" | "right" };

/** Fades content in once as it enters the screen. */
export function Reveal({ children, className, delay = 0, from = "below" }: Props) {
  const offset = from === "below" ? { y: 26 } : { x: from === "left" ? -32 : 32 };
  return (
    <m.div
      data-reveal
      className={className}
      initial={{ opacity: 0, ...offset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -60px 0px" }}
      transition={{ duration: 0.6, delay, ease }}
    >
      {children}
    </m.div>
  );
}
