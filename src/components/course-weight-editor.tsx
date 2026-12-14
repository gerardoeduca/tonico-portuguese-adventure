import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { Database, Json } from "@/integrations/supabase/types";
import {
  courseWeightFields,
  hasCurrentCourseWeights,
  recommendedCourseWeights,
} from "@/lib/course-weights";
import { saveCourseWeights } from "@/lib/admin.functions";

type Course = Pick<
  Database["public"]["Tables"]["courses"]["Row"],
  | "id"
  | "title"
  | "audience"
  | "start_date"
  | "end_date"
  | "weeks"
  | "pass_grade"
  | "min_attendance"
  | "weights"
>;

function numericWeights(value: Json): Record<string, number> {
  const weights: Record<string, number> = {};
  if (typeof value !== "object" || value === null || Array.isArray(value)) return weights;

  for (const [key, weight] of Object.entries(value)) {
    if (typeof weight === "number") weights[key] = weight;
  }
  return weights;
}

export function CourseWeightEditor({ course }: { course: Course }) {
  const storedWeights = numericWeights(course.weights);
  const hasCurrentWeights = hasCurrentCourseWeights(course.audience, storedWeights);
  const fields = courseWeightFields[course.audience];
  const [weights, setWeights] = useState<Record<string, number>>(() => ({
    ...(hasCurrentWeights ? storedWeights : recommendedCourseWeights[course.audience]),
  }));
  const save = useServerFn(saveCourseWeights);
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: () => save({ data: { courseId: course.id, weights } }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["admin"] }),
  });
  const total = Object.values(weights).reduce((sum, weight) => sum + weight, 0);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    mutation.mutate();
  }

  return (
    <section className="rounded-3xl border bg-card p-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-primary">
            {course.audience === "kids" ? "Niños" : "Adultos"}
          </p>
          <h2 className="mt-2 font-display text-2xl font-semibold">{course.title}</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            {course.start_date ?? "Inicio por definir"} — {course.end_date ?? "fin por definir"} ·{" "}
            {course.weeks} semanas
          </p>
        </div>
        <p className="text-sm font-semibold">
          Aprueba con {Number(course.pass_grade)}/10 y {Number(course.min_attendance)} % de
          asistencia.
        </p>
      </div>

      <p className="mt-4 text-sm leading-6 text-muted-foreground">
        Cambiar estos pesos recalcula la nota ponderada del curso; no modifica las entregas ni sus
        calificaciones individuales.
      </p>

      {!hasCurrentWeights && (
        <p role="status" className="mt-4 rounded-xl bg-sun/25 p-4 text-sm leading-6">
          La configuración guardada no coincide con el modelo acordado. Se muestra la distribución
          recomendada; solo se aplicará cuando guardes.
        </p>
      )}

      <form onSubmit={submit} className="mt-5">
        <div className="grid gap-4 sm:grid-cols-2">
          {fields.map((field) => {
            const id = `weights-${course.id}-${field.key}`;
            return (
              <div key={field.key}>
                <Label htmlFor={id}>{field.label} (%)</Label>
                <Input
                  className="mt-2"
                  id={id}
                  type="number"
                  min={0}
                  max={100}
                  step={1}
                  required
                  value={weights[field.key] ?? 0}
                  onChange={(event) =>
                    setWeights((current) => ({
                      ...current,
                      [field.key]: Number(event.currentTarget.value || 0),
                    }))
                  }
                />
              </div>
            );
          })}
        </div>

        <p
          role={total === 100 ? "status" : "alert"}
          className="mt-4 text-sm font-semibold"
          aria-live="polite"
        >
          Total: {total} % de 100 %.
        </p>
        {mutation.isError && (
          <p role="alert" className="mt-3 text-sm text-destructive">
            {mutation.error.message}
          </p>
        )}
        {mutation.isSuccess && (
          <p role="status" className="mt-3 text-sm font-bold text-primary">
            Ponderaciones guardadas.
          </p>
        )}
        <Button type="submit" className="mt-4" disabled={mutation.isPending || total !== 100}>
          {mutation.isPending ? "Guardando…" : "Guardar ponderaciones"}
        </Button>
      </form>
    </section>
  );
}
