import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Check, CheckCircle2, ChevronDown, Mic, Play, RotateCcw, Square, Star, Volume2 } from "lucide-react";
import { useMemo, useRef, useState } from "react";
import type { Exercise } from "@/content/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { speakPortuguese, type ProgressRecord } from "@/lib/course";
import { submitExercise } from "@/lib/classroom.functions";
import { starsFromScore } from "@/lib/grades";
import { StarRow } from "@/components/star-row";
import { cn } from "@/lib/utils";

import poseThink from "@/assets/tonico-pose-4.png.asset.json";
import poseHappy from "@/assets/tonico-pose-5.png.asset.json";
import poseThumb from "@/assets/tonico-pose-6.png.asset.json";

type Answers = Record<string, unknown>;
const labels: Record<Exercise["type"], string> = { mc: "Elige", fill: "Completa", order: "Ordena", match: "Empareja", classify: "Clasifica", tf: "Verdadero o falso", clock: "¿Qué hora es?", dialogue_choice: "Conversación", memory: "Memoria", listen: "Escucha", record: "Tu voz", activity: "Actividad" };

export function ExerciseRunner({ exercise, contentKey, saved, canSubmit, kids = false }: { exercise: Exercise; contentKey: "adultos" | "ninos"; saved?: ProgressRecord | undefined; canSubmit: boolean; kids?: boolean }) {
  const queryClient = useQueryClient();
  const runSubmit = useServerFn(submitExercise);
  const [answers, setAnswers] = useState<Answers>(saved?.data ?? {});
  const [result, setResult] = useState<{ score: number; attempts: number } | null>(saved ? { score: saved.score, attempts: saved.attempts } : null);
  const mutation = useMutation({
    mutationFn: () => runSubmit({ data: { contentKey, activityKey: exercise.id, answers } }),
    onSuccess: (response) => {
      setResult({ score: response.score, attempts: response.attempts });
      void queryClient.invalidateQueries({ queryKey: ["classroom"] });
      void queryClient.invalidateQueries({ queryKey: ["portal"] });
    },
  });
  const setAnswer = (index: number, value: unknown) => setAnswers((current) => ({ ...current, [String(index)]: value }));
  const completed = saved?.completed || Boolean(result);

  return (
    <article className={cn("overflow-hidden rounded-2xl border bg-card", kids && "rounded-3xl border-2") }>
      <div className="flex flex-wrap items-center justify-between gap-3 border-b bg-muted/35 px-5 py-4">
        <div className="flex items-center gap-3"><span className="rounded-full bg-secondary px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-secondary-foreground">{labels[exercise.type]}</span><h3 className="font-bold">{exercise.title}</h3></div>
        {completed && (kids ? <StarRow score={saved?.score ?? result?.score ?? 0} /> : <span className="flex items-center gap-1.5 text-xs font-bold text-primary"><CheckCircle2 className="size-4" />Mejor: {saved?.score ?? result?.score ?? 0}/10</span>)}
      </div>
      <div className="p-5 sm:p-6">
        {exercise.instructions && <p className="mb-5 text-sm leading-6 text-muted-foreground">{exercise.instructions}</p>}
        {exercise.type === "mc" && <div className="space-y-6">{exercise.items.map((item, index) => <Question key={index} n={index + 1} prompt={item.prompt} audio={item.audio}><ChoiceGrid options={item.options} value={answers[String(index)] as number | undefined} onChange={(value) => setAnswer(index, value)} kids={kids} /></Question>)}</div>}
        {exercise.type === "listen" && <div className="space-y-6">{exercise.items.map((item, index) => <Question key={index} n={index + 1} prompt="Escucha y elige lo que oyes" audio={item.audio}><ChoiceGrid options={item.options.map((option) => `${option.emoji ? `${option.emoji} ` : ""}${option.text}`)} value={answers[String(index)] as number | undefined} onChange={(value) => setAnswer(index, value)} kids={kids} /></Question>)}</div>}
        {exercise.type === "fill" && <div className="space-y-5">{exercise.bank && <div className="flex flex-wrap gap-2 rounded-xl bg-secondary/60 p-3">{exercise.bank.map((word) => <span key={word} className="rounded-lg bg-card px-3 py-1.5 text-sm font-bold text-primary">{word}</span>)}</div>}{exercise.items.map((item, index) => <Question key={index} n={index + 1} prompt={item.prompt} audio={item.audio}><Input value={(answers[String(index)] as string) ?? ""} onChange={(event) => setAnswer(index, event.target.value)} placeholder="Escribe tu respuesta" className="h-11 max-w-md" /></Question>)}</div>}
        {exercise.type === "tf" && <div className="space-y-6">{exercise.context && <p className="rounded-xl bg-muted p-4 text-sm leading-6">{exercise.context}</p>}{exercise.items.map((item, index) => <Question key={index} n={index + 1} prompt={item.statement}><ChoiceGrid options={["Verdadero", "Falso"]} value={typeof answers[String(index)] === "boolean" ? (answers[String(index)] ? 0 : 1) : undefined} onChange={(value) => setAnswer(index, value === 0)} kids={kids} /></Question>)}</div>}
        {exercise.type === "clock" && <div className="space-y-5">{exercise.items.map((item, index) => <Question key={index} n={index + 1} prompt={item.prompt}><Input value={(answers[String(index)] as string) ?? ""} onChange={(event) => setAnswer(index, event.target.value)} placeholder="Ej.: 3:30" className="h-11 max-w-40" /></Question>)}</div>}
        {exercise.type === "order" && <div className="space-y-6">{exercise.items.map((item, index) => <OrderQuestion key={index} n={index + 1} words={item.words} value={(answers[String(index)] as string[]) ?? []} onChange={(value) => setAnswer(index, value)} />)}</div>}
        {exercise.type === "match" && <div className="grid gap-4 md:grid-cols-2">{exercise.pairs.map((pair, index) => <div key={index} className="rounded-xl border p-4"><p className="mb-3 font-bold">{pair.left}</p><Select value={(answers[String(index)] as string) ?? ""} onValueChange={(value) => setAnswer(index, value)}><SelectTrigger><SelectValue placeholder="Elige su pareja" /></SelectTrigger><SelectContent>{exercise.pairs.map((option) => <SelectItem key={option.right} value={option.right}>{option.right}</SelectItem>)}</SelectContent></Select></div>)}</div>}
        {exercise.type === "classify" && <div className="grid gap-4 md:grid-cols-2">{exercise.items.map((item, index) => <div key={index} className="rounded-xl border p-4"><p className="mb-3 font-bold">{item.text}</p><Select value={(answers[String(index)] as string) ?? ""} onValueChange={(value) => setAnswer(index, value)}><SelectTrigger><SelectValue placeholder="Elige la categoría" /></SelectTrigger><SelectContent>{exercise.categories.map((category) => <SelectItem key={category} value={category}>{category}</SelectItem>)}</SelectContent></Select></div>)}</div>}
        {exercise.type === "dialogue_choice" && <div className="space-y-5">{exercise.turns.map((turn, index) => <div key={index} className="rounded-2xl bg-muted/50 p-5"><p className="text-xs font-bold uppercase tracking-wider text-primary">{turn.speaker}</p><p className="mt-2 font-display text-xl">{turn.line}</p><ChoiceGrid options={turn.options} value={answers[String(index)] as number | undefined} onChange={(value) => setAnswer(index, value)} /></div>)}</div>}
        {exercise.type === "memory" && <MemoryGame pairs={exercise.pairs} onComplete={() => setAnswers({ completed: true })} />}
        {exercise.type === "record" && <VoicePractice prompt={exercise.prompt} onComplete={() => setAnswers({ completed: true })} />}
        {exercise.type === "activity" && <div className="rounded-2xl bg-sun/30 p-5"><p className="leading-7">{exercise.text}</p><Button type="button" variant="outline" className="mt-4" onClick={() => setAnswers({ completed: true })}><Check />Marcar como realizada</Button></div>}

        {canSubmit ? <div className="mt-6 flex flex-wrap items-center gap-3 border-t pt-5"><Button onClick={() => mutation.mutate()} disabled={mutation.isPending || Object.keys(answers).length === 0} className={cn(kids && "h-12 rounded-full px-6")}>{mutation.isPending ? "Guardando…" : completed ? "Enviar un nuevo intento" : "Comprobar y guardar"}</Button>{completed && <Button variant="ghost" onClick={() => { setAnswers({}); setResult(null); }}><RotateCcw />Repetir</Button>}<span className="text-xs text-muted-foreground">Se guarda tu mejor resultado.</span></div> : <p className="mt-6 border-t pt-4 text-xs text-muted-foreground">Modo de consulta: necesitas una matrícula de estudiante para enviar respuestas.</p>}
        {mutation.isError && <p role="alert" className="mt-3 text-sm text-destructive">{mutation.error.message}</p>}
        {result && result.score >= 0 && !mutation.isPending && (kids ? <div className="mt-5 rounded-2xl bg-sun/25 p-4 text-center"><img src={result.score >= 8 ? poseHappy.url : result.score >= 6 ? poseThumb.url : poseThink.url} alt={result.score >= 6 ? "Tonico celebra tu esfuerzo" : "Tonico te anima a practicar"} width={288} height={576} loading="lazy" className="mx-auto h-28 w-20 object-contain" /><p className="font-bold">{result.score >= 6 ? "¡Lo lograste!" : "¡Sigue practicando con Tonico!"}</p><div className="mt-2 flex justify-center"><StarRow score={result.score} /></div></div> : <div className={cn("mt-5 rounded-2xl p-4", result.score >= 6 ? "bg-secondary" : "bg-sun/25")}><div className="flex items-center justify-between gap-3"><p className="font-bold">Resultado de este intento: {result.score}/10</p><span className="text-xs font-semibold">Intento {result.attempts}</span></div><Progress value={result.score * 10} className="mt-3 bg-card" /></div>)}
      </div>
    </article>
  );
}

