import Link from "next/link";
import { cn } from "@/utils/cn";

export function PageHeader({ title, text, children }: { title: string; text?: string; children?: React.ReactNode }) {
  return (
    <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-3xl">{title}</h1>
        {text && <p className="mt-1.5 max-w-2xl text-slate">{text}</p>}
      </div>
      {children && <div className="flex flex-wrap gap-2.5">{children}</div>}
    </div>
  );
}

export const Panel = ({ className, ...props }: React.ComponentProps<"section">) => (
  <section className={cn("rounded-lg border border-line bg-white", className)} {...props} />
);

const TONES: Record<string, string> = {
  New: "bg-[#d6f5fd] text-[#00536a]",
  Contacted: "bg-[#fff5bf] text-[#5c4b00]",
  "In Progress": "bg-[#fde0f0] text-[#8c0053]",
  Completed: "bg-[#dcf3e2] text-[#14532d]",
  Archived: "bg-line text-slate",
  pending: "bg-[#fff5bf] text-[#5c4b00]",
  approved: "bg-[#dcf3e2] text-[#14532d]",
  rejected: "bg-line text-slate",
};

export const Badge = ({ value }: { value: string }) => (
  <span className={cn("inline-block rounded px-2.5 py-1 text-sm font-semibold whitespace-nowrap capitalize", TONES[value] ?? "bg-line")}>{value}</span>
);

export const Empty = ({ title, text, children }: { title: string; text: string; children?: React.ReactNode }) => (
  <div className="px-6 py-14 text-center">
    <h2 className="text-xl">{title}</h2>
    <p className="mx-auto mt-1.5 max-w-md text-slate">{text}</p>
    {children && <div className="mt-5">{children}</div>}
  </div>
);

export const BackLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <Link href={href} className="mb-3 inline-block py-1 font-medium text-cyan-deep underline-offset-4 hover:underline">{children}</Link>
);
