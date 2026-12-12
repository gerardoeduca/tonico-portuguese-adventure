import { describe, expect, it } from "vitest";
import { calculateCourseGrade, starsFromScore } from "@/lib/grades";

const adultWeights = { homework: 30, quizzes: 20, attendance: 10, final_exam: 15, oral: 25 };
const kidsWeights = { practice: 25, quizzes: 25, homework: 20, attendance: 10, final_exam: 10, oral: 10 };

describe("course grade rules", () => {
  it("applies Gerardo's adult weights to every component", () => {
    const result = calculateCourseGrade({
      practiceScores: [8], quizScores: [8], homeworkGrades: [10], attendanceRate: 100,
      finalExamScore: 8, oralGrade: 6, weights: adultWeights,
    });
    expect(result.overall).toBe(8.3);
    expect(result.complete).toBe(true);
    expect(result.passed).toBe(true);
  });

  it("does not approve a complete course below grade 6", () => {
    const result = calculateCourseGrade({
      practiceScores: [5], quizScores: [5], homeworkGrades: [5], attendanceRate: 100,
      finalExamScore: 5, oralGrade: 5, weights: adultWeights,
    });
    expect(result.overall).toBe(5.5);
    expect(result.passed).toBe(false);
  });

  it("does not approve with less than 75 percent attendance", () => {
    const result = calculateCourseGrade({
      practiceScores: [10], quizScores: [10], homeworkGrades: [10], attendanceRate: 74,
      finalExamScore: 10, oralGrade: 10, weights: adultWeights,
    });
    expect(result.passed).toBe(false);
  });

  it("does not mark a partial course as passed", () => {
    const result = calculateCourseGrade({
      practiceScores: [], quizScores: [10], homeworkGrades: [], attendanceRate: null,
      finalExamScore: null, oralGrade: null, weights: adultWeights,
    });
    expect(result.current).toBe(10);
    expect(result.complete).toBe(false);
    expect(result.passed).toBe(false);
  });

  it("applies the kids weights to every component", () => {
    const result = calculateCourseGrade({
      practiceScores: [8], quizScores: [6], homeworkGrades: [10], attendanceRate: 100,
      finalExamScore: 8, oralGrade: 6, weights: kidsWeights,
    });
    expect(result.overall).toBe(7.9);
    expect(result.complete).toBe(true);
    expect(result.passed).toBe(true);
  });

  it("sums the kids weights to one hundred", () => {
    expect(Object.values(kidsWeights).reduce((sum, weight) => sum + weight, 0)).toBe(100);
  });

  it("converts the numeric score to at most five stars", () => {
    expect(starsFromScore(10)).toBe(5);
    expect(starsFromScore(7)).toBe(4);
    expect(starsFromScore(0)).toBe(0);
  });
});
