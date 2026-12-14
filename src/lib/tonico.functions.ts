import { createServerFn } from "@tanstack/react-start";
import { tonicoChatSchema } from "./tonico";
export const askTonico = createServerFn({ method: "POST" })
  .inputValidator(data => tonicoChatSchema.parse(data))
  .handler(async ({ data }) => {
    const { tonicoInstructions } = await import("./tonico.server");
    const { readCourseOffer } = await import("./offer.server");
    const { streamResponse, GatewayError } = await import("@lovable.dev/ai-gateway");
    try {
      const offer = await readCourseOffer();
      const stream = await streamResponse({
        model: "openai/gpt-6-astra",
        instructions: tonicoInstructions(offer),
        input: data.messages,
        reasoning: { effort: "low" },
        max_output_tokens: 1200,
      });
      let reply = "";
      let incomplete = false;
      for await (const event of stream) {
        if (event.type === "response.output_text.delta") reply += event.delta;
        if (event.type === "response.incomplete") incomplete = true;
      }
      if (incomplete) return { reply: "", error: "Tonico no pudo completar la respuesta. Puedes contactar a la escuela por WhatsApp." };
      return reply.trim() ? { reply, error: "" } : { reply: "", error: "No llegó una respuesta. Contacta a la escuela por WhatsApp." };
    } catch (error) {
      if (error instanceof GatewayError) console.error("Tonico gateway", error.code, error.ids);
      else console.error("Tonico no pudo responder");
      return { reply: "", error: "Tonico no está disponible ahora. Tu consulta se conserva; puedes contactar a la escuela por WhatsApp." };
    }
  });
