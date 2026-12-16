import { cn } from "@/utils/cn";

/** Three diagonal CMYK bands. `corner` fills a top-left corner, `band` fills a right edge. */
export function Stripes({ shape, className }: { shape: "corner" | "band"; className?: string }) {
  return shape === "corner" ? (
    <svg aria-hidden viewBox="0 0 124 96" preserveAspectRatio="xMinYMin meet" className={cn("pointer-events-none", className)}>
      <path fill="#00bfea" d="M0 0H42L0 48Z" />
      <path fill="#ec008c" d="M42 0H82L0 94V48Z" />
      <path fill="#ffd600" d="M82 0H124L14 78Z" />
    </svg>
  ) : (
    <svg aria-hidden viewBox="0 0 210 106" preserveAspectRatio="none" className={cn("pointer-events-none", className)}>
      <path fill="#00bfea" d="M85 0H142L52 106H0Z" />
      <path fill="#ec008c" d="M142 0H199L109 106H52Z" />
      <path fill="#ffd600" d="M199 0H210V106H109Z" />
    </svg>
  );
}
