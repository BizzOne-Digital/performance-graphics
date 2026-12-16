import { z } from "zod";
import { CONTACT_METHODS, CUSTOMER_TYPES } from "@/lib/config";

const optional = (max: number) => z.string().trim().max(max, `Use ${max} characters or fewer`);
const required = (label: string, max: number, min = 1) =>
  z.string().trim().min(min, min > 1 ? `${label} needs at least ${min} characters` : `Enter your ${label.toLowerCase()}`).max(max, `Use ${max} characters or fewer`);

/** Shared by the browser form and the API route. */
export const inquirySchema = z.object({
  name: required("Full name", 80, 2),
  company: optional(120),
  email: z.email("Enter a valid email address").max(160),
  phone: z.string().trim().regex(/^(?=(?:\D*\d){7,15}\D*$)[\d+().\s\-x]{7,40}$/i, "Enter a valid phone number"),
  customerType: z.enum(CUSTOMER_TYPES, { error: "Choose a customer type" }),
  service: z.string().min(1, "Choose a service").max(80),
  location: required("Project location", 160, 2),
  contactMethod: z.enum(CONTACT_METHODS, { error: "Choose how we should contact you" }),
  message: z.string().trim().min(10, "Tell us a little more about the project (at least 10 characters)").max(4000, "Use 4,000 characters or fewer"),
  consent: z.literal("yes", { error: "Please agree so we can contact you about this request" }),
});

export const reviewSchema = z.object({
  name: required("Name", 80, 2),
  company: optional(120),
  email: z.email("Enter a valid email address").max(160),
  service: optional(80),
  rating: z.union([z.literal(""), z.enum(["1", "2", "3", "4", "5"])]),
  content: z.string().trim().min(20, "Please write at least 20 characters").max(1500, "Use 1,500 characters or fewer"),
  consent: z.literal("yes", { error: "Please confirm before submitting" }),
});

/** Hidden field that people never see. Only automated scripts fill it in. */
export const HONEYPOT = "fax_number";

export const passwordSchema = z
  .string()
  .min(12, "Use at least 12 characters")
  .max(72, "Use 72 characters or fewer");
