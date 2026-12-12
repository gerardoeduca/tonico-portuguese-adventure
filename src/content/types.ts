// Course content model. Content lives in code (src/content/*), progress/grades in the database.
export type Exercise = { id: string; title: string; instructions?: string } & (
  | { type: "mc"; items: { prompt: string; audio?: string; options: string[]; answer: number }[] }
  | { type: "fill"; bank?: string[]; items: { prompt: string; audio?: string; answers: string[] }[] } // prompt uses ___ for the blank; answers = accepted variants
  | { type: "order"; items: { words: string[]; answer: string }[] } // words in scrambled order
  | { type: "match"; pairs: { left: string; right: string }[] }
  | { type: "classify"; categories: string[]; items: { text: string; category: string }[] }
  | { type: "tf"; context?: string; items: { statement: string; answer: boolean }[] }
  | { type: "clock"; items: { prompt: string; answer: string }[] } // answer "H:MM" 12h e.g. "3:30"
  | { type: "dialogue_choice"; turns: { line: string; speaker: string; options: string[]; answer: number }[] } // restaurant simulator etc.
  | { type: "memory"; pairs: { emoji: string; word: string }[] }
  | { type: "listen"; items: { audio: string; options: { emoji?: string; text: string }[]; answer: number }[] } // hear audio, tap option
  | { type: "record"; prompt: string } // practice-only voice recording, not graded
  | { type: "activity"; text: string } // non auto-gradable instructions (draw, color, class activity)
);
export type Rubric = { criterion: string; points: number }[];
export type Line = { speaker: string; text: string };

export type AdultWeek = {
  n: number; title: string; dates: string; classNote?: string;
  objectives: string[];
  theory: string; // markdown (tables allowed), Portuguese bold phrases with **...**
  vocab: { pt: string; es: string; pron?: string }[];
  dialogues: { title: string; context?: string; lines: Line[]; questions?: Exercise }[]; // dialogues and readings (for readings use a single line with speaker "")
  practice: Exercise[];
  homework: { title: string; description: string; rubric: Rubric };
  quiz: Exercise[]; // 10 items total, 1 pt each
  teacherPlan: string; // markdown
};
export type KidsWeek = {
  n: number; title: string; dates: string; classNote?: string; medal: string;
  goals: string[];
  story: { intro?: string; lines: Line[]; questions?: Exercise };
  words: { emoji: string; pt: string; es: string; pron?: string }[];
  wordsNote?: string;
  phrases: { pt: string; es: string }[];
  song: { title: string; note?: string; lyrics: string[]; extra?: string };
  games: Exercise[];
  mission: { title: string; description: string; rubric: Rubric };
  challenge: Exercise[]; // 10 items total
  finalGame?: Exercise[]; // week 8 only, 20 items
  finalShow?: { description: string; rubric: Rubric };
  teacherPlan: string;
};
