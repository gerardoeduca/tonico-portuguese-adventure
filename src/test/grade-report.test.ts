import { describe, expect, it } from "vitest";
import { kidsWeeks } from "@/content/introductorio";
import { calculateStudentGradeReport } from "@/lib/grade-report.server";
import { recommendedCourseWeights } from "@/lib/course-weights";

describe("server course grade reports", () => {
  it("calculates child grades from family tasks, challenges, attendance, final game and presentation", () => {
    const courseId = "course-1";
    const studentId = "student-1";
    const groupId = "group-1";
    const challenge = kidsWeeks[0]!.challenge[0]!;
    const finalGame = kidsWeeks[3]!.finalGame![0]!;

    const report = calculateStudentGradeReport({
      course: {
        id: courseId,
        audience: "kids",
        weights: recommendedCourseWeights.kids,
        pass_grade: 6,
        min_attendance: 75,
      },
      studentId,
      groupId,
      progress: [
        {
          student_id: studentId,
          course_id: courseId,
          activity_key: challenge.id,
          score: 8,
          completed: true,
        },
        {
          student_id: studentId,
          course_id: courseId,
          activity_key: finalGame.id,
          score: 6,
          completed: true,
        },
        {
          student_id: "other-student",
          course_id: courseId,
          activity_key: challenge.id,
          score: 0,
          completed: true,
        },
      ],
      submissions: [{ student_id: studentId, course_id: courseId, grade: 10 }],
      attendance: [
        { student_id: studentId, group_id: groupId, status: "present" },
        { student_id: studentId, group_id: groupId, status: "excused" },
      ],
      finalAssessments: [{ student_id: studentId, course_id: courseId, grade: 8 }],
    });

    expect(report.overall).toBe(8.8);
    expect(report.attendanceRate).toBe(100);
    expect(report.complete).toBe(true);
    expect(report.passed).toBe(true);
  });
});
