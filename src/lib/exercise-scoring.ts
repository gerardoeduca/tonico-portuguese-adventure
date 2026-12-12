import type { Exercise } from "@/content/types";

export type ExerciseAnswers = Record<string, unknown>;

const normalize = (value: unknown) =>
  String(value ?? "")
    .trim()
    .toLocaleLowerCase("pt-BR")
    .replace(/\s+/g, " ");

const same = (actual: unknown, expected: unknown) => normalize(actual) === normalize(expected);

export function scoreExercise(exercise: Exercise, answers: ExerciseAnswers) {
  let earned = 0;
  let total = 0;

  if (exercise.type === "record" || exercise.type === "activity") {
    return { score: 0, maxScore: 0, completed: answers["completed"] === true };
  }
  if (exercise.type === "memory") {
    return {
      score: answers["completed"] === true ? 10 : 0,
      maxScore: 10,
      completed: answers["completed"] === true,
    };
  }
  if (exercise.type === "match") {
    total = exercise.pairs.length;
    exercise.pairs.forEach((pair, index) => {
      if (same(answers[String(index)], pair.right)) earned += 1;
    });
  } else if (exercise.type === "classify") {
    total = exercise.items.length;
    exercise.items.forEach((item, index) => {
      if (same(answers[String(index)], item.category)) earned += 1;
    });
  } else if (exercise.type === "dialogue_choice") {
    total = exercise.turns.length;
    exercise.turns.forEach((turn, index) => {
      if (Number(answers[String(index)]) === turn.answer) earned += 1;
    });
  } else {
    total = exercise.items.length;
    exercise.items.forEach((item, index) => {
      const answer = answers[String(index)];
      if (exercise.type === "mc" && "answer" in item && Number(answer) === item.answer) earned += 1;
      if (exercise.type === "listen" && "answer" in item && Number(answer) === item.answer) earned += 1;
      if (exercise.type === "fill" && "answers" in item && item.answers.some((accepted) => same(answer, accepted))) earned += 1;
      if (exercise.type === "order" && "answer" in item && Array.isArray(answer) && same(answer.join(" "), item.answer)) earned += 1;
      if (exercise.type === "tf" && "answer" in item && typeof answer === "boolean" && answer === item.answer) earned += 1;
      if (exercise.type === "clock" && "answer" in item && same(answer, item.answer)) earned += 1;
    });
  }

  return {
    score: total ? Math.round((earned / total) * 1000) / 100 : 0,
    maxScore: total ? 10 : 0,
    completed: total > 0,
  };
}
