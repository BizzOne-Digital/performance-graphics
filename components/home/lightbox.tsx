"use client";
import * as Dialog from "@radix-ui/react-dialog";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { CmsImage } from "@/components/ui/cms-image";
import type { PublicGalleryItem } from "@/lib/data/public";

type Props = { items: PublicGalleryItem[]; index: number; onChange: (index: number) => void; onClose: () => void };
const control = "grid size-12 place-items-center rounded-md bg-white/10 text-white transition-colors hover:bg-white hover:text-ink";

export default function Lightbox({ items, index, onChange, onClose }: Props) {
  const item = items[index];
  const move = (by: number) => onChange((index + by + items.length) % items.length);
  return (
    <Dialog.Root open onOpenChange={(open) => !open && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 animate-overlay-in bg-ink/95" />
        <Dialog.Content
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") move(1);
            if (e.key === "ArrowLeft") move(-1);
          }}
          className="on-dark fixed inset-0 z-50 flex animate-panel-in flex-col gap-4 p-4 text-white focus:outline-none sm:p-6"
        >
          <div className="flex justify-end"><Dialog.Close aria-label="Close image" className={control}><X aria-hidden /></Dialog.Close></div>
          <div className="relative min-h-0 flex-1">
            <CmsImage key={item.id} src={item.image} alt={item.imageAlt} fill sizes="100vw" className="animate-overlay-in object-contain" />
          </div>
          <div className="mx-auto flex w-full max-w-5xl items-center gap-4">
            <div className="flex-1" aria-live="polite">
              <Dialog.Title className="text-xl">{item.title}</Dialog.Title>
              <Dialog.Description className="mt-1 text-white/85">
                {item.description} {item.illustrative && "Illustrative image, not a completed client project."}
              </Dialog.Description>
            </div>
            {items.length > 1 && (
              <div className="flex shrink-0 gap-2">
                <button type="button" aria-label="Previous image" onClick={() => move(-1)} className={control}><ChevronLeft aria-hidden /></button>
                <button type="button" aria-label="Next image" onClick={() => move(1)} className={control}><ChevronRight aria-hidden /></button>
              </div>
            )}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
