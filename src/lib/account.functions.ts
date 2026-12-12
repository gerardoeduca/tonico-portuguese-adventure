import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

export const getPortalData = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { supabase, userId } = context;
    const [profileResult, rolesResult, groupsResult, coursesResult, enrollmentsResult, progressResult, submissionsResult] = await Promise.all([
      supabase.from("profiles").select("id,full_name,email,audience,active").eq("id", userId).single(),
      supabase.from("user_roles").select("role").eq("user_id", userId),
      supabase.from("groups").select("id,name,course_id,schedule,meeting_url"),
      supabase.from("courses").select("id,title,audience,content_key,start_date,end_date,weeks,pass_grade,min_attendance,weights"),
      supabase.from("enrollments").select("group_id,student_id"),
      supabase.from("progress").select("activity_key,score,max_score,completed,course_id").eq("student_id", userId),
      supabase.from("submissions").select("week,grade,course_id").eq("student_id", userId),
    ]);
    if (profileResult.error) throw new Error("No pudimos cargar tu perfil.");
    const roles = (rolesResult.data ?? []).map((row) => row.role);
    const groups = groupsResult.data ?? [];
    const courses = coursesResult.data ?? [];
    const ownGroupIds = new Set((enrollmentsResult.data ?? []).filter((row) => row.student_id === userId).map((row) => row.group_id));
    return {
      profile: profileResult.data,
      roles,
      groups: groups.map((group) => ({
        ...group,
        course: courses.find((course) => course.id === group.course_id) ?? null,
        enrolled: ownGroupIds.has(group.id),
      })),
      progress: (progressResult.data ?? []).map((row) => ({ ...row, score: Number(row.score), max_score: Number(row.max_score) })),
      submissions: (submissionsResult.data ?? []).map((row) => ({ ...row, grade: row.grade === null ? null : Number(row.grade) })),
    };
  });
