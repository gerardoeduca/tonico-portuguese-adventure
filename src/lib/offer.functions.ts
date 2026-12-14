import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { interestSchema, offerSchema } from "./offer";

export const getCourseOffer = createServerFn({ method: "GET" }).handler(async () => {
  const { readCourseOffer } = await import("./offer.server");
  return readCourseOffer();
});

export const saveCourseOffer = createServerFn({ method: "POST" })
  .inputValidator((data) => offerSchema.parse(data))
  .middleware([requireSupabaseAuth])
  .handler(async ({ context, data }) => {
    const { data: admin } = await context.supabase.rpc("has_role", { _role: "admin", _user_id: context.userId });
    if (!admin) throw new Error("Solo el administrador puede editar la oferta.");
    const { data: saved, error } = await context.supabase.from("course_launch_offer").update(data).eq("id", "portugues").select("id").single();
    if (error || !saved) throw new Error("No pudimos guardar la oferta.");
    return { ok: true };
  });

export const submitCourseInterest = createServerFn({ method: "POST" })
  .inputValidator((data) => interestSchema.parse(data))
  .handler(async ({ data }) => {
    // Anonymous, deliberately no identity/contact details; never enrolls or charges.
    if (data.trap) return { ok: true };
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("course_interest_responses").insert({
      country: data.country, audience: data.audience,
      days: [...new Set(data.days)], time_windows: [...new Set(data.time_windows)],
    });
    if (error) throw new Error("No pudimos guardar tu respuesta. Inténtalo de nuevo.");
    return { ok: true };
  });