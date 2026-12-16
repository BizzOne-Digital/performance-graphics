import type { Metadata } from "next";
import { PageBanner } from "@/components/site/page-banner";
import { getPage } from "@/lib/data/public";
import { pageMetadata } from "@/lib/seo";
import { paragraphs } from "@/utils/format";

export const generateMetadata = (): Promise<Metadata> => pageMetadata("privacy", "/privacy");

export default async function PrivacyPage() {
  const { content: c } = await getPage("privacy");
  return (
    <>
      <PageBanner {...c.banner} />
      <div className="wrap section-y">
        <div className="grid max-w-[68ch] gap-10">
          {c.body.items.map((item) => (
            <section key={item.title}>
              <h2 className="text-2xl">{item.title}</h2>
              {paragraphs(item.text).map((p) => <p key={p} className="mt-3 text-lg leading-relaxed text-ink/85">{p}</p>)}
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