function Question({ n, prompt, audio, children }: { n: number; prompt: string; audio?: string | undefined; children: React.ReactNode }) {
  return <div><div className="mb-3 flex items-start gap-3"><span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">{n}</span><p className="flex-1 whitespace-pre-line pt-0.5 leading-6">{prompt}</p>{audio && <Button type="button" variant="outline" size="icon" onClick={() => speakPortuguese(audio)} aria-label="Escuchar en portugués"><Volume2 /></Button>}</div><div className="pl-9">{children}</div></div>;
}

function ChoiceGrid({ options, value, onChange, kids = false }: { options: string[]; value: number | undefined; onChange: (value: number) => void; kids?: boolean }) {
  return <div className={cn("grid gap-2 sm:grid-cols-2", kids && "gap-3")}>{options.map((option, index) => <button key={index} type="button" onClick={() => onChange(index)} className={cn("flex min-h-11 items-center gap-3 rounded-xl border bg-background px-4 py-3 text-left text-sm font-medium transition hover:border-primary/50 hover:bg-secondary/40", value === index && "border-primary bg-secondary text-secondary-foreground ring-2 ring-primary/15", kids && "min-h-14 rounded-2xl text-base")}><span className={cn("flex size-5 shrink-0 items-center justify-center rounded-full border", value === index && "border-primary bg-primary text-primary-foreground")}>{value === index && <Check className="size-3" />}</span>{option}</button>)}</div>;
}

