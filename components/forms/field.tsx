import { cn } from "@/utils/cn";

type Props = {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  required?: boolean;
  className?: string;
  /** Receives the ids and states needed to link the control to its label and messages. */
  children: (control: { id: string; "aria-invalid"?: true; "aria-describedby"?: string; "aria-required"?: true }) => React.ReactNode;
};

export function Field({ id, label, error, hint, required, className, children }: Props) {
  const describedBy = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ");
  return (
    <div className={cn("min-w-0", className)}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold">
        {label}
        {required && <span aria-hidden className="text-magenta-deep"> *</span>}
      </label>
      {children({
        id,
        ...(error ? { "aria-invalid": true as const } : {}),
        ...(describedBy ? { "aria-describedby": describedBy } : {}),
        ...(required ? { "aria-required": true as const } : {}),
      })}
      {hint && <p id={`${id}-hint`} className="mt-1.5 text-sm text-slate">{hint}</p>}
      {error && <p id={`${id}-error`} className="mt-1.5 text-sm font-medium text-[#b3122c]">{error}</p>}
    </div>
  );
}

export const FormAlert = ({ message }: { message: string }) =>
  message ? (
    <p role="alert" className="rounded-md border border-[#c4122f]/35 bg-[#fdf0f2] px-4 py-3 text-[0.95rem] font-medium text-[#8f0e23]">
      {message}
    </p>
  ) : null;
