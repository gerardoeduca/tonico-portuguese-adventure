import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { introWeekSchema } from "./intro";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";
import { calculateStudentGradeReport } from "@/lib/grade-report.server";
import { adultFinal, kidsWeeks } from "@/content/introductorio";

function getFinalRubric(audience: "adults" | "kids") {
  if (audience === "adults") return adultFinal.oralRubric;
  const rubric = kidsWeeks.find((week) => week.finalShow)?.finalShow?.rubric;
  if (!rubric?.length) throw new Error("No encontramos la rúbrica de presentación infantil.");
  return rubric;
}

async function assertStaff(supabase: SupabaseClient<Database>, userId: string) {
  const [adminResult, teacherResult] = await Promise.all([
    supabase.rpc("has_role", { _role: "admin", _user_id: userId }),
    supabase.rpc("has_role", { _role: "teacher", _user_id: userId }),
  ]);
  if (adminResult.error || teacherResult.error) {
    throw new Error("No pudimos verificar tus permisos de profesor.");
  }
  if (!adminResult.data && !teacherResult.data) {
    throw new Error("Esta sección es para profesores y administradores.");
  }
  return Boolean(adminResult.data);
}

async function assertCanAccessGroup(
  supabase: SupabaseClient<Database>,
  userId: string,
  groupId: string,
) {
  if (await assertStaff(supabase, userId)) return;
  const { data: assignment, error } = await supabase
    .from("group_teachers")
    .select("group_id")
    .eq("teacher_id", userId)
    .eq("group_id", groupId)
    .maybeSingle();
  if (error || !assignment) throw new Error("No tienes acceso a este grupo.");
}

async function assertCanAccessStudentCourse(
  supabase: SupabaseClient<Database>,
  userId: string,
  studentId: string,
  courseId: string,
) {
  const isAdmin = await assertStaff(supabase, userId);
  const { data: courseGroups, error: groupsError } = await supabase
    .from("groups")
    .select("id")
    .eq("course_id", courseId);
  if (groupsError) throw new Error("No pudimos verificar el grupo del estudiante.");
  const groupIds = (courseGroups ?? []).map(({ id }) => id);
  if (!groupIds.length) throw new Error("El estudiante no está inscrito en este curso.");

  const { data: enrollments, error: enrollmentError } = await supabase
    .from("enrollments")
    .select("group_id")
    .eq("student_id", studentId)
    .in("group_id", groupIds);
  if (enrollmentError || !enrollments?.length) {
    throw new Error("El estudiante no está inscrito en este curso.");
  }
  if (isAdmin) return;

  const enrollmentGroupIds = enrollments.map(({ group_id }) => group_id);
  const { data: assignment, error: assignmentError } = await supabase
    .from("group_teachers")
    .select("group_id")
    .eq("teacher_id", userId)
    .in("group_id", enrollmentGroupIds)
    .limit(1)
    .maybeSingle();
  if (assignmentError || !assignment) throw new Error("No tienes acceso a este estudiante.");
}

