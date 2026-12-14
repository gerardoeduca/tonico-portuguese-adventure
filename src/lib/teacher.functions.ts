import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { introWeekSchema } from "./intro";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";

async function assertStaff(supabase: SupabaseClient<Database>, userId: string) {
  const [{ data: admin }, { data: teacher }] = await Promise.all([
    supabase.rpc("has_role", { _role: "admin", _user_id: userId }),
    supabase.rpc("has_role", { _role: "teacher", _user_id: userId }),
  ]);
  if (!admin && !teacher) throw new Error("Esta sección es para profesores y administradores.");
}

export const getTeacherData = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    await assertStaff(context.supabase, context.userId);
    const { supabase } = context;
    const [groups, courses, enrollments, profiles, submissions, attendance, progress, finals, announcements] = await Promise.all([
      supabase.from("groups").select("id,name,course_id,schedule,meeting_url"),
      supabase.from("courses").select("id,title,audience,weights,pass_grade,min_attendance"),
      supabase.from("enrollments").select("group_id,student_id"),
      supabase.from("profiles").select("id,full_name,email,audience"),
      supabase.from("submissions").select("id,student_id,course_id,week,text_answer,file_path,file_type,grade,feedback,created_at").order("created_at", { ascending: false }),
      supabase.from("attendance").select("group_id,student_id,week,status"),
      supabase.from("progress").select("student_id,course_id,activity_key,score,max_score,completed,attempts"),
      supabase.from("final_assessments").select("student_id,course_id,grade,feedback,rubric_scores"),
      supabase.from("announcements").select("id,group_id,title,body,created_at").order("created_at", { ascending: false }),
    ]);
    return {
      groups: groups.data ?? [], courses: courses.data ?? [], enrollments: enrollments.data ?? [],
      profiles: profiles.data ?? [], submissions: submissions.data ?? [], attendance: attendance.data ?? [],
      progress: progress.data ?? [], finals: finals.data ?? [], announcements: announcements.data ?? [],
    };
  });

export const gradeSubmission = createServerFn({ method: "POST" })
  .inputValidator((data) => z.object({ id: z.string().uuid(), grade: z.number().min(0).max(10), feedback: z.string().max(3000) }).parse(data))
  .middleware([requireSupabaseAuth])
  .handler(async ({ context, data }) => {
    await assertStaff(context.supabase, context.userId);
    const { data: submission } = await context.supabase.from("submissions").select("student_id").eq("id", data.id).single();
    if (!submission) throw new Error("Entrega no encontrada.");
    const { error } = await context.supabase.from("submissions").update({ grade: data.grade, feedback: data.feedback }).eq("id", data.id);
    if (error) throw new Error("No tienes permiso para calificar esta entrega o no pudimos guardarla.");
    return { ok: true };
  });

export const saveAttendance = createServerFn({ method: "POST" })
  .inputValidator((data) => z.object({
    groupId: z.string().uuid(), studentId: z.string().uuid(), week: introWeekSchema,
    status: z.enum(["present", "absent", "excused"]),
  }).parse(data))
  .middleware([requireSupabaseAuth])
  .handler(async ({ context, data }) => {
    await assertStaff(context.supabase, context.userId);
    const { error } = await context.supabase.from("attendance").upsert({
      group_id: data.groupId, student_id: data.studentId, week: data.week, status: data.status,
    });
    if (error) throw new Error("No pudimos guardar la asistencia. Revisa que el grupo sea tuyo.");
    return { ok: true };
  });

export const postAnnouncement = createServerFn({ method: "POST" })
  .inputValidator((data) => z.object({ groupId: z.string().uuid(), title: z.string().trim().min(3).max(150), body: z.string().trim().min(1).max(5000) }).parse(data))
  .middleware([requireSupabaseAuth])
  .handler(async ({ context, data }) => {
    await assertStaff(context.supabase, context.userId);
    const { error } = await context.supabase.from("announcements").insert({ group_id: data.groupId, title: data.title, body: data.body, author_id: context.userId });
    if (error) throw new Error("No pudimos publicar el aviso.");
    return { ok: true };
  });

export const gradeFinal = createServerFn({ method: "POST" })
  .inputValidator((data) => z.object({
    studentId: z.string().uuid(), courseId: z.string().uuid(), grade: z.number().min(0).max(10),
    feedback: z.string().max(3000), rubricScores: z.record(z.string(), z.number().min(0).max(10)),
  }).parse(data))
  .middleware([requireSupabaseAuth])
  .handler(async ({ context, data }) => {
    await assertStaff(context.supabase, context.userId);
    const { error } = await context.supabase.from("final_assessments").upsert({
      student_id: data.studentId, course_id: data.courseId, grade: data.grade,
      feedback: data.feedback, rubric_scores: data.rubricScores, graded_by: context.userId, updated_at: new Date().toISOString(),
    });
    if (error) throw new Error("No pudimos guardar la evaluación final.");
    return { ok: true };
  });
