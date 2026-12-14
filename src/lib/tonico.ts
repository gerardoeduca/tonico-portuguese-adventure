import { z } from "zod";
export const tonicoGreeting = "Olá! Soy Tonico, el asistente de Gerardo Leyton Educación 🦊 ¿Qué te gustaría aprender?";
export const tonicoChatSchema = z.object({
  messages: z.array(z.object({ role: z.enum(["user", "assistant"]), content: z.string().trim().min(1).max(1500) })).min(1).max(12),
}).refine(value => value.messages.at(-1)?.role === "user", "Escribe tu consulta.");
