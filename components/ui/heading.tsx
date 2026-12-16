import { cn } from "@/utils/cn";

/** Colours the highlighted phrase inside a heading when the words match. */
export function Highlighted({ text, phrase, className }: { text: string; phrase?: string; className: string }) {
  const at = phrase ? text.toLowerCase().lastIndexOf(phrase.toLowerCase()) : -1;
  if (!phrase || at < 0) return text;
  return (
    <>
      {text.slice(0, at)}
      <span className={className}>{text.slice(at, at + phrase.length)}</span>
      {text.slice(at + phrase.length)}
    </>
  );
}

type Props = {
  heading: string;
  highlight?: string;
  text?: string;
  dark?: boolean;
  id?: string;
  className?: string;
};

export function SectionHeading({ heading, highlight, text, dark, id, className }: Props) {
  return (
    <div className={cn("max-w-5xl", className)}>
      <h2 id={id} className={cn("text-[clamp(1.9rem,3.6vw,3rem)] leading-[1.1]", dark && "text-white")}>
        <Highlighted text={heading} phrase={highlight} className={dark ? "text-cyan" : "text-magenta"} />
      </h2>
      {text && <p className={cn("mt-3 max-w-2xl text-lg leading-relaxed", dark ? "text-white/78" : "text-slate")}>{text}</p>}
    </div>
  );
}
