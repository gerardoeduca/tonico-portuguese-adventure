import { z } from "zod";

const date = z.string().regex(/^\d{4}-\d{2}-\d{2}$/).refine((value) => {
  const parsed = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
}, "Revisa la fecha.");

export const offerSchema = z.object({
  early_cop: z.number().int().positive().max(100000000),
  early_crc: z.number().int().positive().max(100000000),
  regular_cop: z.number().int().positive().max(100000000),
  regular_crc: z.number().int().positive().max(100000000),
  early_start: date,
  early_end: date,
  regular_start: date,
  google_forms_url: z.string().trim().max(2000).refine((value) => {
    if (!value) return true;
    try {
      const url = new URL(value);
      return url.protocol === "https:" && !url.username && !url.password &&
        (url.hostname === "forms.gle" || (url.hostname === "docs.google.com" && url.pathname.startsWith("/forms/")));
    } catch { return false; }
  }, "Usa un enlace HTTPS de Google Forms o deja el campo vacío."),
}).refine((value) => value.early_start <= value.early_end && value.regular_start > value.early_end,
  "La tarifa regular debe comenzar después de la promoción.");

export type CourseOffer = z.infer<typeof offerSchema>;

export const interestSchema = z.object({
  country: z.enum(["CO", "CR"]),
  audience: z.enum(["adults", "kids"]),
  days: z.array(z.enum(["weekdays", "saturday", "sunday"])).min(1, "Elige al menos un día.").max(3),
  time_windows: z.array(z.enum(["morning", "afternoon", "evening", "flexible"])).min(1, "Elige al menos una franja.").max(4),
  trap: z.string().max(200).default(""),
});

export const dayLabels = { weekdays: "Entre semana", saturday: "Sábado", sunday: "Domingo" };
export const timeLabels = { morning: "Mañana", afternoon: "Tarde", evening: "Noche", flexible: "Disponibilidad flexible" };
export function formatOfferDate(value: string) {
  return new Intl.DateTimeFormat("es", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${value}T00:00:00Z`));
}
export function formatPrice(value: number, currency: "COP" | "CRC") {
  return `${currency === "COP" ? "$" : "₡"}${new Intl.NumberFormat("es-CO", { maximumFractionDigits: 0 }).format(value)} ${currency}`;
}