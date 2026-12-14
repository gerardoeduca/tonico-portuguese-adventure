import { createFileRoute, Link } from "@tanstack/react-router";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { ArrowLeft, ArrowRight, BookOpen, CalendarDays, Check, CheckCircle2, ClipboardCheck, ExternalLink, GraduationCap, ListChecks, Megaphone, Volume2 } from "lucide-react";
import { useMemo, useState } from "react";
import type { AdultWeek } from "@/content/types";
import { ExerciseRunner } from "@/components/exercise-runner";
import { HomeworkForm } from "@/components/homework-form";
import { Markdown } from "@/components/markdown";
import { RouteError } from "@/components/route-error";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getClassroom } from "@/lib/classroom.functions";
import { speakPortuguese } from "@/lib/course";
import { calculateCourseGrade } from "@/lib/grades";
import { cn } from "@/lib/utils";

const classroomQuery = queryOptions({ queryKey: ["classroom", "adultos"], queryFn: () => getClassroom({ data: "adultos" }) });

export const Route = createFileRoute("/_authenticated/aula-adultos")({
  loader: ({ context }) => context.queryClient.ensureQueryData(classroomQuery),
  errorComponent: RouteError,
  notFoundComponent: () => <p className="p-10 text-center">Curso no encontrado.</p>,
  head: () => ({ meta: [{ title: "Portugués desde cero: primer contacto · Aula de adultos" }, { name: "description", content: "Lecciones, conversación y práctica de portugués para adultos." }, { property: "og:title", content: "Portugués desde cero: primer contacto · Aula de adultos" }, { property: "og:description", content: "Lecciones, conversación y práctica de portugués para adultos." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }, { name: "robots", content: "noindex" }] }),
  component: AdultClassroomPage,
});

