import { createFileRoute, Link } from "@tanstack/react-router";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { ArrowLeft, ArrowRight, Check, Gift, ListChecks, Music2, Sparkles, Trophy, Volume2 } from "lucide-react";
import { useMemo, useState } from "react";
import tonico1 from "@/assets/tonico-pose-1.png.asset.json";
import tonico2 from "@/assets/tonico-pose-2.png.asset.json";
import tonico3 from "@/assets/tonico-pose-3.png.asset.json";
import tonico4 from "@/assets/tonico-pose-4.png.asset.json";
import tonico5 from "@/assets/tonico-pose-5.png.asset.json";
import tonico6 from "@/assets/tonico-pose-6.png.asset.json";
import tonicoCarnaval from "@/assets/tonico-fiesta.png.asset.json";
import type { Exercise, KidsWeek } from "@/content/types";
import { ExerciseRunner } from "@/components/exercise-runner";
import { HomeworkForm } from "@/components/homework-form";
import { Markdown } from "@/components/markdown";
import { RouteError } from "@/components/route-error";
import { StarRow } from "@/components/star-row";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getClassroom } from "@/lib/classroom.functions";
import { speakPortuguese, type ProgressRecord } from "@/lib/course";
import { starsFromScore } from "@/lib/grades";
import { cn } from "@/lib/utils";

const tonicoImages = [tonico1, tonico2, tonico3, tonicoCarnaval];
const tonicoFor = (weekNumber: number) => (tonicoImages[weekNumber - 1] ?? tonico1).url;

const classroomQuery = queryOptions({ queryKey: ["classroom", "ninos"], queryFn: () => getClassroom({ data: "ninos" }) });

export const Route = createFileRoute("/_authenticated/portal-ninos")({
  loader: ({ context }) => context.queryClient.ensureQueryData(classroomQuery),
  errorComponent: RouteError,
  notFoundComponent: () => <p className="p-10 text-center">No encontramos el portal de niños.</p>,
  head: () => ({ meta: [{ title: "Olá, Brasil! · Portal de niños" }, { name: "description", content: "Historias, canciones y juegos con Tonico para aprender portugués." }, { property: "og:title", content: "Olá, Brasil! · Portal de niños" }, { property: "og:description", content: "Historias, canciones y juegos con Tonico para aprender portugués." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }, { name: "robots", content: "noindex" }] }),
  component: KidsPortalPage,
});

function weekActivities(week: KidsWeek): Exercise[] {
  return [
    ...week.games,
    ...week.challenge,
    ...(week.finalGame ?? []),
    ...(week.story.questions ? [week.story.questions] : []),
  ];
}

