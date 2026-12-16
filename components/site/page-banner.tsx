import Image from "next/image";
import { Stripes } from "@/components/ui/stripes";
import { IMAGE_FALLBACK, isUsableImage } from "@/utils/images";

/** The image is decorative here: the heading carries the meaning. */
export function PageBanner({ heading, text, image }: { heading: string; text: string; image?: string }) {
  return (
    <section className="on-dark relative isolate overflow-hidden bg-ink text-white">
      {image && <Image src={isUsableImage(image) ? image : IMAGE_FALLBACK} alt="" fill preload sizes="100vw" className="-z-20 object-cover" />}
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgb(16_21_28/0.95)_0%,rgb(16_21_28/0.82)_50%,rgb(16_21_28/0.45)_100%)]" />
      <Stripes shape="corner" className="absolute top-0 left-0 w-[4.5rem] lg:w-28" />
      <div className="wrap py-20 lg:py-28">
        <h1 className="max-w-[17em] text-[clamp(2.3rem,4.8vw,4rem)] leading-[1.05]">{heading}</h1>
        {text && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/88 lg:text-xl">{text}</p>}
      </div>
    </section>
  );
}
