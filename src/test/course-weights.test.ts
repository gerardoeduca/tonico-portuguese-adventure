import { describe, expect, it } from "vitest";
import {
  hasCurrentCourseWeights,
  parseCourseWeights,
  recommendedCourseWeights,
} from "@/lib/course-weights";

describe("course weight configuration", () => {
  it("accepts the recommended adult and child distributions", () => {
    expect(parseCourseWeights("adults", recommendedCourseWeights.adults)).toEqual(
      recommendedCourseWeights.adults,
    );
    expect(parseCourseWeights("kids", recommendedCourseWeights.kids)).toEqual(
      recommendedCourseWeights.kids,
    );
  });

  it("rejects weights that do not total 100 percent", () => {
    expect(() =>
      parseCourseWeights("kids", { ...recommendedCourseWeights.kids, final_game: 9 }),
    ).toThrow("Las ponderaciones deben sumar exactamente 100 %.");
  });

  it("rejects categories that do not belong to the course audience", () => {
    expect(() =>
      parseCourseWeights("kids", { ...recommendedCourseWeights.kids, quizzes: 0 }),
    ).toThrow("Usa únicamente las categorías de calificación de este curso.");
  });

  it("recognizes legacy child weights without treating them as the current model", () => {
    expect(
      hasCurrentCourseWeights("kids", {
        practice: 25,
        quizzes: 25,
        homework: 20,
        attendance: 10,
        final_exam: 10,
        oral: 10,
      }),
    ).toBe(false);
  });
});
