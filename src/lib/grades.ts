export type CourseWeights = Record<string, number>;

export type GradeInput = {
  practiceScores: number[];
  quizScores: number[];
  homeworkGrades: number[];
  challengeScores?: number[];
  finalGameScores?: number[];
  attendanceRate: number | null;
  finalExamScore: number | null;
  oralGrade: number | null;
  weights: CourseWeights;
  passGrade?: number;
  minAttendance?: number;
};

const average = (values: number[]) =>
  values.length ? values.reduce((sum, value) => sum + value, 0) / values.length : null;

export function calculateCourseGrade(input: GradeInput) {
  const raw: Record<string, number | null> = {
    practice: average(input.practiceScores),
    quizzes: average(input.quizScores),
    homework: average(input.homeworkGrades),
    challenges: average(input.challengeScores ?? []),
    attendance: input.attendanceRate === null ? null : input.attendanceRate / 10,
    final_exam: input.finalExamScore,
    final_game: average(input.finalGameScores ?? []),
    oral: input.oralGrade,
  };
  const components = Object.entries(input.weights).map(([key, weight]) => ({
    key,
    weight,
    score: raw[key] ?? null,
  }));
  const earned = components.reduce(
    (sum, component) => sum + (component.score ?? 0) * component.weight,
    0,
  );
  const coveredWeight = components.reduce(
    (sum, component) => sum + (component.score === null ? 0 : component.weight),
    0,
  );
  const complete = coveredWeight === 100;
  const overall = earned / 100;
  const current = coveredWeight ? earned / coveredWeight : 0;
  const attendance = input.attendanceRate ?? 0;
  return {
    components,
    coveredWeight,
    complete,
    overall,
    current,
    passed:
      complete &&
      overall >= (input.passGrade ?? 6) &&
      attendance >= (input.minAttendance ?? 75),
  };
}

export function starsFromScore(score: number) {
  return Math.max(0, Math.min(5, Math.round(score / 2)));
}
