import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

export const getGuardianData = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { supabase, userId } = context;
    const { data: role } = await supabase.from("user_roles").select("role").eq("user_id", userId).eq("role", "guardian").maybeSingle();
    if (!role) throw new Error("Esta sección es para acudientes.");
    const { data: links } = await supabase.from("guardian_links").select("student_id").eq("guardian_id", userId);
    const ids = (links ?? []).map((link) => link.student_id);
    if (!ids.length) return { children: [], groups: [], courses: [], enrollments: [], progress: [], submissions: [], attendance: [], announcements: [] };
    const [children, enrollments, progress, submissions, attendance] = await Promise.all([
      supabase.from("profiles").select("id,full_name,audience").in("id", ids),
      supabase.from("enrollments").select("group_id,student_id").in("student_id", ids),
      supabase.from("progress").select("student_id,course_id,activity_key,score,completed").in("student_id", ids),
      supabase.from("submissions").select("id,student_id,course_id,week,text_answer,file_path,file_type,grade,feedback,created_at").in("student_id", ids),
      supabase.from("attendance").select("group_id,student_id,week,status").in("student_id", ids),
    ]);
    const groupIds = [...new Set((enrollments.data ?? []).map((row) => row.group_id))];
    const groups = groupIds.length ? await supabase.from("groups").select("id,name,course_id,schedule,meeting_url").in("id", groupIds) : { data: [] };
    const courseIds = [...new Set((groups.data ?? []).map((group) => group.course_id))];
    const courses = courseIds.length ? await supabase.from("courses").select("id,title,audience,content_key,weights,pass_grade,min_attendance").in("id", courseIds) : { data: [] };
    const announcements = groupIds.length ? await supabase.from("announcements").select("id,group_id,title,body,created_at").in("group_id", groupIds).order("created_at", { ascending: false }) : { data: [] };
    return {
      children: children.data ?? [], groups: groups.data ?? [], courses: courses.data ?? [],
      enrollments: enrollments.data ?? [], progress: progress.data ?? [], submissions: submissions.data ?? [],
      attendance: attendance.data ?? [], announcements: announcements.data ?? [],
    };
  });
