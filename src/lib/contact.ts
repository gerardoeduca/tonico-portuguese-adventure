import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Escribe tu nombre.").max(120),
  email: z.string().trim().email("Revisa tu correo electrónico.").max(254),
  audience: z.enum(["kids", "adults", "other"]),
  message: z.string().trim().min(10, "Escribe al menos 10 caracteres.").max(3000),
  trap: z.string().max(200).default(""),
});
