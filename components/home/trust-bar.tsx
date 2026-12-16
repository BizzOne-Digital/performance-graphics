import { Icon } from "@/components/ui/icon";
import type { PageContent } from "@/lib/content/defaults";

const COLORS = ["text-cyan", "text-magenta", "text-[#e0b800]"];

export function TrustBar({ items }: { items: PageContent["home"]["trust"]["items"] }) {
  return (
    <section aria-label="Why customers trust us" className="border-b border-line bg-white">
      <ul className="wrap grid divide-line py-4 max-lg:divide-y lg:grid-cols-3 lg:divide-x lg:py-9">
        {items.map((item, i) => (
          <li key={item.title} className="flex gap-4 py-5 lg:px-7 lg:py-1 lg:first:pl-0 lg:last:pr-0">
            <Icon name={item.icon} className={`size-10 shrink-0 ${COLORS[i % 3]}`} />
            <div>
              <h2 className="text-lg leading-snug">{item.title}</h2>
              <p className="mt-1 text-[0.95rem] leading-relaxed text-slate">{item.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
