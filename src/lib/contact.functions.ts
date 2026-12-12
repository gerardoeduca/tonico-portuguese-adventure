import { createServerFn } from "@tanstack/react-start";
import { contactSchema } from "./contact";

export const submitContact = createServerFn({ method: "POST" })
  .inputValidator((data) => contactSchema.parse(data))
  .handler(async ({ data }) => {
    // A public contact action: bounded, validated input, fixed owner recipient,
    // no public read access and no visitor-controlled email subject or template.
    if (data.trap) return { ok: true, notified: false };
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const id = crypto.randomUUID();
    const { error } = await supabaseAdmin.from("contact_submissions").insert({
      id, name: data.name, email: data.email, audience: data.audience, message: data.message,
    });
    if (error) throw new Error("No pudimos guardar tu mensaje. Inténtalo de nuevo o escríbenos por WhatsApp.");
    const { notifyOwner } = await import("@lovable.dev/email-js");
    const result = await notifyOwner({
      subject: "Nueva consulta · Escuela Gerardo Leyton",
      text: `Nombre: ${data.name}\nCorreo: ${data.email}\nInterés: ${data.audience === "kids" ? "Niños" : data.audience === "adults" ? "Adultos" : "Otra consulta"}\n\n${data.message}`,
      replyTo: data.email,
    }, { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `contact-${id}` });
    return { ok: true, notified: result.sent };
  });
