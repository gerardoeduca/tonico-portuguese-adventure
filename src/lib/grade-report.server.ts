import { adultFinal, adultWeeks, kidsWeeks } from "@/content/introductorio";
import type { Json } from "@/integrations/supabase/types";
import { calculateCourseGrade, type CourseWeights } from "@/lib/grades";

type Course = {
  id: string;
  audience: "adults" | "kids";
  weights: Json;
  pass_grade: number;
  min_attendance: number;
};

type ProgressRow = {
  student_id: string;
  course_id: string;
  activity_key: string;
  score: number;
  completed: boolean;
};

type SubmissionRow = {
  student_id: string;
  course_id: string;
  grade: number | null;
};

type AttendanceRow = {
  student_id: string;
  group_id: string;
  status: string;
};

type FinalAssessmentRow = {
  student_id: string;
  course_id: string;
  grade: number;
};

function numericWeights(value: Json): CourseWeights {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return {};

  const weights: CourseWeights = {};
  for (const [key, weight] of Object.entries(value)) {
    if (typeof weight === "number") weights[key] = weight;
  }
  return weights;
}

function average(values: number[]) {
  return values.length ? values.reduce((sum, value) => sum + value, 0) / values.length : null;
}

const adultPracticeIds = new Set(adultWeeks.flatMap((week) => week.practice.map(({ id }) => id)));
const adultQuizIds = new Set(adultWeeks.flatMap((week) => week.quiz.map(({ id }) => id)));
const adultFinalIds = new Set(adultFinal.exam.map(({ id }) => id));
const kidsGameIds = new Set(kidsWeeks.flatMap((week) => week.games.map(({ id }) => id)));
const kidsChallengeIds = new Set(kidsWeeks.flatMap((week) => week.challenge.map(({ id }) => id)));
const kidsFinalGameIds = new Set(
  kidsWeeks.flatMap((week) => (week.finalGame ?? []).map(({ id }) => id)),
);

export function calculateStudentGradeReport({
  course,
  studentId,
  groupId,
  progress,
  submissions,
  attendance,
  finalAssessments,
}: {
  course: Course;
  studentId: string;
  groupId: string;
  progress: ProgressRow[];
  submissions: SubmissionRow[];
  attendance: AttendanceRow[];
  finalAssessments: FinalAssessmentRow[];
}) {
  const studentProgress = progress.filter(
    (row) => row.student_id === studentId && row.course_id === course.id && row.completed,
  );
  const scoresFor = (ids: Set<string>) =>
    studentProgress.filter((row) => ids.has(row.activity_key)).map((row) => Number(row.score));
  const homeworkGrades = submissions
    .filter(
      (row) => row.student_id === studentId && row.course_id === course.id && row.grade !== null,
    )
    .map((row) => Number(row.grade));
  const studentAttendance = attendance.filter(
    (row) => row.student_id === studentId && row.group_id === groupId,
  );
  const attendanceRate = studentAttendance.length
    ? (studentAttendance.filter((row) => row.status === "present" || row.status === "excused")
        .length /
        studentAttendance.length) *
      100
    : null;
  const finalAssessment = finalAssessments.find(
    (row) => row.student_id === studentId && row.course_id === course.id,
  );

  const practiceScores =
    course.audience === "adults" ? scoresFor(adultPracticeIds) : scoresFor(kidsGameIds);
  const quizScores =
    course.audience === "adults" ? scoresFor(adultQuizIds) : scoresFor(kidsChallengeIds);
  const finalGameScores = course.audience === "kids" ? scoresFor(kidsFinalGameIds) : [];
  const finalExamScores =
    course.audience === "adults"
      ? scoresFor(adultFinalIds)
      : course.audience === "kids"
        ? finalGameScores
        : [];

  return {
    ...calculateCourseGrade({
      practiceScores,
      quizScores,
      homeworkGrades,
      challengeScores: course.audience === "kids" ? quizScores : [],
      finalGameScores,
      attendanceRate,
      finalExamScore: average(finalExamScores),
      oralGrade: finalAssessment ? Number(finalAssessment.grade) : null,
      weights: numericWeights(course.weights),
      passGrade: Number(course.pass_grade),
      minAttendance: Number(course.min_attendance),
    }),
    attendanceRate,
  };
}
