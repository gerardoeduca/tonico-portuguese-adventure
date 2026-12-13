import { describe, expect, it } from "vitest";
import { interestSchema, offerSchema } from "@/lib/offer";

const offer = { early_cop: 99000, early_crc: 15000, regular_cop: 119000, regular_crc: 18000,
  early_start: "2026-12-16", early_end: "2026-12-20", regular_start: "2026-12-21", google_forms_url: "" };

describe("Oferta y disponibilidad", () => {
  it("acepta las tarifas y fechas tentativas y un enlace todavía pendiente", () => {
    expect(offerSchema.parse(offer)).toEqual(offer);
  });
  it("permite editar las tarifas y fechas", () => {
    expect(offerSchema.parse({ ...offer, early_cop: 100000, early_end: "2026-12-22", regular_start: "2026-12-23" }).early_cop).toBe(100000);
  });
  it("rechaza períodos de promoción invertidos o solapados con la regular", () => {
    expect(offerSchema.safeParse({ ...offer, early_end: "2026-12-15" }).success).toBe(false);
    expect(offerSchema.safeParse({ ...offer, regular_start: "2026-12-20" }).success).toBe(false);
  });
  it("solo acepta enlaces HTTPS de Google Forms", () => {
    expect(offerSchema.safeParse({ ...offer, google_forms_url: "https://forms.gle/ejemplo" }).success).toBe(true);
    expect(offerSchema.safeParse({ ...offer, google_forms_url: "https://otro.example/" }).success).toBe(false);
  });
  it("guarda país y franjas generales sin exigir datos de pago ni cuenta", () => {
    expect(interestSchema.parse({ country: "CR", audience: "kids", days: ["saturday"], time_windows: ["morning"] })).toEqual({ country: "CR", audience: "kids", days: ["saturday"], time_windows: ["morning"], trap: "" });
  });
  it("requiere días y franjas para que la respuesta sirva al organizar los grupos", () => {
    expect(interestSchema.safeParse({ country: "CO", audience: "adults", days: [], time_windows: ["evening"] }).success).toBe(false);
    expect(interestSchema.safeParse({ country: "CO", audience: "adults", days: ["weekdays"], time_windows: [] }).success).toBe(false);
  });
});