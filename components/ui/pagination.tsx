import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { cn } from "@/utils/cn";

type Props = { page: number; pages: number; path: string; params?: Record<string, string | undefined> };

export function Pagination({ page, pages, path, params = {} }: Props) {
  if (pages <= 1) return null;
  const href = (n: number) => {
    const query = new URLSearchParams(Object.entries({ ...params, page: n > 1 ? String(n) : undefined }).filter((e): e is [string, string] => Boolean(e[1])));
    return query.size ? `${path}?${query}` : path;
  };
  const item = "grid size-11 place-items-center rounded-md border border-line font-semibold transition-colors hover:border-ink";
  const around = Array.from({ length: pages }, (_, i) => i + 1).filter((n) => n === 1 || n === pages || Math.abs(n - page) <= 1);
  return (
    <nav aria-label="Pagination" className="mt-10 flex flex-wrap items-center justify-center gap-2">
      {page > 1 && <Link href={href(page - 1)} aria-label="Previous page" className={item}><ChevronLeft aria-hidden className="size-5" /></Link>}
      {around.map((n, i) => (
        <span key={n} className="flex items-center gap-2">
          {i > 0 && n - around[i - 1] > 1 && <span aria-hidden>...</span>}
          <Link href={href(n)} aria-label={`Page ${n}`} aria-current={n === page ? "page" : undefined} className={cn(item, n === page && "border-ink bg-ink text-white")}>{n}</Link>
        </span>
      ))}
      {page < pages && <Link href={href(page + 1)} aria-label="Next page" className={item}><ChevronRight aria-hidden className="size-5" /></Link>}
    </nav>
  );
}