function AdultClassroomPage() {
  const { data } = useSuspenseQuery(classroomQuery);
  const [selectedWeek, setSelectedWeek] = useState(1);
  const totalActivities = useMemo(() => data.weeks.reduce((sum, week) => sum + ("practice" in week ? week.practice.length + week.quiz.length : 0), 0), [data.weeks]);
  if (!data.access || !data.course) return <div className="mx-auto max-w-2xl px-5 py-20 text-center"><BookOpen className="mx-auto size-10 text-primary" /><h1 className="mt-5 font-display text-4xl font-semibold">Portugués desde cero: primer contacto</h1><p className="mt-4 leading-7 text-muted-foreground">{data.reason}</p><Button asChild className="mt-6"><Link to="/dashboard"><ArrowLeft />Volver a mi inicio</Link></Button></div>;
  const week = data.weeks[selectedWeek - 1];
  if (!week || !("objectives" in week)) return null;
  const completed = data.progress.filter((row) => row.completed).length;
  const quizScores = data.progress.filter((row) => /^w\d+-q/.test(row.activity_key)).map((row) => row.score);
  const practiceScores = data.progress.filter((row) => /^w\d+-p/.test(row.activity_key)).map((row) => row.score);
  const homeworkGrades = data.submissions.filter((row) => row.grade !== null).map((row) => row.grade!);
  const present = data.attendance.filter((row) => row.status === "present" || row.status === "excused").length;
  const attendanceRate = data.attendance.length ? (present / data.attendance.length) * 100 : null;
  const finalExam = data.progress.find((row) => row.activity_key.startsWith("adult-final"))?.score ?? null;
  const grade = calculateCourseGrade({ practiceScores, quizScores, homeworkGrades, attendanceRate, finalExamScore: finalExam, oralGrade: null, weights: data.course.weights, passGrade: data.course.pass_grade, minAttendance: data.course.min_attendance });
  const savedFor = (id: string) => data.progress.find((row) => row.activity_key === id);

  return (
    <div className="adults-classroom mx-auto max-w-[1500px] px-4 py-6 sm:px-6 lg:px-8">
      <section className="relative overflow-hidden rounded-[2rem] bg-primary p-7 text-primary-foreground sm:p-9">
        <div className="tile-pattern absolute inset-0 opacity-20" />
        <div className="relative flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div><div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-sun"><BookOpen className="size-4" />Portugués introductorio · Adultos</div><h1 className="mt-3 font-display text-4xl font-semibold sm:text-5xl">{data.course.title}</h1><p className="mt-3 text-primary-foreground/75">Del primer “oi” a una conversación con confianza.</p><div className="mt-5 flex flex-wrap gap-4 text-sm"><span className="flex items-center gap-2"><CalendarDays className="size-4 text-sun" />4 semanas · 8 horas en vivo · Inicio por definir</span>{data.group && <span>{data.group.name}{data.group.schedule ? ` · ${data.group.schedule}` : ""}</span>}{data.group?.meeting_url && <a href={data.group.meeting_url} target="_blank" rel="noreferrer" className="flex items-center gap-1 font-bold text-sun hover:underline">Entrar a la clase <ExternalLink className="size-4" /></a>}</div></div>
          <div className="min-w-56 rounded-2xl bg-card/10 p-5 backdrop-blur"><div className="flex items-center justify-between text-sm"><span>Tu avance</span><strong>{completed} actividades</strong></div><Progress value={totalActivities ? (completed / totalActivities) * 100 : 0} className="mt-3 bg-primary-foreground/20" /><p className="mt-3 text-xs text-primary-foreground/65">Promedio actual: {grade.current.toFixed(1)}/10</p></div>
        </div>
      </section>

      {data.announcements.length > 0 && <section className="mt-5 rounded-2xl border border-sun/50 bg-sun/20 p-5"><div className="flex gap-3"><Megaphone className="mt-1 size-5 shrink-0 text-primary" /><div><p className="font-bold">{data.announcements[0]?.title}</p><p className="mt-1 text-sm leading-6 text-muted-foreground">{data.announcements[0]?.body}</p></div></div></section>}

      <div className="mt-8 grid gap-7 lg:grid-cols-[250px_minmax(0,1fr)]">
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <p className="mb-3 px-2 text-xs font-extrabold uppercase tracking-widest text-muted-foreground">Tu recorrido</p>
          <div className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">{data.weeks.map((item) => { const done = data.progress.filter((row) => row.activity_key.startsWith(`w${item.n}-`) && row.completed).length; return <button key={item.n} onClick={() => setSelectedWeek(item.n)} className={cn("flex min-w-52 items-center gap-3 rounded-2xl border bg-card p-3 text-left transition hover:border-primary/40 lg:min-w-0 lg:w-full", selectedWeek === item.n && "border-primary bg-secondary")}><span className={cn("flex size-9 shrink-0 items-center justify-center rounded-xl bg-muted font-display text-lg font-bold", selectedWeek === item.n && "bg-primary text-primary-foreground")}>{item.n}</span><span className="min-w-0"><span className="block truncate text-sm font-bold">{item.title.replaceAll('"', "")}</span><span className="mt-0.5 block text-[11px] text-muted-foreground">{done} actividades hechas</span></span></button>; })}</div>
          <div className="mt-5 rounded-2xl bg-secondary/55 p-4 text-xs leading-5 text-muted-foreground"><GraduationCap className="mb-2 size-5 text-primary" />Para aprobar: nota final ≥ {data.course.pass_grade} y asistencia ≥ {data.course.min_attendance}%.</div>
        </aside>

        <main className="min-w-0">
          <div className="mb-6"><p className="text-sm font-bold text-primary">SEMANA {week.n}</p><h2 className="mt-1 font-display text-4xl font-semibold">{week.title.replaceAll('"', "")}</h2><p className="mt-2 text-sm text-muted-foreground">{week.dates}</p></div>
          <Tabs defaultValue="lesson">
            <TabsList className="grid h-auto w-full grid-cols-2 gap-1 rounded-2xl bg-muted p-1 sm:grid-cols-5"><TabsTrigger value="lesson" className="py-2.5"><BookOpen className="mr-1.5 size-4" />Lección</TabsTrigger><TabsTrigger value="practice" className="py-2.5"><ListChecks className="mr-1.5 size-4" />Práctica</TabsTrigger><TabsTrigger value="quiz" className="py-2.5"><ClipboardCheck className="mr-1.5 size-4" />Evaluación</TabsTrigger><TabsTrigger value="homework" className="py-2.5"><CheckCircle2 className="mr-1.5 size-4" />Tarea</TabsTrigger>{week.n === data.weeks.length && <TabsTrigger value="final" className="py-2.5"><GraduationCap className="mr-1.5 size-4" />Final</TabsTrigger>}</TabsList>
            <TabsContent value="lesson" className="mt-6 space-y-6">
              <section className="rounded-3xl border bg-card p-6 sm:p-8"><h3 className="font-display text-2xl font-semibold">Lo que vas a lograr</h3><div className="mt-5 grid gap-3 sm:grid-cols-2">{week.objectives.map((objective) => <div key={objective} className="flex gap-3 rounded-xl bg-secondary/40 p-4 text-sm leading-6"><Check className="mt-1 size-4 shrink-0 text-primary" /><Markdown text={objective} /></div>)}</div></section>
              <section className="rounded-3xl border bg-card p-6 sm:p-8"><h3 className="font-display text-2xl font-semibold">Guía de la semana</h3><Markdown text={week.theory} className="mt-4" /></section>
              <section className="rounded-3xl border bg-card p-6 sm:p-8"><div className="flex items-center justify-between gap-4"><div><p className="text-xs font-bold uppercase tracking-widest text-primary">Para hablar desde hoy</p><h3 className="mt-1 font-display text-2xl font-semibold">Vocabulario</h3></div><Volume2 className="size-6 text-primary" /></div><div className="mt-5 grid gap-3 md:grid-cols-2">{week.vocab.map((word) => <div key={`${word.pt}-${word.es}`} className="flex items-center gap-3 rounded-xl border p-4"><Button variant="ghost" size="icon" className="shrink-0 rounded-full bg-secondary text-primary" onClick={() => speakPortuguese(word.pt)} aria-label={`Escuchar ${word.pt}`}><Volume2 /></Button><div className="min-w-0"><p className="font-bold text-primary">{word.pt}</p><p className="text-sm text-muted-foreground">{word.es}</p>{word.pron && <p className="mt-1 text-xs italic text-muted-foreground">/{word.pron}/</p>}</div></div>)}</div></section>
              {week.dialogues.map((dialogue) => <section key={dialogue.title} className="rounded-3xl border bg-card p-6 sm:p-8"><h3 className="font-display text-2xl font-semibold">{dialogue.title}</h3>{dialogue.context && <p className="mt-2 text-sm text-muted-foreground">{dialogue.context}</p>}<div className="mt-6 space-y-4">{dialogue.lines.map((line, index) => <div key={index} className="flex gap-3 rounded-2xl bg-muted/45 p-4"><Button variant="ghost" size="icon" className="shrink-0 rounded-full text-primary" onClick={() => speakPortuguese(line.text)} aria-label="Escuchar diálogo"><Volume2 /></Button><div><p className="text-xs font-bold uppercase tracking-wider text-primary">{line.speaker}</p><p className="mt-1 leading-7">{line.text}</p></div></div>)}</div>{dialogue.questions && <div className="mt-6"><ExerciseRunner exercise={dialogue.questions} contentKey="adultos" saved={savedFor(dialogue.questions.id)} canSubmit={data.canSubmit} /></div>}</section>)}
              {data.canTeach && week.teacherPlan && <details className="rounded-2xl border border-dashed bg-muted/30 p-5"><summary className="cursor-pointer font-bold text-primary">Plan para el profesor</summary><Markdown text={week.teacherPlan} className="mt-4" /></details>}
            </TabsContent>
            <TabsContent value="practice" className="mt-6 space-y-5">{week.practice.map((exercise) => <ExerciseRunner key={exercise.id} exercise={exercise} contentKey="adultos" saved={savedFor(exercise.id)} canSubmit={data.canSubmit} />)}</TabsContent>
            <TabsContent value="quiz" className="mt-6"><div className="mb-5 rounded-2xl bg-secondary/50 p-5"><h3 className="font-bold">Mini-evaluación · 10 puntos</h3><p className="mt-1 text-sm text-muted-foreground">Responde las diez actividades. Cada una vale un punto y puedes mejorar tu resultado.</p></div><div className="space-y-5">{week.quiz.map((exercise) => <ExerciseRunner key={exercise.id} exercise={exercise} contentKey="adultos" saved={savedFor(exercise.id)} canSubmit={data.canSubmit} />)}</div></TabsContent>
            <TabsContent value="homework" className="mt-6"><HomeworkForm homework={week.homework} week={week.n} contentKey="adultos" existing={data.submissions.find((row) => row.week === week.n)} canSubmit={data.canSubmit} /></TabsContent>
            {week.n === data.weeks.length && data.final && <TabsContent value="final" className="mt-6 space-y-6"><section className="rounded-3xl bg-primary p-7 text-primary-foreground"><GraduationCap className="size-8 text-sun" /><h3 className="mt-4 font-display text-3xl font-semibold">Tu meta está cerca</h3><p className="mt-3 max-w-2xl leading-7 text-primary-foreground/75">{data.final.examDescription}</p></section>{data.final.exam.map((exercise) => <ExerciseRunner key={exercise.id} exercise={exercise} contentKey="adultos" saved={savedFor(exercise.id)} canSubmit={data.canSubmit} />)}<section className="rounded-3xl border bg-card p-7"><h3 className="font-display text-2xl font-semibold">Presentación oral</h3><p className="mt-3 leading-7 text-muted-foreground">{data.final.oralDescription}</p><div className="mt-5 grid gap-3 sm:grid-cols-2">{data.final.oralRubric.map((item) => <div key={item.criterion} className="rounded-xl bg-muted/50 p-4"><p className="font-bold">{item.criterion}</p><p className="text-sm text-muted-foreground">{item.points} puntos</p></div>)}</div></section></TabsContent>}
          </Tabs>
          <div className="classroom-footer-buttons mt-8 flex items-center justify-between"><Button variant="outline" disabled={selectedWeek === 1} onClick={() => setSelectedWeek((current) => Math.max(1, current - 1))}><ArrowLeft />Semana anterior</Button><Button variant="outline" disabled={selectedWeek === data.weeks.length} onClick={() => setSelectedWeek((current) => Math.min(data.weeks.length, current + 1))}>Siguiente semana<ArrowRight /></Button></div>
        </main>
      </div>
    </div>
  );
}
