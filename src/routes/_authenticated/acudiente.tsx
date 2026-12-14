import { createFileRoute } from "@tanstack/react-router";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import {
  BookOpen,
  CalendarDays,
  CheckCircle2,
  ClipboardList,
  Megaphone,
  Sparkles,
} from "lucide-react";
import { HomeworkForm } from "@/components/homework-form";
import { RouteError } from "@/components/route-error";
import { Badge } from "@/components/ui/badge";
import { getGuardianData } from "@/lib/guardian.functions";

const guardianQuery = queryOptions({ queryKey: ["guardian"], queryFn: () => getGuardianData() });

export const Route = createFileRoute("/_authenticated/acudiente")({
  loader: ({ context }) => context.queryClient.ensureQueryData(guardianQuery),
  errorComponent: RouteError,
  notFoundComponent: () => <p className="p-10 text-center">No encontramos el panel familiar.</p>,
  head: () => ({
    meta: [
      { title: "Panel de acudiente · Gerardo Leyton" },
      {
        name: "description",
        content: "Consulta el avance, las entregas y las calificaciones de tus hijos.",
      },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: GuardianPage,
});

function GuardianPage() {
  const { data } = useSuspenseQuery(guardianQuery);
  const pendingCount = data.submissions.filter((submission) => submission.grade === null).length;

  return (
    <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8">
      <header>
        <p className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-[.18em] text-primary">
          <Sparkles className="size-4" />
          Espacio familiar
        </p>
        <h1 className="mt-3 font-display text-4xl font-semibold sm:text-5xl">
          Acompaña su aprendizaje
        </h1>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          Revisa el progreso y las devoluciones del profesor, y entrega las misiones familiares de
          cada semana.
        </p>
      </header>

      <section className="mt-8 grid gap-4 sm:grid-cols-3">
        <SummaryCard icon={Sparkles} label="Hijos vinculados" value={data.children.length} />
        <SummaryCard icon={ClipboardList} label="Entregas por revisar" value={pendingCount} />
        <SummaryCard
          icon={CheckCircle2}
          label="Avisos de sus grupos"
          value={data.announcements.length}
        />
      </section>

      {data.children.length ? (
        <section className="mt-9 space-y-8">
          {data.children.map((child) => {
            const childEnrollments = data.enrollments.filter(
              (item) => item.student_id === child.id,
            );
            const childGroups = data.groups.filter((group) =>
              childEnrollments.some((enrollment) => enrollment.group_id === group.id),
            );
            const courseIds = [...new Set(childGroups.map((group) => group.course_id))];
            const childCourses = data.courses.filter((course) => courseIds.includes(course.id));
            const childProgress = data.progress.filter(
              (row) => row.student_id === child.id && row.completed,
            );
            const childSubmissions = data.submissions.filter((row) => row.student_id === child.id);
            const childReports = data.gradeReports.filter((row) => row.student_id === child.id);
            const completedCount = childProgress.length;

            return (
              <article
                key={child.id}
                className="overflow-hidden rounded-3xl border border-sun bg-kids text-kids-foreground"
              >
                <header className="flex flex-col gap-4 bg-sun/30 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
                  <div>
                    <p className="text-xs font-extrabold uppercase tracking-widest text-primary">
                      Progreso del estudiante
                    </p>
                    <h2 className="mt-2 font-display text-3xl font-semibold">
                      {child.full_name || "Estudiante"}
                    </h2>
                  </div>
                  <div className="rounded-2xl bg-background/80 px-5 py-3 text-center">
                    <p className="text-2xl font-extrabold text-primary">{completedCount}</p>
                    <p className="text-xs font-semibold">actividades completas</p>
                  </div>
                </header>

                <div className="space-y-7 bg-background p-5 sm:p-8">
                  <section>
                    <div className="flex items-center justify-between rounded-2xl border p-5">
                      <div>
                        <p className="font-semibold">Actividades completadas</p>
                        <p className="mt-1 text-sm text-muted-foreground">
                          Cada práctica cuenta en su recorrido.
                        </p>
                      </div>
                      <p className="text-3xl font-extrabold text-primary">{completedCount}</p>
                    </div>
                  </section>

                  {childCourses.length ? (
                    <section className="space-y-5">
                      <div>
                        <h3 className="font-display text-2xl font-semibold">
                          Cursos y calificaciones
                        </h3>
                        <div className="mt-4 grid gap-4 lg:grid-cols-2">
                          {childCourses.map((course) => {
                            const courseGroups = childGroups.filter(
                              (group) => group.course_id === course.id,
                            );
                            const reports = childReports.filter((report) =>
                              courseGroups.some((group) => group.id === report.group_id),
                            );
                            const report = reports[0];
                            const courseProgress = childProgress.filter(
                              (row) => row.course_id === course.id,
                            );
                            return (
                              <div key={course.id} className="rounded-2xl border p-5">
                                <div className="flex items-start justify-between gap-3">
                                  <div>
                                    <h4 className="font-bold">{course.title}</h4>
                                    <p className="mt-1 text-sm text-muted-foreground">
                                      {courseGroups.map((group) => group.name).join(", ")}
                                    </p>
                                  </div>
                                  <BookOpen className="size-5 shrink-0 text-primary" />
                                </div>
                                <div className="mt-4 flex flex-wrap items-center gap-2">
                                  <Badge variant="secondary">
                                    {courseProgress.length} actividades
                                  </Badge>
                                  {report?.overall !== null && report?.overall !== undefined && (
                                    <Badge variant={report.passed ? "default" : "outline"}>
                                      Nota {report.overall.toFixed(1)}/10 ·{" "}
                                      {report.complete
                                        ? report.passed
                                          ? "Aprobado"
                                          : "En refuerzo"
                                        : "En curso"}
                                    </Badge>
                                  )}
                                </div>
                                {report?.attendanceRate !== null &&
                                  report?.attendanceRate !== undefined && (
                                    <p className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
                                      <CalendarDays className="size-4" />
                                      Asistencia: {Math.round(report.attendanceRate)}%
                                    </p>
                                  )}
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      {childCourses.some((course) => course.content_key === "ninos") && (
                        <section className="space-y-4">
                          <div>
                            <h3 className="font-display text-2xl font-semibold">
                              Misiones en familia
                            </h3>
                            <p className="mt-1 text-sm text-muted-foreground">
                              Envía la actividad de cada semana desde una matrícula activa.
                            </p>
                          </div>
                          {childCourses
                            .filter((course) => course.content_key === "ninos")
                            .map((course) => (
                              <div key={course.id} className="space-y-4">
                                <h4 className="font-bold">{course.title}</h4>
                                {data.familyTasks.map((task) => {
                                  const existing = childSubmissions.find(
                                    (submission) =>
                                      submission.course_id === course.id &&
                                      submission.week === task.week,
                                  );
                                  return (
                                    <HomeworkForm
                                      key={`${course.id}-${task.week}`}
                                      homework={task.homework}
                                      week={task.week}
                                      contentKey="ninos"
                                      existing={existing}
                                      canSubmit={existing?.grade === null || existing === undefined}
                                      studentId={child.id}
                                    />
                                  );
                                })}
                              </div>
                            ))}
                        </section>
                      )}
                    </section>
                  ) : (
                    <section className="rounded-2xl border border-dashed p-6 text-center">
                      <BookOpen className="mx-auto size-7 text-primary" />
                      <p className="mt-3 font-semibold">Todavía no tiene cursos matriculados</p>
                      <p className="mt-1 text-sm text-muted-foreground">
                        Cuando administración active su matrícula, el progreso aparecerá aquí.
                      </p>
                    </section>
                  )}

                  <section>
                    <h3 className="flex items-center gap-2 font-display text-2xl font-semibold">
                      <Megaphone className="size-5 text-primary" />
                      Avisos
                    </h3>
                    <div className="mt-3 grid gap-3 sm:grid-cols-2">
                      {data.announcements
                        .filter((announcement) =>
                          childGroups.some((group) => group.id === announcement.group_id),
                        )
                        .map((announcement) => (
                          <article key={announcement.id} className="rounded-2xl border p-4">
                            <h4 className="font-bold">{announcement.title}</h4>
                            <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-muted-foreground">
                              {announcement.body}
                            </p>
                          </article>
                        ))}
                      {!data.announcements.some((announcement) =>
                        childGroups.some((group) => group.id === announcement.group_id),
                      ) && <p className="text-sm text-muted-foreground">No hay avisos nuevos.</p>}
                    </div>
                  </section>
                </div>
              </article>
            );
          })}
        </section>
      ) : (
        <section className="mt-9 rounded-3xl border border-dashed bg-card p-10 text-center">
          <Sparkles className="mx-auto size-9 text-primary" />
          <h2 className="mt-4 font-display text-2xl font-semibold">
            No hay estudiantes vinculados todavía
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Cuando administración vincule a tu hijo o hija, encontrarás aquí sus cursos y
            actividades.
          </p>
        </section>
      )}
    </div>
  );
}

function SummaryCard({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Sparkles;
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