function OrderQuestion({ n, words, value, onChange }: { n: number; words: string[]; value: string[]; onChange: (value: string[]) => void }) {
  const available = words.filter((word) => value.filter((selected) => selected === word).length < words.filter((candidate) => candidate === word).length);
  return <div><p className="mb-3 text-sm font-bold">Frase {n}</p><div className="mb-3 flex min-h-14 flex-wrap items-center gap-2 rounded-xl border border-dashed bg-muted/25 p-3">{value.length ? value.map((word, index) => <button key={`${word}-${index}`} type="button" onClick={() => onChange(value.filter((_, itemIndex) => itemIndex !== index))} className="rounded-lg bg-primary px-3 py-2 text-sm font-bold text-primary-foreground">{word}</button>) : <span className="text-sm text-muted-foreground">Toca las palabras en el orden correcto…</span>}</div><div className="flex flex-wrap gap-2">{available.map((word, index) => <Button key={`${word}-${index}`} type="button" variant="outline" onClick={() => onChange([...value, word])}>{word}<ChevronDown /></Button>)}</div></div>;
}

function MemoryGame({ pairs, onComplete }: { pairs: { emoji: string; word: string }[]; onComplete: () => void }) {
  const cards = useMemo(() => pairs.flatMap((pair, index) => [{ id: `${index}-e`, pair: index, content: pair.emoji }, { id: `${index}-w`, pair: index, content: pair.word }]).sort((a, b) => a.id.localeCompare(b.id)), [pairs]);
  const [open, setOpen] = useState<string[]>([]);
  const [matched, setMatched] = useState<number[]>([]);
  const choose = (id: string, pair: number) => {
    if (open.includes(id) || matched.includes(pair) || open.length === 2) return;
    const next = [...open, id]; setOpen(next);
    if (next.length === 2) {
      const first = cards.find((card) => card.id === next[0]);
      if (first?.pair === pair) { const nextMatched = [...matched, pair]; setMatched(nextMatched); setOpen([]); if (nextMatched.length === pairs.length) onComplete(); }
      else setTimeout(() => setOpen([]), 700);
    }
  };
  return <div><p className="mb-4 text-sm text-muted-foreground">Encuentra cada imagen y su palabra en portugués.</p><div className="grid grid-cols-3 gap-3 sm:grid-cols-4">{cards.map((card) => { const visible = open.includes(card.id) || matched.includes(card.pair); return <button type="button" key={card.id} onClick={() => choose(card.id, card.pair)} className={cn("flex aspect-square items-center justify-center rounded-2xl border-2 bg-secondary p-2 text-center font-bold transition", visible && "rotate-y-0 border-leaf bg-sun/30", !visible && "text-transparent")}><span className={cn(!visible && "hidden", "text-xl sm:text-2xl")}>{card.content}</span>{!visible && <Play className="size-6 text-primary" />}</button>; })}</div><p className="mt-4 text-sm font-bold text-primary">{matched.length} de {pairs.length} parejas</p></div>;
}