export const getTeacherData = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { supabase, userId } = context;
    const isAdmin = await assertStaff(supabase, userId);
    const { data: assignments, error: assignmentError } = isAdmin
      ? { data: [], error: null }
      : await supabase.from("group_teachers").select("group_id").eq("teacher_id", userId);
    if (assignmentError) throw new Error("No pudimos cargar tus grupos asignados.");
    const assignedGroupIds = [...new Set((assignments ?? []).map(({ group_id }) => group_id))];
    if (!isAdmin && !assignedGroupIds.length) {
      return {
        groups: [],
        courses: [],
        enrollments: [],
        profiles: [],
        submissions: [],
        attendance: [],
        progress: [],
        finals: [],
        announcements: [],
        gradeReports: [],
      };
    }

    const groupsQuery = supabase
      .from("groups")
      .select("id,name,course_id,schedule,meeting_url")
      .order("name");
    const { data: groups, error: groupsError } = isAdmin
      ? await groupsQuery
      : await groupsQuery.in("id", assignedGroupIds);
    if (groupsError) throw new Error("No pudimos cargar tus grupos.");
    const groupIds = (groups ?? []).map(({ id }) => id);
    if (!groupIds.length) {
      return {
        groups: [],
        courses: [],
        enrollments: [],
        profiles: [],
        submissions: [],
        attendance: [],
        progress: [],
        finals: [],
        announcements: [],
        gradeReports: [],
      };
    }

    const { data: enrollments, error: enrollmentsError } = await supabase
      .from("enrollments")
      .select("group_id,student_id")
      .in("group_id", groupIds);
    if (enrollmentsError) throw new Error("No pudimos cargar las matrículas de tus grupos.");
    const studentIds = [...new Set((enrollments ?? []).map(({ student_id }) => student_id))];
    const courseIds = [...new Set((groups ?? []).map(({ course_id }) => course_id))];

    const [
      coursesResult,
      profilesResult,
      submissionsResult,
      attendanceResult,
      progressResult,
      finalsResult,
      announcementsResult,
    ] = await Promise.all([
      supabase
        .from("courses")
        .select("id,title,audience,weights,pass_grade,min_attendance")
        .in("id", courseIds),
      studentIds.length
        ? supabase.from("profiles").select("id,full_name,audience").in("id", studentIds)
        : Promise.resolve({ data: [], error: null }),
      studentIds.length
        ? supabase
            .from("submissions")
            .select(
              "id,student_id,course_id,week,text_answer,file_path,file_type,grade,feedback,created_at",
            )
            .in("student_id", studentIds)
            .in("course_id", courseIds)
            .order("created_at", { ascending: false })
        : Promise.resolve({ data: [], error: null }),
      studentIds.length
        ? supabase
            .from("attendance")
            .select("group_id,student_id,week,status")
            .in("group_id", groupIds)
            .in("student_id", studentIds)
        : Promise.resolve({ data: [], error: null }),
      studentIds.length
        ? supabase
            .from("progress")
            .select("student_id,course_id,activity_key,score,completed")
            .in("student_id", studentIds)
            .in("course_id", courseIds)
        : Promise.resolve({ data: [], error: null }),
      studentIds.length
        ? supabase
            .from("final_assessments")
            .select("student_id,course_id,grade,feedback,rubric_scores")
            .in("student_id", studentIds)
            .in("course_id", courseIds)
        : Promise.resolve({ data: [], error: null }),
      supabase
        .from("announcements")
        .select("id,group_id,title,body,created_at")
        .in("group_id", groupIds)
        .order("created_at", { ascending: false }),
    ]);

    const queryResults = [
      coursesResult,
      profilesResult,
      submissionsResult,
      attendanceResult,
      progressResult,
      finalsResult,
      announcementsResult,
    ];
    if (queryResults.some(({ error }) => error)) {
      throw new Error("No pudimos cargar todos los datos de tus grupos.");
    }

    const courses = (coursesResult.data ?? []).map((course) => ({
      ...course,
      finalRubric: getFinalRubric(course.audience),
    }));
    const profiles = profilesResult.data ?? [];
    const submissions = submissionsResult.data ?? [];
    const attendance = attendanceResult.data ?? [];
    const progress = progressResult.data ?? [];
    const finals = finalsResult.data ?? [];
    const gradeReports = (enrollments ?? []).flatMap((enrollment) => {
      const group = groups?.find(({ id }) => id === enrollment.group_id);
      const course = courses.find(({ id }) => id === group?.course_id);
      if (!course) return [];
      const report = calculateStudentGradeReport({
        course,
        studentId: enrollment.student_id,
        groupId: enrollment.group_id,
        progress,
        submissions,
        attendance,
        finalAssessments: finals,
      });
      return [
        {
          student_id: enrollment.student_id,
          group_id: enrollment.group_id,
          course_id: course.id,
          ...report,
        },
      ];
    });

    return {
      groups: groups ?? [],
      courses,
      enrollments: enrollments ?? [],
      profiles,
      submissions,
      attendance,
      progress,
      finals,
      announcements: announcementsResult.data ?? [],
      gradeReports,
    };
  });

