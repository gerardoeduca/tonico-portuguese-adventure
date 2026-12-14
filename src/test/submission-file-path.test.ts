import { describe, expect, it } from "vitest";
import { submissionFilePathSchema } from "@/lib/submission-file-path";

describe("submission file paths", () => {
  const studentId = "d1f6b71c-ff06-4a2d-a711-24aaf57c91a4";

  it("accepts a path in the student content and week folder", () => {
    expect(
      submissionFilePathSchema.safeParse(
        `${studentId}/ninos/semana-4/83f260d1-1b33-4f5c-bf4b-5edc52ab19a0.mp4`,
      ).success,
    ).toBe(true);
  });

  it("rejects traversal and paths outside the introductory weeks", () => {
    expect(
      submissionFilePathSchema.safeParse(`${studentId}/ninos/../../private/file.pdf`).success,
    ).toBe(false);
    expect(submissionFilePathSchema.safeParse(`${studentId}/ninos/semana-5/file.pdf`).success).toBe(
      false,
    );
  });
});