function KidsPortalPage() {
  const { data } = useSuspenseQuery(classroomQuery);
  const [selectedWeek, setSelectedWeek] = useState(1);

  const weeks = useMemo(() => data.weeks.filter((week): week is KidsWeek => "medal" in week), [data.weeks]);
  const savedFor = (id: string) => data.progress.find((row) => row.activity_key === id);
  const completedScores = (week: KidsWeek) =>
    weekActivities(week)
      .map((activity) => savedFor(activity.id))
      .filter((row): row is ProgressRecord => Boolean(row?.completed))
      .map((row) => row.score);
  const medalEarned = (week: KidsWeek) => {
    const total = weekActivities(week).length;
    return total > 0 && completedScores(week).length === total;
  };
  const averageOf = (week: KidsWeek) => {
    const scores = completedScores(week);
    return scores.length ? scores.reduce((sum, score) => sum + score, 0) / scores.length : 0;
  };

  const week = weeks.find((item) => item.n === selectedWeek) ?? weeks[0];
  const totalActivities = weeks.reduce((sum, item) => sum + weekActivities(item).length, 0);
  const doneActivities = weeks.reduce((sum, item) => sum + completedScores(item).length, 0);
  const medals = weeks.filter(medalEarned).length;
  const overallScore = weeks.length ? weeks.reduce((sum, item) => sum + averageOf(item), 0) / weeks.length : 0;

  if (!data.access || !data.course) {
    return (
      <div className="mx-auto max-w-2xl px-5 py-20 text-center">
        <Sparkles className="mx-auto size-10 text-primary" />
        <h1 className="mt-5 font-display text-4xl font-semibold">Olá, Brasil!</h1>
        <p className="mt-4 leading-7 text-muted-foreground">{data.reason}</p>
        <Button asChild className="mt-6"><Link to="/dashboard"><ArrowLeft />Volver a mi inicio</Link></Button>
      </div>
    );
  }
  if (!week) return null;

  const weekTotal = weekActivities(week).length;
  const weekDone = completedScores(week).length;
  const hasFinalGame = Boolean(week.finalGame?.length);
  const hasFinalShow = Boolean(week.finalShow);

  return (
    <div className="kids-classroom mx-auto max-w-[1500px] px-4 py-6 sm:px-6 lg:px-8">
      <section className="kids-header relative overflow-hidden rounded-[2rem] p-5 sm:p-7">
        <div className="tile-pattern absolute inset-0 opacity-20" />
        <div className="relative grid gap-8 sm:grid-cols-[minmax(0,1fr)_140px] lg:items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/25 px-4 py-2 text-xs font-extrabold uppercase tracking-widest text-sun"><Sparkles className="size-4" />Portal de niños</span>
            <h1 className="mt-4 font-display text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl">{data.course.title}</h1>
            <p className="mt-4 max-w-xl leading-7 text-primary-foreground/75">4 semanas · 8 horas en vivo · Inicio y horario por definir. Aprende con Tonico: historias, canciones, juegos y misiones en familia. Toca cualquier palabra para escucharla.</p>
            <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4">
              <span className="flex items-center gap-2 text-sm"><Trophy className="size-5 text-sun" /><strong className="text-lg">{medals}</strong> de {weeks.length} medallas</span>
              <span className="flex items-center gap-2 text-sm"><Check className="size-5 text-sun" /><strong className="text-lg">{doneActivities}</strong> de {totalActivities} actividades</span>
              <span className="flex items-center gap-2 text-sm"><StarRow score={overallScore} large /></span>
            </div>
            <Progress value={totalActivities ? (doneActivities / totalActivities) * 100 : 0} className="mt-6 max-w-md bg-primary-foreground/20" />
          </div>
          <div className="relative mx-auto flex w-full justify-center">
            <img src={tonicoFor(week.n)} alt="Tonico, el lobo-guará que acompaña el curso" width={288} height={576} fetchPriority="high" className="relative h-56 w-auto max-w-full object-contain" />
          </div>
        </div>
      </section>

      {data.announcements.length > 0 && (
        <section className="mt-5 rounded-2xl border border-sun/60 bg-sun/20 p-5">
          <p className="font-bold">{data.announcements[0]?.title}</p>
          <p className="mt-1 text-sm leading-6 text-muted-foreground">{data.announcements[0]?.body}</p>
        </section>
      )}

      <div className="mt-8">
        <p className="mb-3 text-xs font-extrabold uppercase tracking-widest text-muted-foreground">La trilha de Tonico</p>
        <div className="kids-weeks gap-3 pb-3">
          {weeks.map((item) => {
            const total = weekActivities(item).length;
            const done = completedScores(item).length;
            const earned = medalEarned(item);
            return (
              <button
                key={item.n}
                onClick={() => setSelectedWeek(item.n)}
                className={cn(
                  "flex min-w-56 items-center gap-3 rounded-3xl border-2 bg-card p-3 text-left transition hover:border-primary/40 lg:min-w-0 lg:w-full",
                  selectedWeek === item.n ? "border-primary bg-secondary" : "border-border",
                )}
              >
                <span className={cn("flex size-10 shrink-0 items-center justify-center rounded-2xl bg-muted font-display text-xl font-bold", selectedWeek === item.n && "bg-primary text-primary-foreground")}>{item.n}</span>
                <span className="min-w-0">
                  <span className="block truncate text-sm font-bold">{item.title}</span>
                  <span className="mt-0.5 block text-[11px] text-muted-foreground">{done} de {total} · {earned ? "medalla ganada" : "a jugar"}</span>
                </span>
                {earned && <Trophy className="size-5 shrink-0 text-sun" />}
              </button>
            );
          })}
        </div>
      </div>

      <main className="mt-8 min-w-0">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-extrabold uppercase tracking-widest text-primary">Semana {week.n}</p>
            <h2 className="mt-1 font-display text-4xl font-semibold sm:text-5xl">{week.title}</h2>
            <p className="mt-2 text-sm text-muted-foreground">{week.dates}</p>
          </div>
          <div className="rounded-2xl bg-sun/35 px-5 py-3 text-center">
            <Trophy className="mx-auto size-5 text-sun-foreground" />
            <p className="mt-1 text-xs font-extrabold uppercase tracking-wider text-sun-foreground">Medalla de la semana</p>
            <p className="font-display text-lg font-semibold text-sun-foreground">{week.medal}</p>
            <p className="mt-1 text-[11px] font-semibold text-sun-foreground/80">{medalEarned(week) ? "¡Ganada! Sigue así." : `Completa ${weekTotal - weekDone} más para ganarla`}</p>
          </div>
        </div>

        {week.classNote && <p className="mt-4 rounded-2xl bg-secondary/60 p-4 text-sm leading-6 text-secondary-foreground"><strong className="font-extrabold">En clase:</strong> {week.classNote.replace(/^En clase:\s*/, "")}</p>}

        <Tabs defaultValue="historia" className="mt-7">
          <TabsList className="grid h-auto w-full grid-cols-3 gap-1 rounded-2xl bg-muted p-1 sm:grid-cols-6">
            <TabsTrigger value="historia" className="py-2.5 text-xs sm:text-sm"><Sparkles className="mr-1.5 size-4" />Historia</TabsTrigger>
            <TabsTrigger value="palabras" className="py-2.5 text-xs sm:text-sm"><Volume2 className="mr-1.5 size-4" />Palabras</TabsTrigger>
            <TabsTrigger value="cancion" className="py-2.5 text-xs sm:text-sm"><Music2 className="mr-1.5 size-4" />Canción</TabsTrigger>
            <TabsTrigger value="juegos" className="py-2.5 text-xs sm:text-sm"><ListChecks className="mr-1.5 size-4" />Juegos</TabsTrigger>
            <TabsTrigger value="mision" className="py-2.5 text-xs sm:text-sm"><Gift className="mr-1.5 size-4" />Misión</TabsTrigger>
            <TabsTrigger value="reto" className="py-2.5 text-xs sm:text-sm"><Trophy className="mr-1.5 size-4" />Reto</TabsTrigger>
            {hasFinalGame && <TabsTrigger value="gran-juego" className="col-span-3 py-2.5 text-xs sm:col-span-2 sm:text-sm"><Sparkles className="mr-1.5 size-4" />Gran juego</TabsTrigger>}
            {hasFinalShow && <TabsTrigger value="show-final" className="col-span-3 py-2.5 text-xs sm:col-span-2 sm:text-sm"><Trophy className="mr-1.5 size-4" />Show final</TabsTrigger>}
          </TabsList>

          <TabsContent value="historia" className="mt-6 space-y-5">
            <section className="rounded-3xl border-2 border-primary/15 bg-card p-6 sm:p-8">
              <p className="text-xs font-extrabold uppercase tracking-widest text-primary">La historia de la semana</p>
              {week.story.intro && <p className="mt-4 leading-7 text-muted-foreground">{week.story.intro}</p>}
              <div className="mt-6 space-y-4">
                {week.story.lines.map((line, index) => (
                  <div key={index} className={cn("flex items-end gap-3", index % 2 === 1 && "flex-row-reverse")}>
                    {line.speaker === "Tonico"
                      ? <img src={tonicoFor(week.n)} alt="" width={288} height={576} loading="lazy" className="h-16 w-8 shrink-0 object-contain " />
                      : <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-secondary font-display text-xl font-bold text-secondary-foreground">{line.speaker.charAt(0)}</span>}
                    <div className={cn("max-w-lg rounded-3xl px-5 py-4", index % 2 === 1 ? "rounded-br-lg bg-secondary" : "rounded-bl-lg bg-muted")}>
                      <p className="text-xs font-extrabold uppercase tracking-wider text-primary">{line.speaker}</p>
                      <p className="mt-1 text-lg leading-7">{line.text}</p>
                    </div>
                    <Button variant="ghost" size="icon" className="shrink-0 rounded-full bg-secondary text-primary" onClick={() => speakPortuguese(line.text)} aria-label={`Escuchar a ${line.speaker}`}><Volume2 /></Button>
                  </div>
                ))}
              </div>
            </section>
            {week.story.questions && <ExerciseRunner exercise={week.story.questions} contentKey="ninos" saved={savedFor(week.story.questions.id)} canSubmit={data.canSubmit} kids />}
          </TabsContent>

          <TabsContent value="palabras" className="mt-6 space-y-6">
            <section className="rounded-3xl border-2 border-primary/15 bg-card p-6 sm:p-8">
              <div className="flex items-center justify-between gap-4">
                <div><p className="text-xs font-extrabold uppercase tracking-widest text-primary">Toca para escuchar</p><h3 className="mt-1 font-display text-2xl font-semibold">Palabras nuevas</h3></div>
                <Volume2 className="size-6 text-primary" />
              </div>
              <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {week.words.map((word) => (
                  <button key={`${word.pt}-${word.es}`} type="button" onClick={() => speakPortuguese(word.pt)} className="rounded-3xl border-2 bg-card p-5 text-left transition hover:border-primary/50 hover:bg-secondary/50">
                    <span className="text-4xl">{word.emoji}</span>
                    <p className="mt-3 font-display text-2xl font-semibold text-primary">{word.pt}</p>
                    <p className="text-sm text-muted-foreground">{word.es}</p>
                    {word.pron && <p className="mt-1 text-xs italic text-muted-foreground">/{word.pron}/</p>}
                  </button>
                ))}
              </div>
            </section>
            {week.wordsNote && <section className="rounded-3xl border-2 border-primary/15 bg-card p-6 sm:p-8"><Markdown text={week.wordsNote} /></section>}
            <section className="rounded-3xl border-2 border-primary/15 bg-card p-6 sm:p-8">
              <p className="text-xs font-extrabold uppercase tracking-widest text-primary">Frases para decir hoy</p>
              <h3 className="mt-1 font-display text-2xl font-semibold">A conversar</h3>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {week.phrases.map((phrase) => (
                  <div key={phrase.pt} className="flex items-center gap-3 rounded-2xl bg-secondary/50 p-4">
                    <Button variant="ghost" size="icon" className="shrink-0 rounded-full bg-card text-primary" onClick={() => speakPortuguese(phrase.pt)} aria-label={`Escuchar ${phrase.pt}`}><Volume2 /></Button>
                    <div className="min-w-0">
                      <p className="font-bold text-primary">{phrase.pt}</p>
                      {phrase.es && <p className="text-sm text-muted-foreground">{phrase.es}</p>}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </TabsContent>

          <TabsContent value="cancion" className="mt-6">
            <section className="rounded-3xl border-2 border-sun/50 bg-sun/20 p-6 sm:p-8">
              <div className="flex items-center gap-3"><Music2 className="size-6 text-sun-foreground" /><h3 className="font-display text-2xl font-semibold text-sun-foreground">{week.song.title}</h3></div>
              <div className="mt-5 space-y-2">
                {week.song.lyrics.map((line, index) => (
                  <div key={index} className="flex items-center gap-3 rounded-2xl bg-card/70 px-4 py-3">
                    <Button variant="ghost" size="icon" className="shrink-0 rounded-full bg-secondary text-primary" onClick={() => speakPortuguese(line)} aria-label={`Cantar: ${line}`}><Volume2 /></Button>
                    <p className="font-display text-lg leading-8">{line}</p>
                  </div>
                ))}
              </div>
              {week.song.extra && <p className="mt-5 text-sm leading-6 text-muted-foreground">{week.song.extra}</p>}
              {week.song.note && <p className="mt-3 text-sm leading-6 text-muted-foreground">{week.song.note}</p>}
            </section>
          </TabsContent>

          <TabsContent value="juegos" className="mt-6 space-y-5">
            <p className="rounded-2xl bg-secondary/60 p-4 text-sm leading-6 text-secondary-foreground">Juega con Tonico. Cada juego guarda tu mejor resultado y te da estrellas.</p>
            {week.games.map((game) => <ExerciseRunner key={game.id} exercise={game} contentKey="ninos" saved={savedFor(game.id)} canSubmit={data.canSubmit} kids />)}
          </TabsContent>

          <TabsContent value="mision" className="mt-6 space-y-5">
            <section className="rounded-3xl border-2 border-primary/15 bg-card p-6 sm:p-8">
              <div className="flex items-center gap-3"><Gift className="size-6 text-primary" /><div><p className="text-xs font-extrabold uppercase tracking-widest text-primary">Misión en familia</p><h3 className="mt-1 font-display text-2xl font-semibold">{week.mission.title}</h3></div></div>
              <p className="mt-4 whitespace-pre-line leading-7 text-muted-foreground">{week.mission.description}</p>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">{week.mission.rubric.map((criterion) => <div key={criterion.criterion} className="rounded-xl bg-muted/60 p-4"><p className="text-sm font-bold">{criterion.criterion}</p><p className="mt-1 text-xs text-muted-foreground">{criterion.points} puntos</p></div>)}</div>
            </section>
            <HomeworkForm homework={week.mission} week={week.n} contentKey="ninos" existing={data.submissions.find((row) => row.week === week.n)} canSubmit={data.canSubmit} />
          </TabsContent>

          <TabsContent value="reto" className="mt-6 space-y-5">
            <p className="rounded-2xl bg-secondary/60 p-4 text-sm leading-6 text-secondary-foreground">El reto de la semana: {week.challenge.length} actividades para mostrar lo que ya sabes.</p>
            {week.challenge.map((exercise) => <ExerciseRunner key={exercise.id} exercise={exercise} contentKey="ninos" saved={savedFor(exercise.id)} canSubmit={data.canSubmit} kids />)}
          </TabsContent>

          {hasFinalGame && week.finalGame && (
            <TabsContent value="gran-juego" className="mt-6 space-y-5">
              <p className="rounded-2xl bg-sun/30 p-4 text-sm leading-6 text-sun-foreground">El gran juego final: todo lo que aprendiste con Tonico en una sola aventura.</p>
              {week.finalGame.map((exercise) => <ExerciseRunner key={exercise.id} exercise={exercise} contentKey="ninos" saved={savedFor(exercise.id)} canSubmit={data.canSubmit} kids />)}
            </TabsContent>
          )}

          {hasFinalShow && week.finalShow && (
            <TabsContent value="show-final" className="mt-6 space-y-5">
              <section className="rounded-3xl border-2 border-sun/50 bg-card p-6 sm:p-8">
                <div className="flex items-center gap-3"><Trophy className="size-6 text-primary" /><h3 className="font-display text-2xl font-semibold">Tu show final</h3></div>
                <Markdown text={week.finalShow.description} className="mt-4" />
                <div className="mt-5 grid gap-3 sm:grid-cols-2">{week.finalShow.rubric.map((criterion) => <div key={criterion.criterion} className="rounded-xl bg-muted/60 p-4"><p className="text-sm font-bold">{criterion.criterion}</p><p className="mt-1 text-xs text-muted-foreground">{criterion.points} puntos</p></div>)}</div>
              </section>
            </TabsContent>
          )}
        </Tabs>

        {data.canTeach && week.teacherPlan && (
          <details className="mt-6 rounded-2xl border border-dashed bg-muted/30 p-5">
            <summary className="cursor-pointer font-bold text-primary">Plan para el profesor</summary>
            <Markdown text={week.teacherPlan} className="mt-4" />
          </details>
        )}

        <div className="classroom-footer-buttons mt-8 flex items-center justify-between">
          <Button variant="outline" disabled={week.n === 1} onClick={() => setSelectedWeek(Math.max(1, week.n - 1))}><ArrowLeft />Semana anterior</Button>
          <Button variant="outline" disabled={week.n === weeks.length} onClick={() => setSelectedWeek(Math.min(weeks.length, week.n + 1))}>Semana siguiente<ArrowRight /></Button>
        </div>
      </main>
    </div>
  );
}
