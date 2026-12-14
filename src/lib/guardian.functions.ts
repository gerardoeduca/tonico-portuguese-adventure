import { createServerFn } from "@tanstack/react-start";
import { kidsWeeks } from "@/content/introductorio";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { calculateStudentGradeReport } from "@/lib/grade-report.server";

export const getGuardianData = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { supabase, userId } = context;
    const { data: role, error: roleError } = await supabase
      .from("user_roles")
      .select("role")
      .eq("user_id", userId)
      .eq("role", "guardian")
      .maybeSingle();
    if (roleError) throw new Error("No pudimos verificar tus permisos de acudiente.");
    if (!role) throw new Error("Esta sección es para acudientes.");

    const { data: links, error: linksError } = await supabase
      .from("guardian_links")
      .select("student_id")
      .eq("guardian_id", userId);
    if (linksError) throw new Error("No pudimos cargar los estudiantes vinculados a tu cuenta.");
    const studentIds = [...new Set((links ?? []).map(({ student_id }) => student_id))];
    const familyTasks = kidsWeeks.map(({ n, mission }) => ({
      week: n,
      homework: {
        title: mission.title,
        description: mission.description,
        rubric: mission.rubric,
      },
    }));

    if (!studentIds.length) {
      return {
        children: [],
        groups: [],
        courses: [],
        enrollments: [],
        progress: [],
        submissions: [],
        attendance: [],
        finals: [],
        announcements: [],
        gradeReports: [],
        familyTasks,
      };
    }

    const [childrenResult, enrollmentsResult] = await Promise.all([
      supabase.from("profiles").select("id,full_name,audience").in("id", studentIds),
      supabase.from("enrollments").select("group_id,student_id").in("student_id", studentIds),
    ]);
    if (childrenResult.error || enrollmentsResult.error) {
      throw new Error("No pudimos cargar los estudiantes y sus matrículas.");
    }
    const enrollments = enrollmentsResult.data ?? [];
    const groupIds = [...new Set(enrollments.map(({ group_id }) => group_id))];
    const groupsResult = groupIds.length
      ? await supabase
          .from("groups")
          .select("id,name,course_id,schedule,meeting_url")
          .in("id", groupIds)
      : { data: [], error: null };
    if (groupsResult.error) throw new Error("No pudimos cargar los grupos de tus estudiantes.");
    const groups = groupsResult.data ?? [];
    const courseIds = [...new Set(groups.map(({ course_id }) => course_id))];
    if (!courseIds.length) {
      return {
        children: childrenResult.data ?? [],
        groups,
        courses: [],
        enrollments,
        progress: [],
        submissions: [],
        attendance: [],
        finals: [],
        announcements: [],
        gradeReports: [],
        familyTasks,
      };
    }

    const [
      coursesResult,
      progressResult,
      submissionsResult,
      attendanceResult,
      finalsResult,
      announcementsResult,
    ] = await Promise.all([
      supabase
        .from("courses")
        .select("id,title,audience,content_key,weights,pass_grade,min_attendance")
        .in("id", courseIds),
      supabase
        .from("progress")
        .select("student_id,course_id,activity_key,score,completed")
        .in("student_id", studentIds)
        .in("course_id", courseIds),
      supabase
        .from("submissions")
        .select(
          "id,student_id,course_id,week,text_answer,file_path,file_type,grade,feedback,created_at",
        )
        .in("student_id", studentIds)
        .in("course_id", courseIds)
        .order("created_at", { ascending: false }),
      supabase
        .from("attendance")
        .select("group_id,student_id,week,status")
        .in("group_id", groupIds)
        .in("student_id", studentIds),
      supabase
        .from("final_assessments")
        .select("student_id,course_id,grade,feedback,rubric_scores")
        .in("student_id", studentIds)
        .in("course_id", courseIds),
      supabase
        .from("announcements")
        .select("id,group_id,title,body,created_at")
        .in("group_id", groupIds)
        .order("created_at", { ascending: false }),
    ]);
    const queryResults = [
      coursesResult,
      progressResult,
      submissionsResult,
      attendanceResult,
      finalsResult,
      announcementsResult,
    ];
    if (queryResults.some(({ error }) => error)) {
      throw new Error("No pudimos cargar toda la información académica de tus estudiantes.");
    }

    const courses = coursesResult.data ?? [];
    const progress = progressResult.data ?? [];
    const submissions = submissionsResult.data ?? [];
    const attendance = attendanceResult.data ?? [];
    const finals = finalsResult.data ?? [];
    const gradeReports = enrollments.flatMap((enrollment) => {
      const group = groups.find(({ id }) => id === enrollment.group_id);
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
      children: childrenResult.data ?? [],
      groups,
      courses,
      enrollments,
      progress,
      submissions,
      attendance,
      finals,
      announcements: announcementsResult.data ?? [],
      gradeReports,
      familyTasks,
    };
  });
