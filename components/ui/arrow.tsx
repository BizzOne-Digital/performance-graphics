import { ArrowRight } from "lucide-react";

/** Nudges forward when its parent button or link is hovered. */
export const Arrow = () => (
  <ArrowRight aria-hidden className="size-[1.15em] shrink-0 transition-transform duration-200 ease-out-soft group-hover/btn:translate-x-1" />
);
