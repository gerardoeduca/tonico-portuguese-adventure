import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { parseCourseWeights } from "./course-weights";

export const getAdminData = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { supabase, userId } = context;
    const { data: admin } = await supabase.rpc("has_role", { _role: "admin", _user_id: userId });
    if (!admin) throw new Error("Esta sección es solo para administradores.");
    const [profiles, roles, courses, groups, teachers, enrollments, guardians, submissions, attendance, contacts, interests] = await Promise.all([
      supabase.from("profiles").select("id,full_name,email,audience,active,created_at").order("created_at", { ascending: false }),
      supabase.from("user_roles").select("id,user_id,role"),
      supabase.from("courses").select("id,title,audience,content_key,start_date,end_date,weeks,weights,pass_grade,min_attendance"),
      supabase.from("groups").select("id,name,course_id,schedule,meeting_url,created_at").order("created_at"),
      supabase.from("group_teachers").select("group_id,teacher_id"),
      supabase.from("enrollments").select("group_id,student_id,created_at"),
      supabase.from("guardian_links").select("guardian_id,student_id"),
      supabase.from("submissions").select("id,student_id,course_id,week,grade"),
      supabase.from("attendance").select("group_id,student_id,week,status"),
      supabase.from("contact_submissions").select("id,name,email,audience,message,created_at").order("created_at", { ascending: false }).limit(100),
      supabase.from("course_interest_responses").select("id,country,audience,days,time_windows,created_at").order("created_at", { ascending: false }).limit(1000),
    ]);
    if (contacts.error) throw new Error("No pudimos cargar las consultas.");
    if (interests.error) throw new Error("No pudimos cargar la disponibilidad.");
    return {
      contacts: contacts.data ?? [],
      interests: interests.data ?? [],
      profiles: profiles.data ?? [], roles: roles.data ?? [], courses: courses.data ?? [],
      groups: groups.data ?? [], teachers: teachers.data ?? [], enrollments: enrollments.data ?? [],
      guardians: guardians.data ?? [], submissions: submissions.data ?? [], attendance: attendance.data ?? [],
    };
  });

export const saveGroup = createServerFn({ method: "POST" })
  .inputValidator((data) => z.object({
    id: z.string().uuid().optional(), courseId: z.string().uuid(), name: z.string().trim().min(3).max(120),
    schedule: z.string().trim().max(300), meetingUrl: z.union([z.string().url(), z.literal("")]),
  }).parse(data))
  .middleware([requireSupabaseAuth])
  .handler(async ({ context, data }) => {
    const { data: admin } = await context.supabase.rpc("has_role", { _role: "admin", _user_id: context.userId });
    if (!admin) throw new Error("Solo el administrador puede gestionar grupos.");
    const values = { course_id: data.courseId, name: data.name, schedule: data.schedule, meeting_url: data.meetingUrl };
    const result = data.id
      ? await context.supabase.from("groups").update(values).eq("id", data.id)
      : await context.supabase.from("groups").insert(values);
    if (result.error) throw new Error("No pudimos guardar el grupo.");
    return { ok: true };
  });

export const enrollStudent = createServerFn({ method: "POST" })
  .inputValidator((data) => z.object({ groupId: z.string().uuid(), studentId: z.string().uuid() }).parse(data))
  .middleware([requireSupabaseAuth])
  .handler(async ({ context, data }) => {
    const { data: admin } = await context.supabase.rpc("has_role", { _role: "admin", _user_id: context.userId });
    if (!admin) throw new Error("Solo el administrador puede matricular estudiantes.");
    const [{ data: group }, { data: student }] = await Promise.all([
      context.supabase.from("groups").select("course_id,courses!inner(audience)").eq("id", data.groupId).single(),
      context.supabase.from("profiles").select("audience").eq("id", data.studentId).single(),
    ]);
    if (!group || !student) throw new Error("Revisa el grupo y el estudiante.");
    const audience = (group.courses as unknown as { audience: string }).audience;
    if (student.audience && student.audience !== audience) throw new Error(`Este grupo es para ${audience === "kids" ? "niños" : "adultos"}. Actualiza la categoría del perfil antes de matricular.`);
    const { error } = await context.supabase.from("enrollments").upsert({ group_id: data.groupId, student_id: data.studentId });
    if (error) throw new Error("No pudimos completar la matrícula.");
    return { ok: true };
  });

