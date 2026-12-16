import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/utils/cn";

export const buttonVariants = cva(
  "group/btn inline-flex shrink-0 items-center justify-center gap-2.5 rounded-md border-2 text-center font-semibold leading-tight transition-[background-color,border-color,color,transform] duration-200 ease-out-soft active:translate-y-px disabled:pointer-events-none disabled:opacity-60",
  {
    variants: {
      variant: {
        primary: "border-transparent bg-cyan text-ink hover:bg-[#33d0f4]",
        dark: "border-transparent bg-ink text-white hover:bg-[#2a343f]",
        outline: "border-ink/80 text-ink hover:border-ink hover:bg-ink hover:text-white",
        light: "border-white/85 text-white hover:bg-white hover:text-ink",
        ghost: "border-transparent text-ink hover:bg-ink/7",
        danger: "border-transparent bg-[#c4122f] text-white hover:bg-[#a30f27]",
      },
      size: { sm: "min-h-10 px-3.5 text-sm", md: "min-h-12 px-6 text-base", lg: "min-h-14 px-7 text-base sm:text-lg" },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

type Props = React.ComponentProps<"button"> & VariantProps<typeof buttonVariants> & { asChild?: boolean };

export function Button({ className, variant, size, asChild, type, ...props }: Props) {
  const Comp = asChild ? Slot : "button";
  return <Comp className={cn(buttonVariants({ variant, size }), className)} {...(asChild ? {} : { type: type ?? "button" })} {...props} />;
}
