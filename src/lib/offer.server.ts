import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";
import { offerSchema } from "./offer";

export async function readCourseOffer() {
  const key = process.env["SUPABASE_PUBLISHABLE_KEY"]!;
  const client = createClient<Database>(process.env["SUPABASE_URL"]!, key, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: { fetch: (input, init) => {
      const headers = new Headers(init?.headers);
      if (key.startsWith("sb_") && headers.get("Authorization") === `Bearer ${key}`) headers.delete("Authorization");
      headers.set("apikey", key);
      return fetch(input, { ...init, headers });
    } },
  });
  const { data, error } = await client.from("course_launch_offer").select("early_cop,early_crc,regular_cop,regular_crc,early_start,early_end,regular_start,google_forms_url").eq("id", "portugues").single();
  if (error || !data) throw new Error("No pudimos cargar la oferta. Inténtalo de nuevo.");
  return offerSchema.parse(data);
}