export const gradeSubmission = createServerFn({ method: "POST" })
  .inputValidator((data) =>
    z
      .object({
        id: z.string().uuid(),
        grade: z.number().min(0).max(10),
        feedback: z.string().max(3000),
      })
      .parse(data),
  )
  .middleware([requireSupabaseAuth])
  .handler(async ({ context, data }) => {
    const { data: submission, error: submissionError } = await context.supabase
      .from("submissions")
      .select("student_id,course_id")
      .eq("id", data.id)
      .single();
    if (submissionError || !submission) throw new Error("Entrega no encontrada.");
    await assertCanAccessStudentCourse(
      context.supabase,
      context.userId,
      submission.student_id,
      submission.course_id,
    );
    const { error } = await context.supabase
      .from("submissions")
      .update({
        grade: data.grade,
        feedback: data.feedback,
        graded_by: context.userId,
        graded_at: new Date().toISOString(),
      })
      .eq("id", data.id);
    if (error) throw new Error("No pudimos guardar la calificación.");
    return { ok: true };
  });

export const saveAttendance = createServerFn({ method: "POST" })
  .inputValidator((data) =>
    z
      .object({
        groupId: z.string().uuid(),
        studentId: z.string().uuid(),
        week: introWeekSchema,
        status: z.enum(["present", "absent", "excused"]),
      })
      .parse(data),
  )
  .middleware([requireSupabaseAuth])
  .handler(async ({ context, data }) => {
    await assertCanAccessGroup(context.supabase, context.userId, data.groupId);
    const { data: enrollment, error: enrollmentError } = await context.supabase
      .from("enrollments")
      .select("student_id")
      .eq("group_id", data.groupId)
      .eq("student_id", data.studentId)
      .maybeSingle();
    if (enrollmentError || !enrollment) {
      throw new Error("El estudiante no está matriculado en este grupo.");
    }
    const { error } = await context.supabase.from("attendance").upsert({
      group_id: data.groupId,
      student_id: data.studentId,
      week: data.week,
      status: data.status,
    });
    if (error) throw new Error("No pudimos guardar la asistencia.");
    return { ok: true };
  });

export const postAnnouncement = createServerFn({ method: "POST" })
  .inputValidator((data) =>
    z
      .object({
        groupId: z.string().uuid(),
        title: z.string().trim().min(3).max(150),
        body: z.string().trim().min(1).max(5000),
      })
      .parse(data),
  )
  .middleware([requireSupabaseAuth])
  .handler(async ({ context, data }) => {
    await assertCanAccessGroup(context.supabase, context.userId, data.groupId);
    const { error } = await context.supabase.from("announcements").insert({
      group_id: data.groupId,
      title: data.title,
      body: data.body,
      author_id: context.userId,
    });
    if (error) throw new Error("No pudimos publicar el aviso.");
    return { ok: true };
  });

export const gradeFinal = createServerFn({ method: "POST" })
  .inputValidator((data) =>
    z
      .object({
        studentId: z.string().uuid(),
        courseId: z.string().uuid(),
        feedback: z.string().max(3000),
        rubricScores: z.record(z.string(), z.number().min(0).max(10)),
      })
      .parse(data),
  )
  .middleware([requireSupabaseAuth])
  .handler(async ({ context, data }) => {
    await assertCanAccessStudentCourse(
      context.supabase,
      context.userId,
      data.studentId,
      data.courseId,
    );
    const { data: course, error: courseError } = await context.supabase
      .from("courses")
      .select("audience")
      .eq("id", data.courseId)
      .single();
    if (courseError || !course) throw new Error("No encontramos el curso de esta evaluación.");
    const rubric = getFinalRubric(course.audience);
    const expectedCriteria = new Set(rubric.map(({ criterion }) => criterion));
    const submittedCriteria = Object.keys(data.rubricScores);
    if (
      submittedCriteria.length !== rubric.length ||
      submittedCriteria.some((criterion) => !expectedCriteria.has(criterion)) ||
      rubric.some(({ criterion, points }) => {
        const score = data.rubricScores[criterion];
        return typeof score !== "number" || score < 0 || score > points;
      })
    ) {
      throw new Error("La evaluación debe incluir los criterios y puntajes válidos de la rúbrica.");
    }
    const grade = rubric.reduce((total, { criterion }) => total + data.rubricScores[criterion]!, 0);
    const { error } = await context.supabase.from("final_assessments").upsert({
      student_id: data.studentId,
      course_id: data.courseId,
      grade,
      feedback: data.feedback,
      rubric_scores: data.rubricScores,
      graded_by: context.userId,
      updated_at: new Date().toISOString(),
    });
    if (error) throw new Error("No pudimos guardar la evaluación final.");
    return { ok: true };
  });
