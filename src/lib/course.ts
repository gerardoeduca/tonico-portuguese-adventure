import type { AdultWeek, Exercise, KidsWeek, Rubric } from "@/content/types";
import type { Json } from "@/integrations/supabase/types";

export type ProgressRecord = {
  activity_key: string;
  score: number;
  max_score: number;
  attempts: number;
  completed: boolean;
  data: { [key: string]: Json | undefined };
};

export type ClassroomData = {
  access: boolean;
  reason?: string;
  canSubmit: boolean;
  canTeach: boolean;
  course: {
    id: string;
    title: string;
    audience: "kids" | "adults";
    start_date: string | null;
    end_date: string | null;
    pass_grade: number;
    min_attendance: number;
    weights: Record<string, number>;
  } | null;
  group: { id: string; name: string; schedule: string; meeting_url: string } | null;
  weeks: (AdultWeek | KidsWeek)[];
  final: { examDescription: string; exam: Exercise[]; oralDescription: string; oralRubric: Rubric } | null;
  progress: ProgressRecord[];
  submissions: {
    id: string;
    week: number;
    text_answer: string;
    file_path: string | null;
    file_type: string | null;
    grade: number | null;
    feedback: string | null;
    created_at: string;
  }[];
  attendance: { week: number; status: string }[];
  announcements: { id: string; title: string; body: string; created_at: string }[];
};

export function speakPortuguese(text: string) {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text.replaceAll("*", ""));
  utterance.lang = "pt-BR";
  utterance.rate = 0.82;
  window.speechSynthesis.speak(utterance);
}

export function activityCount(exercises: Exercise[]) {
  return exercises.reduce((total, exercise) => {
    if ("items" in exercise) return total + exercise.items.length;
    if ("pairs" in exercise) return total + exercise.pairs.length;
    if ("turns" in exercise) return total + exercise.turns.length;
    return total + 1;
  }, 0);
}