function VoicePractice({ prompt, onComplete }: { prompt: string; onComplete: () => void }) {
  const [recording, setRecording] = useState(false);
  const [url, setUrl] = useState("");
  const recorder = useRef<MediaRecorder | null>(null);
  const start = async () => {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const media = new MediaRecorder(stream); const chunks: Blob[] = [];
    media.ondataavailable = (event) => chunks.push(event.data);
    media.onstop = () => { const blob = new Blob(chunks, { type: media.mimeType }); setUrl(URL.createObjectURL(blob)); stream.getTracks().forEach((track) => track.stop()); onComplete(); };
    media.start(); recorder.current = media; setRecording(true);
  };
  return <div className="rounded-2xl bg-secondary/50 p-5"><p className="font-display text-xl">{prompt}</p><p className="mt-2 text-sm text-muted-foreground">Graba tu voz y compárala. Esta práctica no se califica.</p><div className="mt-5 flex flex-wrap items-center gap-3"><Button type="button" variant={recording ? "destructive" : "default"} onClick={() => { if (recording) { recorder.current?.stop(); setRecording(false); } else void start(); }}>{recording ? <Square /> : <Mic />}{recording ? "Detener" : "Grabar mi voz"}</Button>{url && <audio controls src={url} className="h-10 max-w-full" />}</div></div>;
}
