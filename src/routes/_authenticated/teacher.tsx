import { createFileRoute } from "@tanstack/react-router";
import { queryOptions, useMutation, useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import {
  Activity,
  CalendarCheck,
  CheckCircle2,
  ClipboardList,
  ExternalLink,
  Megaphone,
  Paperclip,
  Users,
} from "lucide-react";
import { useState } from "react";
import { RouteError } from "@/components/route-error";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { getSubmissionFile } from "@/lib/classroom.functions";
import {
  gradeFinal,
  gradeSubmission,
  getTeacherData,
  postAnnouncement,
  saveAttendance,
} from "@/lib/teacher.functions";

const teacherQuery = queryOptions({ queryKey: ["teacher"], queryFn: () => getTeacherData() });
type RubricItem = { criterion: string; points: number };
type AttendanceStatus = "present" | "absent" | "excused";

export const Route = createFileRoute("/_authenticated/teacher")({
  loader: ({ context }) => context.queryClient.ensureQueryData(teacherQuery),
  errorComponent: RouteError,
  notFoundComponent: () => <p className="p-10 text-center">No encontramos el panel docente.</p>,
  head: () => ({
    meta: [
      { title: "Panel docente · Gerardo Leyton" },
      { name: "description", content: "Grupos, asistencia y progreso de tus estudiantes." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: TeacherPage,
});

function TeacherPage() {
  const { data } = useSuspenseQuery(teacherQuery);
  const [selectedGroupId, setSelectedGroupId] = useState(data.groups[0]?.id ?? "");
  const queryClient = useQueryClient();
  const group = data.groups.find((item) => item.id === selectedGroupId);
  const course = data.courses.find((item) => item.id === group?.course_id);
  const enrollments = data.enrollments.filter((item) => item.group_id === selectedGroupId);
  const studentIds = new Set(enrollments.map(({ student_id }) => student_id));
  const students = data.profiles.filter((profile) => studentIds.has(profile.id));
  const submissions = data.submissions.filter(
    (submission) => studentIds.has(submission.student_id) && submission.course_id === course?.id,
  );
  const pendingSubmissions = submissions.filter((submission) => submission.grade === null);
  const completedActivities = data.progress.filter(
    (row) => row.course_id === course?.id && row.completed,
  ).length;

  return (
    <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8">
      <header className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-[.18em] text-primary">
            <Users className="size-4" />
            Espacio del profesor
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold sm:text-5xl">Mis grupos</h1>
          <p className="mt-3 text-muted-foreground">
            Seguimiento de aprendizaje, asistencia y entregas.
          </p>
        </div>
        {data.groups.length > 0 && (
          <div className="w-full sm:max-w-sm">
            <Label htmlFor="teacher-group">Grupo</Label>
            <Select value={selectedGroupId} onValueChange={setSelectedGroupId}>
              <SelectTrigger id="teacher-group" className="mt-2">
                <SelectValue placeholder="Elige un grupo" />
              </SelectTrigger>
              <SelectContent>
                {data.groups.map((item) => (
                  <SelectItem key={item.id} value={item.id}>
                    {item.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}
      </header>

      {data.groups.length === 0 ? (
        <section className="mt-8 rounded-3xl border border-dashed bg-card p-10 text-center">
          <Users className="mx-auto size-9 text-primary" />
          <h2 className="mt-4 font-display text-2xl font-semibold">
            Aún no tienes grupos asignados
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Cuando administración te asigne un grupo, aparecerá aquí.
          </p>
        </section>
      ) : group && course ? (
        <>
          <section className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <SummaryCard icon={Users} label="Estudiantes" value={students.length} />
            <SummaryCard
              icon={ClipboardList}
              label="Entregas por calificar"
              value={pendingSubmissions.length}
            />
            <SummaryCard
              icon={Activity}
              label="Actividades completadas"
              value={completedActivities}
            />
            <SummaryCard icon={CalendarCheck} label="Semanas del ciclo" value={4} />
          </section>

          <div className="mt-8 grid gap-7 xl:grid-cols-[1.2fr_.8fr]">
            <section className="space-y-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-primary">
                  {course.title}
                </p>
                <h2 className="mt-2 font-display text-3xl font-semibold">{group.name}</h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  {group.schedule || "Horario por confirmar"}
                </p>
              </div>
              {students.length ? (
                students.map((student) => {
                  const studentSubmissions = submissions.filter(
                    (item) => item.student_id === student.id,
                  );
                  const studentAttendance = data.attendance.filter(
                    (item) => item.student_id === student.id && item.group_id === group.id,
                  );
                  const report = data.gradeReports.find(
                    (item) => item.student_id === student.id && item.group_id === group.id,
                  );
                  const final = data.finals.find(
                    (item) => item.student_id === student.id && item.course_id === course.id,
                  );
                  const progressCount = data.progress.filter(
                    (item) =>
                      item.student_id === student.id &&
                      item.course_id === course.id &&
                      item.completed,
                  ).length;
                  return (
                    <article key={student.id} className="rounded-3xl border bg-card p-5 sm:p-6">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <h3 className="font-display text-2xl font-semibold">
                            {student.full_name || "Estudiante"}
                          </h3>
                          <p className="mt-1 text-sm text-muted-foreground">
                            {progressCount} actividades completadas
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-xs font-semibold text-muted-foreground">Nota actual</p>
                          <p className="text-2xl font-extrabold text-primary">
                            {report?.overall !== null && report?.overall !== undefined
                              ? `${report.overall.toFixed(1)}/10`
                              : "—"}
                          </p>
                          <Badge variant={report?.passed ? "default" : "outline"}>
                            {report?.complete
                              ? report.passed
                                ? "Aprobado"
                                : "En refuerzo"
                              : "En curso"}
                          </Badge>
                        </div>
                      </div>
                      <div className="mt-5 grid gap-5 lg:grid-cols-2">
                        <AttendanceEditor
                          groupId={group.id}
                          studentId={student.id}
                          attendance={studentAttendance}
                          onSaved={() =>
                            void queryClient.invalidateQueries({ queryKey: ["teacher"] })
                          }
                        />
                        <FinalGradeEditor
                          studentId={student.id}
                          courseId={course.id}
                          rubric={course.finalRubric}
                          existing={final}
                          onSaved={() =>
                            void queryClient.invalidateQueries({ queryKey: ["teacher"] })
                          }
                        />
                      </div>
                      {studentSubmissions.length > 0 && (
                        <div className="mt-5 border-t pt-5">
                          <h4 className="font-bold">Misiones familiares</h4>
                          <div className="mt-3 space-y-3">
                            {studentSubmissions.map((submission) => (
                              <SubmissionGradeEditor
                                key={submission.id}
                                submission={submission}
                                onSaved={() =>
                                  void queryClient.invalidateQueries({ queryKey: ["teacher"] })
                                }
                              />
                            ))}
                          </div>
                        </div>
                      )}
                    </article>
                  );
                })
              ) : (
                <div className="rounded-3xl border border-dashed bg-card p-8 text-center text-sm text-muted-foreground">
                  Este grupo todavía no tiene estudiantes matriculados.
                </div>
              )}
            </section>
            <aside className="space-y-6">
              <AnnouncementEditor
                groupId={group.id}
                onSaved={() => void queryClient.invalidateQueries({ queryKey: ["teacher"] })}
              />
              <section className="rounded-3xl border bg-card p-6">
                <h2 className="font-display text-2xl font-semibold">Avisos recientes</h2>
                <div className="mt-4 space-y-3">
                  {data.announcements
                    .filter((item) => item.group_id === group.id)
                    .map((item) => (
                      <article key={item.id} className="rounded-2xl border p-4">
                        <h3 className="font-bold">{item.title}</h3>
                        <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-muted-foreground">
                          {item.body}
                        </p>
                      </article>
                    ))}
                  {!data.announcements.some((item) => item.group_id === group.id) && (
                    <p className="text-sm text-muted-foreground">
                      Todavía no hay avisos para este grupo.
                    </p>
                  )}
                </div>
              </section>
            </aside>
          </div>
        </>
      ) : null}
    </div>
  );
}

function SummaryCard({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Users;
  label: string;
  value: number;
}) {
  return (
    <div className="rounded-2xl border bg-card p-5">
      <Icon className="size-5 text-primary" />
      <p className="mt-5 text-3xl font-extrabold">{value}</p>
      <p className="mt-1 text-sm text-muted-foreground">{label}</p>
    </div>
  );
}

function AttendanceEditor({
  groupId,
  studentId,
  attendance,
  onSaved,
}: {
  groupId: string;
  studentId: string;
  attendance: { week: number; status: string }[];
  onSaved: () => void;
}) {
  const saveFn = useServerFn(saveAttendance);
  const [week, setWeek] = useState(1);
  const [status, setStatus] = useState<AttendanceStatus>(
    (attendance.find((row) => row.week === 1)?.status as AttendanceStatus | undefined) ?? "present",
  );
  const mutation = useMutation({
    mutationFn: () => saveFn({ data: { groupId, studentId, week, status } }),
    onSuccess: onSaved,
  });

  return (
    <form
      className="rounded-2xl bg-muted/50 p-4"
      onSubmit={(event) => {
        event.preventDefault();
        mutation.mutate();
      }}
    >
      <h4 className="flex items-center gap-2 text-sm font-bold">
        <CalendarCheck className="size-4 text-primary" />
        Asistencia
      </h4>
      <div className="mt-3 grid grid-cols-2 gap-3">
        <Select
          value={String(week)}
          onValueChange={(value) => {
            const nextWeek = Number(value);
            setWeek(nextWeek);
            setStatus(
              (attendance.find((row) => row.week === nextWeek)?.status as
                AttendanceStatus | undefined) ?? "present",
            );
          }}
        >
          <SelectTrigger aria-label="Semana de asistencia">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {[1, 2, 3, 4].map((item) => (
              <SelectItem key={item} value={String(item)}>
                Semana {item}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={status} onValueChange={(value) => setStatus(value as AttendanceStatus)}>
          <SelectTrigger aria-label="Estado de asistencia">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="present">Presente</SelectItem>
            <SelectItem value="absent">Ausente</SelectItem>
            <SelectItem value="excused">Justificada</SelectItem>
          </SelectContent>
        </Select>
      </div>
      {mutation.isError && (
        <p role="alert" className="mt-2 text-xs text-destructive">
          {mutation.error.message}
        </p>
      )}
      <Button size="sm" className="mt-3" disabled={mutation.isPending}>
        {mutation.isPending ? "Guardando…" : "Guardar asistencia"}
      </Button>
    </form>
  );
}

function SubmissionGradeEditor({
  submission,
  onSaved,
}: {
  submission: {
    id: string;
    week: number;
    text_answer: string;
    grade: number | null;
    feedback: string | null;
    file_path: string | null;
  };
  onSaved: () => void;
}) {
  const gradeFn = useServerFn(gradeSubmission);
  const getFileFn = useServerFn(getSubmissionFile);
  const [grade, setGrade] = useState(String(submission.grade ?? ""));
  const [feedback, setFeedback] = useState(submission.feedback ?? "");
  const [fileUrl, setFileUrl] = useState<string | null>(null);
  const mutation = useMutation({
    mutationFn: () => gradeFn({ data: { id: submission.id, grade: Number(grade), feedback } }),
    onSuccess: onSaved,
  });
  const fileMutation = useMutation({
    mutationFn: (path: string) => getFileFn({ data: { path } }),
    onMutate: () => setFileUrl(null),
    onSuccess: ({ url }) => setFileUrl(url),
  });
  const filePath = submission.file_path;

  return (
    <form
      className="rounded-2xl border p-4"
      onSubmit={(event) => {
        event.preventDefault();
        mutation.mutate();
      }}
    >
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-bold">Semana {submission.week}</p>
        <Badge variant={submission.grade === null ? "outline" : "secondary"}>
          {submission.grade === null ? "Pendiente" : `${submission.grade}/10`}
        </Badge>
      </div>
      {submission.text_answer && (
        <p className="mt-3 whitespace-pre-wrap text-sm leading-6">{submission.text_answer}</p>
      )}
      {filePath && (
        <div className="mt-3">
          <Button
            type="button"
            size="sm"
            variant="outline"
            disabled={fileMutation.isPending}
            onClick={() => fileMutation.mutate(filePath)}
          >
            <Paperclip />
            {fileMutation.isPending ? "Preparando enlace…" : "Generar enlace seguro"}
          </Button>
          {fileMutation.isError && (
            <p role="alert" className="mt-2 text-xs text-destructive">
              {fileMutation.error.message}
            </p>
          )}
          {fileUrl && (
            <p className="mt-2 text-xs text-muted-foreground">
              <a
                href={fileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-primary underline"
              >
                Abrir archivo adjunto <ExternalLink className="size-3" />
              </a>
              {" · El enlace expira en un minuto."}
            </p>
          )}
        </div>
      )}
      <div className="mt-3 grid gap-3 sm:grid-cols-[8rem_1fr]">
        <div className="space-y-1">
          <Label htmlFor={`grade-${submission.id}`}>Nota /10</Label>
          <Input
            id={`grade-${submission.id}`}
            type="number"
            min="0"
            max="10"
            step="0.1"
            required
            value={grade}
            onChange={(event) => setGrade(event.target.value)}
          />
        </div>
        <div className="space-y-1">
          <Label htmlFor={`feedback-${submission.id}`}>Retroalimentación</Label>
          <Textarea
            id={`feedback-${submission.id}`}
            rows={2}
            maxLength={3000}
            value={feedback}
            onChange={(event) => setFeedback(event.target.value)}
          />
        </div>
      </div>
      {mutation.isError && (
        <p role="alert" className="mt-2 text-xs text-destructive">
          {mutation.error.message}
        </p>
      )}
      <Button size="sm" className="mt-3" disabled={mutation.isPending || !grade}>
        {mutation.isPending ? "Guardando…" : "Guardar nota"}
      </Button>
    </form>
  );
}

function FinalGradeEditor({
  studentId,
  courseId,
  rubric,
  existing,
  onSaved,
}: {
  studentId: string;
  courseId: string;
  rubric: RubricItem[];
  existing: { grade: number; feedback: string | null; rubric_scores: unknown } | undefined;
  onSaved: () => void;
}) {
  const gradeFn = useServerFn(gradeFinal);
  const [feedback, setFeedback] = useState(existing?.feedback ?? "");
  const [scores, setScores] = useState<Record<string, string>>(() => {
    const saved = existing?.rubric_scores;
    const record =
      typeof saved === "object" && saved !== null && !Array.isArray(saved)
        ? (saved as Record<string, unknown>)
        : {};
    return Object.fromEntries(
      rubric.map(({ criterion }) => [
        criterion,
        typeof record[criterion] === "number" ? String(record[criterion]) : "0",
      ]),
    );
  });
  const mutation = useMutation({
    mutationFn: () =>
      gradeFn({
        data: {
          studentId,
          courseId,
          feedback,
          rubricScores: Object.fromEntries(
            rubric.map(({ criterion }) => [criterion, Number(scores[criterion])]),
          ),
        },
      }),
    onSuccess: onSaved,
  });

  return (
    <form
      className="rounded-2xl bg-muted/50 p-4"
      onSubmit={(event) => {
        event.preventDefault();
        mutation.mutate();
      }}
    >
      <h4 className="flex items-center gap-2 text-sm font-bold">
        <CheckCircle2 className="size-4 text-primary" />
        Presentación final
      </h4>
      {existing && (
        <p className="mt-1 text-sm font-semibold text-primary">
          Nota guardada: {existing.grade}/10
        </p>
      )}
      <div className="mt-3 space-y-3">
        {rubric.map(({ criterion, points }) => (
          <div key={criterion} className="grid grid-cols-[1fr_5rem] items-center gap-2">
            <Label htmlFor={`rubric-${studentId}-${criterion}`} className="text-xs">
              {criterion} · máx. {points}
            </Label>
            <Input
              id={`rubric-${studentId}-${criterion}`}
              type="number"
              min="0"
              max={points}
              step="0.5"
              required
              value={scores[criterion]}
              onChange={(event) =>
                setScores((current) => ({ ...current, [criterion]: event.target.value }))
              }
            />
          </div>
        ))}
        <div className="space-y-1">
          <Label htmlFor={`final-feedback-${studentId}`}>Comentario final</Label>
          <Textarea
            id={`final-feedback-${studentId}`}
            rows={2}
            maxLength={3000}
            value={feedback}
            onChange={(event) => setFeedback(event.target.value)}
          />
        </div>
      </div>
      {mutation.isError && (
        <p role="alert" className="mt-2 text-xs text-destructive">
          {mutation.error.message}
        </p>
      )}
      <Button size="sm" className="mt-3" disabled={mutation.isPending}>
        {mutation.isPending ? "Guardando…" : "Guardar presentación"}
      </Button>
    </form>
  );
}

function AnnouncementEditor({ groupId, onSaved }: { groupId: string; onSaved: () => void }) {
  const postFn = useServerFn(postAnnouncement);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const mutation = useMutation({
    mutationFn: () => postFn({ data: { groupId, title, body } }),
    onSuccess: () => {
      setTitle("");
      setBody("");
      onSaved();
    },
  });

  return (
    <form
      className="rounded-3xl border bg-card p-6"
      onSubmit={(event) => {
        event.preventDefault();
        mutation.mutate();
      }}
    >
      <h2 className="flex items-center gap-2 font-display text-2xl font-semibold">
        <Megaphone className="size-5 text-primary" />
        Publicar un aviso
      </h2>
      <div className="mt-4 space-y-3">
        <div className="space-y-1">
          <Label htmlFor="announcement-title">Título</Label>
          <Input
            id="announcement-title"
            required
            minLength={3}
            maxLength={150}
            value={title}
            onChange={(event) => setTitle(event.target.value)}
          />
        </div>
        <div className="space-y-1">
          <Label htmlFor="announcement-body">Mensaje</Label>
          <Textarea
            id="announcement-body"
            required
            maxLength={5000}
            rows={4}
            value={body}
            onChange={(event) => setBody(event.target.value)}
          />
        </div>
      </div>
      {mutation.isError && (
        <p role="alert" className="mt-3 text-sm text-destructive">
          {mutation.error.message}
        </p>
      )}
      <Button className="mt-4" disabled={mutation.isPending || !title.trim() || !body.trim()}>
        <Megaphone />
        {mutation.isPending ? "Publicando…" : "Publicar al grupo"}
      </Button>
    </form>
  );
}
