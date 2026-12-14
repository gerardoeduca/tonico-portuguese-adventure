import { z } from "zod";

const contentKeySchema = z.enum(["adultos", "ninos"]);

export const submissionFilePathSchema = z
  .string()
  .min(3)
  .max(500)
  .refine((path) => {
    const [owner, contentKey, week, fileName, ...extra] = path.split("/");
    return (
      extra.length === 0 &&
      z.string().uuid().safeParse(owner).success &&
      contentKeySchema.safeParse(contentKey).success &&
      /^semana-[1-4]$/.test(week ?? "") &&
      /^[a-z0-9-]+\.[a-z0-9]+$/i.test(fileName ?? "")
    );
  }, "Ruta de archivo no válida.");
