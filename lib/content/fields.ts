import { z } from "zod";
import type { PublicFolder } from "@/lib/config";

/**
 * One field description drives both the admin form control and the server-side
 * validator, so the two can never drift apart.
 */
type Base = { key: string; label: string; hint?: string; required?: boolean };
export type FieldDef =
  | (Base & { type: "text" | "textarea"; max: number })
  | (Base & { type: "slug" | "email" | "url" | "tel" })
  | (Base & { type: "image"; folder: PublicFolder })
  | (Base & { type: "select"; options: readonly (string | { value: string; label: string })[] })
  | (Base & { type: "switch" })
  | (Base & { type: "number"; min: number; max: number; nullable?: boolean })
  | (Base & { type: "strings"; max: number; maxItems: number })
  | (Base & { type: "objects"; fields: FieldDef[]; maxItems: number; itemLabel: string });

/** Image values must point at bundled assets or this site's upload endpoint. */
export const IMAGE_URL_PATTERN =
  /^\/(images\/[\w-]+\.(webp|avif|png|jpg|jpeg)|api\/uploads\/(products|gallery|pages|misc)\/[\w-]+\.(webp|avif|png|jpg)|[\w-]+\.svg)$/;

function fieldSchema(f: FieldDef): z.ZodType {
  switch (f.type) {
    case "text":
    case "textarea": {
      const s = z.string().trim().max(f.max, `Use ${f.max} characters or fewer`);
      return f.required ? s.min(1, `${f.label} is required`) : s;
    }
    case "slug":
      return z
        .string()
        .trim()
        .min(2, "Enter a page anchor")
        .max(80)
        .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "Use lowercase letters, numbers and hyphens only");
    case "email": {
      const s = z.email("Enter a valid email address").max(160);
      return f.required ? s : z.union([z.literal(""), s], { error: "Enter a valid email address" });
    }
    case "tel":
      return z
        .string()
        .trim()
        .regex(f.required ? /^[\d+().\s-]{7,30}$/ : /^([\d+().\s-]{7,30})?$/, "Enter a valid phone number");
    case "url":
      return z
        .string()
        .trim()
        .max(300)
        .refine((v) => {
          if (!v) return !f.required;
          try {
            return new URL(v).protocol === "https:";
          } catch {
            return false;
          }
        }, "Enter a full address starting with https://");
    case "image":
      return z
        .string()
        .trim()
        .refine((v) => (v ? IMAGE_URL_PATTERN.test(v) : !f.required), `${f.label} is required`);
    case "select": {
      const values = f.options.map((o) => (typeof o === "string" ? o : o.value));
      return z.string().refine((v) => values.includes(v), `Choose an option for ${f.label}`);
    }
    case "switch":
      return z.boolean();
    case "number": {
      const n = z.number({ error: "Enter a number" }).int().min(f.min).max(f.max);
      return f.nullable ? n.nullable() : n;
    }
    case "strings":
      return z.array(z.string().trim().min(1, "Fill in or remove this line").max(f.max)).max(f.maxItems);
    case "objects":
      return z.array(fieldsSchema(f.fields)).max(f.maxItems);
  }
}

export function fieldsSchema(fields: FieldDef[]) {
  return z.object(Object.fromEntries(fields.map((f) => [f.key, fieldSchema(f)])));
}

/** Flattens zod issues to { "section.items.0.title": "message" }. */
export function issuesToErrors(error: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of error.issues) out[issue.path.join(".")] ??= issue.message;
  return out;
}

export type Values = Record<string, unknown>;

export function emptyValue(f: FieldDef): unknown {
  if (f.type === "switch") return false;
  if (f.type === "number") return f.nullable ? null : f.min;
  if (f.type === "strings" || f.type === "objects") return [];
  if (f.type === "select") {
    const first = f.options[0];
    return typeof first === "string" ? first : (first?.value ?? "");
  }
  return "";
}

export const emptyValues = (fields: FieldDef[]): Values =>
  Object.fromEntries(fields.map((f) => [f.key, emptyValue(f)]));