export const assignTeacher = createServerFn({ method: "POST" })
  .inputValidator((data) => z.object({ groupId: z.string().uuid(), teacherId: z.string().uuid() }).parse(data))
  .middleware([requireSupabaseAuth])
  .handler(async ({ context, data }) => {
    const { data: admin } = await context.supabase.rpc("has_role", { _role: "admin", _user_id: context.userId });
    if (!admin) throw new Error("Solo el administrador puede asignar profesores.");
    const { error } = await context.supabase.from("group_teachers").upsert({ group_id: data.groupId, teacher_id: data.teacherId });
    if (error) throw new Error("No pudimos asignar el profesor.");
    return { ok: true };
  });

export const assignRole = createServerFn({ method: "POST" })
  .inputValidator((data) => z.object({ userId: z.string().uuid(), role: z.enum(["admin", "teacher", "student", "guardian"]) }).parse(data))
  .middleware([requireSupabaseAuth])
  .handler(async ({ context, data }) => {
    const { data: admin } = await context.supabase.rpc("has_role", { _role: "admin", _user_id: context.userId });
    if (!admin) throw new Error("Solo el administrador puede asignar roles.");
    const { error } = await context.supabase.from("user_roles").upsert({ user_id: data.userId, role: data.role }, { onConflict: "user_id,role" });
    if (error) throw new Error("No pudimos asignar el rol.");
    return { ok: true };
  });

export const updateProfile = createServerFn({ method: "POST" })
  .inputValidator((data) => z.object({
    userId: z.string().uuid(), fullName: z.string().trim().min(2).max(120),
    audience: z.enum(["kids", "adults"]).nullable(), active: z.boolean(),
  }).parse(data))
  .middleware([requireSupabaseAuth])
  .handler(async ({ context, data }) => {
    const { data: admin } = await context.supabase.rpc("has_role", { _role: "admin", _user_id: context.userId });
    if (!admin) throw new Error("Solo el administrador puede editar perfiles.");
    const { error } = await context.supabase.from("profiles").update({ full_name: data.fullName, audience: data.audience, active: data.active }).eq("id", data.userId);
    if (error) throw new Error("No pudimos actualizar el perfil.");
    return { ok: true };
  });

export const saveCourseWeights = createServerFn({ method: "POST" })
  .inputValidator((data) => z.object({
    courseId: z.string().uuid(),
    weights: z.record(z.string(), z.number().int().min(0).max(100)),
  }).parse(data))
  .middleware([requireSupabaseAuth])
  .handler(async ({ context, data }) => {
    const { data: admin } = await context.supabase.rpc("has_role", { _role: "admin", _user_id: context.userId });
    if (!admin) throw new Error("Solo el administrador puede editar las ponderaciones.");

    const { data: course, error: courseError } = await context.supabase
      .from("courses")
      .select("audience")
      .eq("id", data.courseId)
      .maybeSingle();
    if (courseError || !course) throw new Error("No encontramos el curso.");

    const weights = parseCourseWeights(course.audience, data.weights);
    const { data: saved, error } = await context.supabase
      .from("courses")
      .update({ weights })
      .eq("id", data.courseId)
      .select("id")
      .single();
    if (error || !saved) throw new Error("No pudimos guardar las ponderaciones.");
    return { ok: true };
  });

export const linkGuardian = createServerFn({ method: "POST" })
  .inputValidator((data) => z.object({ guardianId: z.string().uuid(), studentId: z.string().uuid() }).parse(data))
  .middleware([requireSupabaseAuth])
  .handler(async ({ context, data }) => {
    const { data: admin } = await context.supabase.rpc("has_role", { _role: "admin", _user_id: context.userId });
    if (!admin) throw new Error("Solo el administrador puede vincular acudientes.");
    if (data.guardianId === data.studentId) throw new Error("El acudiente y el estudiante deben ser cuentas distintas.");
    const { error } = await context.supabase.from("guardian_links").upsert({ guardian_id: data.guardianId, student_id: data.studentId });
    if (error) throw new Error("No pudimos crear el vínculo.");
    return { ok: true };
  });
