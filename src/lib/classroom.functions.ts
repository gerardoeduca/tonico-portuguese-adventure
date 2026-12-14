import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { introWeekSchema } from "./intro";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { scoreExercise } from "@/lib/exercise-scoring";
import { findExercise, getClassroomData } from "@/lib/classroom.server";

const contentSchema = z.enum(["adultos", "ninos"]);

export const getClassroom = createServerFn({ method: "GET" })
  .inputValidator((data) => contentSchema.parse(data))
  .middleware([requireSupabaseAuth])
  .handler(async ({ context, data }) => getClassroomData(context.supabase, context.userId, data));

export const submitExercise = createServerFn({ method: "POST" })
  .inputValidator((data) =>
    z.object({
      contentKey: contentSchema,
      activityKey: z.string().min(1).max(120),
      answers: z.record(z.string(), z.unknown()),
    }).parse(data),
  )
  .middleware([requireSupabaseAuth])
  .handler(async ({ context, data }) => {
    const { data: role } = await context.supabase
      .from("user_roles").select("role").eq("user_id", context.userId).eq("role", "student").maybeSingle();
    if (!role) throw new Error("Esta actividad es para estudiantes matriculados.");
    const { data: course } = await context.supabase.from("courses").select("id").eq("content_key", data.contentKey).single();
    if (!course) throw new Error("Curso no encontrado.");
    const { data: enrollment } = await context.supabase
      .from("enrollments").select("group_id,groups!inner(course_id)").eq("student_id", context.userId).eq("groups.course_id", course.id).limit(1).maybeSingle();
    if (!enrollment) throw new Error("Necesitas una matrícula activa para enviar ejercicios.");
    const exercise = findExercise(data.contentKey, data.activityKey);
    if (!exercise) throw new Error("Actividad no encontrada.");
    const result = scoreExercise(exercise, data.answers);
    const { data: previous } = await context.supabase
      .from("progress").select("score,attempts").eq("student_id", context.userId).eq("course_id", course.id).eq("activity_key", data.activityKey).maybeSingle();
    const bestScore = Math.max(Number(previous?.score ?? 0), result.score);
    const { error } = await context.supabase.from("progress").upsert({
      student_id: context.userId,
      course_id: course.id,
      activity_key: data.activityKey,
      score: bestScore,
      max_score: result.maxScore,
      attempts: (previous?.attempts ?? 0) + 1,
      completed: result.completed,
      data: data.answers as NonNullable<import("@/integrations/supabase/types").Json>,
      updated_at: new Date().toISOString(),
    }, { onConflict: "student_id,course_id,activity_key" });
    if (error) throw new Error("No pudimos guardar el ejercicio. Inténtalo de nuevo.");
    return { ...result, score: result.score, bestScore, attempts: (previous?.attempts ?? 0) + 1 };
  });

export const submitHomework = createServerFn({ method: "POST" })
  .inputValidator((data) =>
    z.object({
      contentKey: contentSchema,
      week: introWeekSchema,
      textAnswer: z.string().max(12000),
      filePath: z.string().max(500).nullable(),
      fileType: z.string().max(120).nullable(),
      studentId: z.string().uuid().optional(),
    }).parse(data),
  )
  .middleware([requireSupabaseAuth])
  .handler(async ({ context, data }) => {
    const targetId = data.studentId ?? context.userId;
    if (targetId !== context.userId) {
      const { data: allowed } = await context.supabase.rpc("is_guardian_of", { _student: targetId });
      if (!allowed) throw new Error("Solo puedes entregar tareas de tus hijos vinculados.");
    }
    if (!data.textAnswer.trim() && !data.filePath) throw new Error("Escribe una respuesta o adjunta un archivo.");
    if (data.filePath && !data.filePath.startsWith(`${targetId}/`)) throw new Error("El archivo no pertenece a este estudiante.");
    const { data: course } = await context.supabase.from("courses").select("id").eq("content_key", data.contentKey).single();
    if (!course) throw new Error("Curso no encontrado.");
    const { data: enrollment } = await context.supabase.from("enrollments").select("group_id,groups!inner(course_id)").eq("student_id", targetId).eq("groups.course_id", course.id).limit(1).maybeSingle();
    if (!enrollment) throw new Error("El estudiante no está matriculado en este curso.");
    const { data: existing } = await context.supabase.from("submissions").select("grade").eq("student_id", targetId).eq("course_id", course.id).eq("week", data.week).maybeSingle();
    if (existing?.grade !== null && existing?.grade !== undefined) throw new Error("Esta tarea ya fue calificada.");
    const { error } = await context.supabase.from("submissions").upsert({
      student_id: targetId,
      course_id: course.id,
      week: data.week,
      text_answer: data.textAnswer,
      file_path: data.filePath,
      file_type: data.fileType,
      submitted_by: context.userId,
      updated_at: new Date().toISOString(),
    }, { onConflict: "student_id,course_id,week" });
    if (error) throw new Error("No pudimos entregar la tarea. Revisa el archivo e inténtalo de nuevo.");
    return { ok: true };
  });

export const getSubmissionFile = createServerFn({ method: "GET" })
  .inputValidator((data) => z.object({ path: z.string().min(3).max(500) }).parse(data))
  .middleware([requireSupabaseAuth])
  .handler(async ({ context, data }) => {
    const owner = data.path.split("/")[0];
    if (!owner) throw new Error("Archivo no encontrado.");
    const { data: allowed } = await context.supabase.rpc("can_see_student", { _student: owner });
    if (!allowed) throw new Error("No tienes permiso para abrir este archivo.");
    const { data: signed, error } = await context.supabase.storage.from("submissions").createSignedUrl(data.path, 60);
    if (error || !signed) throw new Error("No pudimos abrir el archivo.");
    return { url: signed.signedUrl };
  });
