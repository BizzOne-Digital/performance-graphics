"use client";
import * as Primitive from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { cn } from "@/utils/cn";

export const Dialog = Primitive.Root;
export const DialogClose = Primitive.Close;
export const DialogTitle = Primitive.Title;
export const DialogDescription = Primitive.Description;

export const overlayClass =
  "fixed inset-0 z-50 bg-ink/70 data-[state=closed]:animate-overlay-out data-[state=open]:animate-overlay-in";

export function DialogContent({ className, children, ...props }: React.ComponentProps<typeof Primitive.Content>) {
  return (
    <Primitive.Portal>
      <Primitive.Overlay className={cn(overlayClass, "grid place-items-end overflow-y-auto overscroll-contain sm:place-items-center sm:p-6")}>
        <Primitive.Content
          className={cn(
            "relative w-full bg-white shadow-2xl max-sm:mt-10 max-sm:rounded-t-lg sm:max-w-2xl sm:rounded-lg",
            "data-[state=closed]:animate-panel-out data-[state=open]:animate-panel-in focus:outline-none",
            className,
          )}
          {...props}
        >
          {children}
          <Primitive.Close className="absolute top-3 right-3 grid size-11 place-items-center rounded-md text-slate transition-colors hover:bg-ink/7 hover:text-ink" aria-label="Close">
            <X aria-hidden className="size-5" />
          </Primitive.Close>
        </Primitive.Content>
      </Primitive.Overlay>
    </Primitive.Portal>
  );
}
