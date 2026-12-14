import { z } from "zod";

export const courseWeightFields = {
  adults: [
    { key: "homework", label: "Tareas" },
    { key: "quizzes", label: "Mini-evaluaciones" },
    { key: "attendance", label: "Asistencia" },
    { key: "final_exam", label: "Examen final" },
    { key: "oral", label: "Presentación oral" },
  ],
  kids: [
    { key: "homework", label: "Tareas familiares" },
    { key: "challenges", label: "Desafíos" },
    { key: "attendance", label: "Asistencia y participación" },
    { key: "final_game", label: "Juego final" },
    { key: "oral", label: "Presentación final" },
  ],
} as const;

export type CourseAudience = keyof typeof courseWeightFields;

export const recommendedCourseWeights = {
  adults: { homework: 30, quizzes: 20, attendance: 10, final_exam: 15, oral: 25 },
  kids: { homework: 30, challenges: 20, attendance: 20, final_game: 10, oral: 20 },
} as const satisfies Record<CourseAudience, Record<string, number>>;

const weightValuesSchema = z.record(z.string(), z.number().int().min(0).max(100));

export function parseCourseWeights(audience: CourseAudience, value: unknown) {
  const weights = weightValuesSchema.parse(value);
  const fields = courseWeightFields[audience];
  const keys = Object.keys(weights);

  if (
    keys.length !== fields.length ||
    fields.some((field) => !Object.prototype.hasOwnProperty.call(weights, field.key))
  ) {
    throw new Error("Usa únicamente las categorías de calificación de este curso.");
  }

  if (Object.values(weights).reduce((sum, weight) => sum + weight, 0) !== 100) {
    throw new Error("Las ponderaciones deben sumar exactamente 100 %.");
  }

  return weights;
}

export function hasCurrentCourseWeights(audience: CourseAudience, weights: Record<string, number>) {
  const fields = courseWeightFields[audience];
  const keys = Object.keys(weights);

  return (
    keys.length === fields.length &&
    fields.every(
      (field) =>
        Object.prototype.hasOwnProperty.call(weights, field.key) &&
        Number.isInteger(weights[field.key]) &&
        weights[field.key]! >= 0 &&
        weights[field.key]! <= 100,
    ) &&
    Object.values(weights).reduce((sum, weight) => sum + weight, 0) === 100
  );
}
