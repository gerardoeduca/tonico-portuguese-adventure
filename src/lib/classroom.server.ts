import type { SupabaseClient } from "@supabase/supabase-js";
import { adultFinal, adultWeeks } from "@/content/adultos";
import { kidsWeeks } from "@/content/ninos";
import type { AdultWeek, Exercise, KidsWeek } from "@/content/types";
import type { Database } from "@/integrations/supabase/types";
import type { ClassroomData } from "@/lib/course";

type Client = SupabaseClient<Database>;

function sanitizeExercise(exercise: Exercise): Exercise {
  const copy = JSON.parse(JSON.stringify(exercise)) as Exercise;
  if (copy.type === "mc" || copy.type === "listen") {
    copy.items.forEach((item) => delete (item as { answer?: number }).answer);
  } else if (copy.type === "fill") {
    copy.items.forEach((item) => delete (item as { answers?: string[] }).answers);
  } else if (copy.type === "order") {
    copy.items.forEach((item) => delete (item as { answer?: string }).answer);
  } else if (copy.type === "tf") {
    copy.items.forEach((item) => delete (item as { answer?: boolean }).answer);
  } else if (copy.type === "clock") {
    copy.items.forEach((item) => delete (item as { answer?: string }).answer);
  } else if (copy.type === "classify") {
    copy.items.forEach((item) => delete (item as { category?: string }).category);
  } else if (copy.type === "dialogue_choice") {
    copy.turns.forEach((turn) => delete (turn as { answer?: number }).answer);
  }
  return copy;
}

function sanitizeAdultWeek(week: AdultWeek, staff: boolean): AdultWeek {
  return {
    ...week,
    teacherPlan: staff ? week.teacherPlan : "",
    practice: week.practice.map(sanitizeExercise),
    quiz: week.quiz.map(sanitizeExercise),
    dialogues: week.dialogues.map((dialogue) => ({
      ...dialogue,
      ...(dialogue.questions ? { questions: sanitizeExercise(dialogue.questions) } : {}),
    })),
  };
}

function sanitizeKidsWeek(week: KidsWeek, staff: boolean): KidsWeek {
  return {
    ...week,
    teacherPlan: staff ? week.teacherPlan : "",
    story: {
      ...week.story,
      ...(week.story.questions ? { questions: sanitizeExercise(week.story.questions) } : {}),
    },
    games: week.games.map(sanitizeExercise),
    challenge: week.challenge.map(sanitizeExercise),
    ...(week.finalGame ? { finalGame: week.finalGame.map(sanitizeExercise) } : {}),
  };
}

export function findExercise(contentKey: string, activityKey: string) {
  if (contentKey === "adultos") {
    for (const week of adultWeeks) {
      const found = [...week.practice, ...week.quiz].find((exercise) => exercise.id === activityKey);
      if (found) return found;
      for (const dialogue of week.dialogues) {
        if (dialogue.questions?.id === activityKey) return dialogue.questions;
      }
    }
    return adultFinal.exam.find((exercise) => exercise.id === activityKey) ?? null;
  }
  for (const week of kidsWeeks) {
    const found = [...week.games, ...week.challenge, ...(week.finalGame ?? [])].find(
      (exercise) => exercise.id === activityKey,
    );
    if (found) return found;
    if (week.story.questions?.id === activityKey) return week.story.questions;
  }
  return null;
}

export async function getClassroomData(
  supabase: Client,
  userId: string,
  contentKey: "adultos" | "ninos",
): Promise<ClassroomData> {
  const { data: course, error: courseError } = await supabase
    .from("courses")
    .select("id,title,audience,start_date,end_date,pass_grade,min_attendance,weights")
    .eq("content_key", contentKey)
    .single();
  if (courseError || !course) throw new Error("No encontramos este curso.");

  const [{ data: roleRows }, { data: groups }, { data: ownEnrollments }] = await Promise.all([
    supabase.from("user_roles").select("role").eq("user_id", userId),
    supabase.from("groups").select("id,name,schedule,meeting_url,course_id").eq("course_id", course.id),
    supabase.from("enrollments").select("group_id").eq("student_id", userId),
  ]);
  const roles = (roleRows ?? []).map((row) => row.role);
  const staff = roles.includes("admin") || roles.includes("teacher");
  const enrolled = (ownEnrollments ?? []).some((enrollment) =>
    (groups ?? []).some((group) => group.id === enrollment.group_id),
  );
  const guardian = roles.includes("guardian");
  const access = roles.includes("admin") || (groups ?? []).length > 0;
  const group = groups?.[0] ?? null;

  if (!access) {
    return {
      access: false,
      reason: guardian
        ? "Cuando el administrador vincule a tu hijo o hija verás aquí su recorrido."
        : "Tu cuenta está activa, pero todavía no tienes una matrícula en este curso. Escríbele al administrador para completar tu inscripción.",
      canSubmit: false,
      canTeach: false,
      course: null,
      group: null,
      weeks: [],
      final: null,
      progress: [],
      submissions: [],
      attendance: [],
      announcements: [],
    };
  }

  const [{ data: progress }, { data: submissions }, { data: attendance }, { data: announcements }] =
    await Promise.all([
      supabase.from("progress").select("activity_key,score,max_score,attempts,completed,data").eq("student_id", userId).eq("course_id", course.id),
      supabase.from("submissions").select("id,week,text_answer,file_path,file_type,grade,feedback,created_at").eq("student_id", userId).eq("course_id", course.id).order("week"),
      group ? supabase.from("attendance").select("week,status").eq("student_id", userId).eq("group_id", group.id) : Promise.resolve({ data: [] }),
      group ? supabase.from("announcements").select("id,title,body,created_at").eq("group_id", group.id).order("created_at", { ascending: false }) : Promise.resolve({ data: [] }),
    ]);

  return {
    access: true,
    canSubmit: roles.includes("student") && enrolled,
    canTeach: staff,
    course: {
      id: course.id,
      title: course.title,
      audience: course.audience,
      start_date: course.start_date,
      end_date: course.end_date,
      pass_grade: Number(course.pass_grade),
      min_attendance: Number(course.min_attendance),
      weights: course.weights as Record<string, number>,
    },
    group: group ? { id: group.id, name: group.name, schedule: group.schedule, meeting_url: group.meeting_url } : null,
    weeks: contentKey === "adultos"
      ? adultWeeks.map((week) => sanitizeAdultWeek(week, staff))
      : kidsWeeks.map((week) => sanitizeKidsWeek(week, staff)),
    final: contentKey === "adultos"
      ? { ...adultFinal, exam: adultFinal.exam.map(sanitizeExercise) }
      : null,
    progress: (progress ?? []).map((row) => ({
      activity_key: row.activity_key,
      score: Number(row.score),
      max_score: Number(row.max_score),
      attempts: row.attempts,
      completed: row.completed,
      data: row.data as { [key: string]: import("@/integrations/supabase/types").Json | undefined },
    })),
    submissions: (submissions ?? []).map((row) => ({
      id: row.id,
      week: row.week,
      text_answer: row.text_answer,
      file_path: row.file_path,
      file_type: row.file_type,
      grade: row.grade === null ? null : Number(row.grade),
      feedback: row.feedback,
      created_at: row.created_at,
    })),
    attendance: attendance ?? [],
    announcements: announcements ?? [],
  };
}
