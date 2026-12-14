import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2, FileUp, Paperclip, Send } from "lucide-react";
import { useState } from "react";
import type { Rubric } from "@/content/types";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useAuth } from "@/hooks/use-auth";
import { getSubmissionFile, submitHomework } from "@/lib/classroom.functions";
import { supabase } from "@/integrations/supabase/client";

type Existing = {
  id: string;
  text_answer: string;
  file_path: string | null;
  file_type: string | null;
  grade: number | null;
  feedback: string | null;
};

export function HomeworkForm({
  homework,
  week,
  contentKey,
  existing,
  canSubmit,
  studentId,
}: {
  homework: { title: string; description: string; rubric: Rubric };
  week: number;
  contentKey: "adultos" | "ninos";
  existing?: Existing | undefined;
  canSubmit: boolean;
  studentId?: string;
}) {
  const auth = useAuth();
  const queryClient = useQueryClient();
  const sendHomework = useServerFn(submitHomework);
  const openFileFn = useServerFn(getSubmissionFile);
  const [text, setText] = useState(existing?.text_answer ?? "");
  const [file, setFile] = useState<File | null>(null);
  const targetId = studentId ?? auth.session?.user.id;
  const mutation = useMutation({
    mutationFn: async () => {
      if (!targetId) throw new Error("No encontramos tu cuenta.");
      let filePath: string | null = null;
      let fileType: string | null = null;
      if (file) {
        if (file.size > 50 * 1024 * 1024) throw new Error("El archivo supera el máximo de 50 MB.");
        const extension =
          file.name
            .split(".")
            .pop()
            ?.replace(/[^a-zA-Z0-9]/g, "") || "bin";
        filePath = `${targetId}/${contentKey}/semana-${week}/${crypto.randomUUID()}.${extension}`;
        fileType = file.type;
        const { error } = await supabase.storage
          .from("submissions")
          .upload(filePath, file, { contentType: file.type, upsert: false });
        if (error) throw new Error("No pudimos subir el archivo. Revisa su tamaño y formato.");
      }
      return sendHomework({
        data: { contentKey, week, textAnswer: text, filePath, fileType, studentId },
      });
    },
    onSuccess: () => {
      setFile(null);
      void queryClient.invalidateQueries({ queryKey: ["classroom"] });
      void queryClient.invalidateQueries({ queryKey: ["portal"] });
      void queryClient.invalidateQueries({ queryKey: ["guardian"] });
    },
  });
  const openMutation = useMutation({
    mutationFn: (path: string) => openFileFn({ data: { path } }),
    onSuccess: ({ url }) => window.open(url, "_blank", "noopener,noreferrer"),
  });

  return (
    <section className="rounded-3xl border bg-card p-6 sm:p-8">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-widest text-primary">
            Tarea de la semana {week}
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold">{homework.title}</h2>
        </div>
        {existing?.grade !== null && existing?.grade !== undefined && (
          <div className="rounded-2xl bg-secondary px-5 py-3 text-center">
            <p className="text-2xl font-extrabold text-primary">{existing.grade}/10</p>
            <p className="text-xs font-semibold">Calificación</p>
          </div>
        )}
      </div>
      <p className="mt-4 whitespace-pre-line leading-7 text-muted-foreground">
        {homework.description}
      </p>
      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {homework.rubric.map((criterion) => (
          <div key={criterion.criterion} className="rounded-xl bg-muted/60 p-4">
            <p className="text-sm font-bold">{criterion.criterion}</p>
            <p className="mt-1 text-xs text-muted-foreground">{criterion.points} puntos</p>
          </div>
        ))}
      </div>
      {existing?.feedback && (
        <div className="mt-5 rounded-2xl border-l-4 border-leaf bg-secondary/40 p-5">
          <p className="text-xs font-bold uppercase tracking-wider text-primary">
            Comentario del profesor
          </p>
          <p className="mt-2 text-sm leading-6">{existing.feedback}</p>
        </div>
      )}
      {existing?.file_path && (
        <Button
          variant="outline"
          className="mt-5"
          disabled={openMutation.isPending}
          onClick={() => openMutation.mutate(existing.file_path!)}
        >
          <Paperclip />
          {openMutation.isPending ? "Abriendo…" : "Ver archivo entregado"}
        </Button>
      )}
      {canSubmit && (existing?.grade === null || existing?.grade === undefined) ? (
        <div className="mt-7 border-t pt-7">
          <div className="space-y-2">
            <Label htmlFor={`homework-${week}`}>Tu respuesta</Label>
            <Textarea
              id={`homework-${week}`}
              value={text}
              onChange={(event) => setText(event.target.value)}
              rows={7}
              placeholder="Escribe aquí tu tarea. También puedes adjuntar una foto, audio o video."
              className="resize-y"
            />
          </div>
          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
            <label className="flex h-11 cursor-pointer items-center justify-center gap-2 rounded-md border border-input bg-background px-4 text-sm font-medium shadow-sm transition hover:bg-accent">
              <FileUp className="size-4" />
              {file ? file.name : "Adjuntar foto, audio, video o PDF"}
              <input
                type="file"
                className="sr-only"
                accept="image/*,audio/*,video/*,application/pdf"
                onChange={(event) => setFile(event.target.files?.[0] ?? null)}
              />
            </label>
            <span className="text-xs text-muted-foreground">Máximo 50 MB</span>
          </div>
          {mutation.isError && (
            <p role="alert" className="mt-4 text-sm text-destructive">
              {mutation.error.message}
            </p>
          )}
          {mutation.isSuccess && (
            <p className="mt-4 flex items-center gap-2 text-sm font-bold text-primary">
              <CheckCircle2 className="size-4" />
              Tarea entregada. Ya puedes seguir avanzando.
            </p>
          )}
          <Button
            className="mt-5"
            disabled={mutation.isPending || (!text.trim() && !file)}
            onClick={() => mutation.mutate()}
          >
            <Send />
            {mutation.isPending
              ? "Entregando…"
              : existing
                ? "Actualizar entrega"
                : "Entregar tarea"}
          </Button>
        </div>
      ) : existing?.grade === null || existing?.grade === undefined ? (
        <p className="mt-7 border-t pt-5 text-sm text-muted-foreground">
          La entrega se habilita con una matrícula activa de estudiante.
        </p>
      ) : null}
    </section>
  );
}
