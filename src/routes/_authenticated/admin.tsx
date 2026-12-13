import { createFileRoute, redirect } from "@tanstack/react-router";
import { queryOptions, useMutation, useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { BookOpen, CheckCircle2, CircleUserRound, Link2, Plus, Settings, ShieldCheck, UserPlus, Users } from "lucide-react";
import { useState, type FormEvent } from "react";
import { RouteError } from "@/components/route-error";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { supabase } from "@/integrations/supabase/client";
import { assignRole, assignTeacher, enrollStudent, getAdminData, linkGuardian, saveGroup, updateProfile } from "@/lib/admin.functions";
import { getCourseOffer } from "@/lib/offer.functions";
import { OfferEditor } from "@/components/course-offer";
import { dayLabels, timeLabels } from "@/lib/offer";

const adminQuery = queryOptions({ queryKey: ["admin"], queryFn: () => getAdminData() });
const offerQuery = queryOptions({ queryKey: ["course-offer"], queryFn: () => getCourseOffer() });
const roleNames = { admin: "Administrador", teacher: "Profesor", student: "Estudiante", guardian: "Acudiente" };

export const Route = createFileRoute("/_authenticated/admin")({
  beforeLoad: async () => {
    const { data: session } = await supabase.auth.getSession();
    if (!session.session) throw redirect({ to: "/auth" });
    const { data: role } = await supabase.from("user_roles").select("role").eq("user_id", session.session.user.id).eq("role", "admin").maybeSingle();
    if (!role) throw redirect({ to: "/dashboard" });
  },
  loader: ({ context }) => Promise.all([context.queryClient.ensureQueryData(adminQuery), context.queryClient.ensureQueryData(offerQuery)]),
  errorComponent: RouteError,
  notFoundComponent: () => <p className="p-10 text-center">Sección no encontrada.</p>,
  head: () => ({ meta: [{ title: "Administración · Gerardo Leyton" }, { name: "description", content: "Gestión de grupos, estudiantes y consultas de la escuela." }, { property: "og:title", content: "Administración · Gerardo Leyton" }, { property: "og:description", content: "Gestión de grupos, estudiantes y consultas de la escuela." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }, { name: "robots", content: "noindex" }] }),
  component: AdminPage,
});

function AdminPage() {
  const { data } = useSuspenseQuery(adminQuery);
  const { data: offer } = useSuspenseQuery(offerQuery);
  const queryClient = useQueryClient();
  const saveGroupFn = useServerFn(saveGroup);
  const enrollFn = useServerFn(enrollStudent);
  const teacherFn = useServerFn(assignTeacher);
  const roleFn = useServerFn(assignRole);
  const guardianFn = useServerFn(linkGuardian);
  const [courseId, setCourseId] = useState(data.courses[0]?.id ?? "");
  const [groupName, setGroupName] = useState("");
  const [schedule, setSchedule] = useState("");
  const [meetingUrl, setMeetingUrl] = useState("");
  const [groupId, setGroupId] = useState(data.groups[0]?.id ?? "");
  const [studentId, setStudentId] = useState("");
  const [teacherId, setTeacherId] = useState("");
  const [teacherGroupId, setTeacherGroupId] = useState(data.groups[0]?.id ?? "");
  const [roleUserId, setRoleUserId] = useState("");
  const [role, setRole] = useState<"admin" | "teacher" | "student" | "guardian">("student");
  const [guardianId, setGuardianId] = useState("");
  const [childId, setChildId] = useState("");
  const invalidate = () => { void queryClient.invalidateQueries({ queryKey: ["admin"] }); void queryClient.invalidateQueries({ queryKey: ["portal"] }); };
  const groupMutation = useMutation({ mutationFn: () => saveGroupFn({ data: { courseId, name: groupName, schedule, meetingUrl } }), onSuccess: () => { setGroupName(""); setSchedule(""); setMeetingUrl(""); invalidate(); } });
  const enrollMutation = useMutation({ mutationFn: () => enrollFn({ data: { groupId, studentId } }), onSuccess: invalidate });
  const teacherMutation = useMutation({ mutationFn: () => teacherFn({ data: { groupId: teacherGroupId, teacherId } }), onSuccess: invalidate });
  const roleMutation = useMutation({ mutationFn: () => roleFn({ data: { userId: roleUserId, role } }), onSuccess: invalidate });
  const guardianMutation = useMutation({ mutationFn: () => guardianFn({ data: { guardianId, studentId: childId } }), onSuccess: invalidate });
  const students = data.profiles.filter((profile) => data.roles.some((item) => item.user_id === profile.id && item.role === "student"));
  const teachers = data.profiles.filter((profile) => data.roles.some((item) => item.user_id === profile.id && item.role === "teacher"));
  const guardians = data.profiles.filter((profile) => data.roles.some((item) => item.user_id === profile.id && item.role === "guardian"));
  const children = students.filter((profile) => profile.audience === "kids");
  const pending = data.submissions.filter((submission) => submission.grade === null).length;
  const attendanceRate = data.attendance.length ? Math.round((data.attendance.filter((row) => row.status !== "absent").length / data.attendance.length) * 100) : 0;

  return (
    <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between"><div><p className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-[.18em] text-primary"><ShieldCheck className="size-4" />Administración de la escuela</p><h1 className="mt-3 font-display text-4xl font-semibold sm:text-5xl">Todo bajo control</h1><p className="mt-3 text-muted-foreground">Prepara grupos, matrículas y equipos para el inicio de clases.</p></div><Badge variant="outline" className="w-fit rounded-full px-4 py-2"><span className="mr-2 size-2 rounded-full bg-leaf" /> Portugués activo</Badge></div>
      <section className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{[
        { label: "Estudiantes", value: students.length, icon: Users },
        { label: "Grupos activos", value: data.groups.length, icon: BookOpen },
        { label: "Entregas por calificar", value: pending, icon: CheckCircle2 },
        { label: "Asistencia registrada", value: `${attendanceRate}%`, icon: Settings },
      ].map(({ label, value, icon: Icon }) => <div key={label} className="rounded-2xl border bg-card p-5"><Icon className="size-5 text-primary" /><p className="mt-5 text-3xl font-extrabold">{value}</p><p className="mt-1 text-sm text-muted-foreground">{label}</p></div>)}</section>

      <Tabs defaultValue="groups" className="mt-9">
        <TabsList className="grid h-auto w-full grid-cols-2 rounded-2xl p-1 sm:grid-cols-3"><TabsTrigger value="groups" className="py-2.5">Grupos</TabsTrigger><TabsTrigger value="enrollments" className="py-2.5">Matrículas y equipo</TabsTrigger><TabsTrigger value="people" className="py-2.5">Personas y roles</TabsTrigger><TabsTrigger value="courses" className="py-2.5">Cursos</TabsTrigger><TabsTrigger value="contacts" className="py-2.5">Consultas</TabsTrigger><TabsTrigger value="offer" className="py-2.5">Oferta y encuesta</TabsTrigger></TabsList>
        <TabsContent value="offer" className="mt-6 space-y-6"><OfferEditor offer={offer} /><section className="rounded-3xl border bg-card p-6"><h2 className="text-2xl font-bold">Respuestas de disponibilidad</h2><p className="mt-2 text-sm text-muted-foreground">Últimas {data.interests.length} respuestas (máximo 1.000), de la más reciente a la más antigua. Franjas en hora local del país; no son reservas ni pagos.</p><div className="mt-5 grid gap-4 sm:grid-cols-2">{data.interests.map((response) => <article key={response.id} className="rounded-2xl border p-5"><h3 className="font-bold">{response.country === "CO" ? "Colombia" : "Costa Rica"} · {response.audience === "kids" ? "Niños" : "Adultos"}</h3><p className="mt-2 text-sm">{response.days.map((day) => dayLabels[day as keyof typeof dayLabels] ?? day).join(", ")}</p><p className="mt-2 text-sm">{response.time_windows.map((time) => timeLabels[time as keyof typeof timeLabels] ?? time).join(", ")} · hora local</p><p className="mt-3 text-xs text-muted-foreground">{new Date(response.created_at).toLocaleDateString("es")}</p></article>)}</div>{!data.interests.length && <p className="mt-5 text-sm text-muted-foreground">Todavía no hay respuestas.</p>}</section></TabsContent>
        <TabsContent value="groups" className="mt-6 grid gap-6 lg:grid-cols-[1fr_1.15fr]">
          <section className="rounded-3xl border bg-card p-6"><div className="flex items-center gap-3"><span className="rounded-xl bg-secondary p-3 text-primary"><Plus className="size-5" /></span><div><h2 className="font-display text-2xl font-semibold">Crear un grupo</h2><p className="text-sm text-muted-foreground">Una clase para una cohorte concreta.</p></div></div><form className="mt-6 space-y-4" onSubmit={(event: FormEvent) => { event.preventDefault(); groupMutation.mutate(); }}><div className="space-y-2"><Label>Curso</Label><Select value={courseId} onValueChange={setCourseId}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent>{data.courses.map((course) => <SelectItem key={course.id} value={course.id}>{course.title} · {course.audience === "kids" ? "Niños" : "Adultos"}</SelectItem>)}</SelectContent></Select></div><div className="space-y-2"><Label htmlFor="group-name">Nombre del grupo</Label><Input id="group-name" required minLength={3} value={groupName} onChange={(event) => setGroupName(event.target.value)} placeholder="Ej.: Adultos A · Enero 2027" /></div><div className="space-y-2"><Label htmlFor="schedule">Horario</Label><Input id="schedule" value={schedule} onChange={(event) => setSchedule(event.target.value)} placeholder="Ej.: Lunes y miércoles, 6:00 p. m." /></div><div className="space-y-2"><Label htmlFor="meeting-url">Enlace de Meet o Zoom</Label><Input id="meeting-url" type="url" value={meetingUrl} onChange={(event) => setMeetingUrl(event.target.value)} placeholder="https://…" /></div>{groupMutation.isError && <p role="alert" className="text-sm text-destructive">{groupMutation.error.message}</p>}<Button disabled={groupMutation.isPending || !courseId}>{groupMutation.isPending ? "Guardando…" : "Crear grupo"}</Button></form></section>
          <section className="rounded-3xl border bg-card p-6"><h2 className="font-display text-2xl font-semibold">Grupos creados</h2>{data.groups.length ? <div className="mt-5 space-y-3">{data.groups.map((group) => { const course = data.courses.find((item) => item.id === group.course_id); const count = data.enrollments.filter((item) => item.group_id === group.id).length; const teacher = data.teachers.find((item) => item.group_id === group.id); return <div key={group.id} className="rounded-2xl border p-5"><div className="flex items-start justify-between gap-3"><div><h3 className="font-bold">{group.name}</h3><p className="mt-1 text-sm text-primary">{course?.title}</p></div><Badge>{count} estudiantes</Badge></div><p className="mt-3 text-sm text-muted-foreground">{group.schedule || "Horario por confirmar"}</p><p className="mt-2 text-xs text-muted-foreground">Profesor: {data.profiles.find((profile) => profile.id === teacher?.teacher_id)?.full_name || "Sin asignar"}</p></div>; })}</div> : <div className="mt-5 rounded-2xl border border-dashed p-10 text-center text-sm text-muted-foreground">Aún no hay grupos. Crea el primero con el formulario.</div>}</section>
        </TabsContent>
        <TabsContent value="enrollments" className="mt-6 grid gap-6 lg:grid-cols-2">
          <ActionCard title="Matricular estudiante" description="Añade un estudiante a un grupo de su categoría." icon={UserPlus} error={enrollMutation.error?.message} success={enrollMutation.isSuccess}><div className="space-y-4"><PersonSelect label="Grupo" value={groupId} onChange={setGroupId} options={data.groups.map((group) => ({ id: group.id, name: `${group.name} · ${data.courses.find((course) => course.id === group.course_id)?.title}` }))} /><PersonSelect label="Estudiante" value={studentId} onChange={setStudentId} options={students.map((profile) => ({ id: profile.id, name: `${profile.full_name || profile.email} · ${profile.audience === "kids" ? "Niño" : "Adulto"}` }))} /><Button disabled={enrollMutation.isPending || !groupId || !studentId} onClick={() => enrollMutation.mutate()}>Matricular</Button></div></ActionCard>
          <ActionCard title="Asignar profesor" description="El profesor solo verá los grupos que le asignes." icon={Users} error={teacherMutation.error?.message} success={teacherMutation.isSuccess}><div className="space-y-4"><PersonSelect label="Grupo" value={teacherGroupId} onChange={setTeacherGroupId} options={data.groups.map((group) => ({ id: group.id, name: group.name }))} /><PersonSelect label="Profesor" value={teacherId} onChange={setTeacherId} options={teachers.map((profile) => ({ id: profile.id, name: profile.full_name || profile.email }))} /><Button disabled={teacherMutation.isPending || !teacherGroupId || !teacherId} onClick={() => teacherMutation.mutate()}>Asignar profesor</Button></div></ActionCard>
          <ActionCard title="Vincular acudiente" description="Permite al acudiente ver el avance y entregar misiones familiares." icon={Link2} error={guardianMutation.error?.message} success={guardianMutation.isSuccess}><div className="space-y-4"><PersonSelect label="Acudiente" value={guardianId} onChange={setGuardianId} options={guardians.map((profile) => ({ id: profile.id, name: profile.full_name || profile.email }))} /><PersonSelect label="Niño o niña" value={childId} onChange={setChildId} options={children.map((profile) => ({ id: profile.id, name: profile.full_name || profile.email }))} /><Button disabled={guardianMutation.isPending || !guardianId || !childId} onClick={() => guardianMutation.mutate()}>Crear vínculo</Button></div></ActionCard>
          <ActionCard title="Asignar un rol" description="Una misma persona puede tener más de un rol." icon={ShieldCheck} error={roleMutation.error?.message} success={roleMutation.isSuccess}><div className="space-y-4"><PersonSelect label="Persona" value={roleUserId} onChange={setRoleUserId} options={data.profiles.map((profile) => ({ id: profile.id, name: profile.full_name || profile.email }))} /><div className="space-y-2"><Label>Rol</Label><Select value={role} onValueChange={(value) => setRole(value as typeof role)}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent>{Object.entries(roleNames).map(([value, label]) => <SelectItem key={value} value={value}>{label}</SelectItem>)}</SelectContent></Select></div><Button disabled={roleMutation.isPending || !roleUserId} onClick={() => roleMutation.mutate()}>Asignar rol</Button></div></ActionCard>
        </TabsContent>
        <TabsContent value="people" className="mt-6"><section className="overflow-hidden rounded-3xl border bg-card"><div className="border-b p-6"><h2 className="font-display text-2xl font-semibold">Personas</h2><p className="mt-1 text-sm text-muted-foreground">Las cuentas nuevas se crean o invitan desde Lovable Cloud → Users. Después aparecen aquí.</p></div>{data.profiles.length ? <div className="divide-y">{data.profiles.map((profile) => <ProfileEditor key={profile.id} profile={profile} roles={data.roles.filter((role) => role.user_id === profile.id).map((role) => role.role)} onSaved={invalidate} />)}</div> : <div className="p-10 text-center"><CircleUserRound className="mx-auto size-9 text-primary" /><p className="mt-3 font-bold">Todavía no hay cuentas</p><p className="mt-1 text-sm text-muted-foreground">Invita al primer administrador desde la sección Users de Lovable Cloud.</p></div>}</section></TabsContent>
        <TabsContent value="courses" className="mt-6 grid gap-5 lg:grid-cols-2">{data.courses.map((course) => <section key={course.id} className="rounded-3xl border bg-card p-7"><Badge>{course.audience === "kids" ? "Niños" : "Adultos"}</Badge><h2 className="mt-4 font-display text-3xl font-semibold">{course.title}</h2><p className="mt-2 text-sm text-muted-foreground">{course.start_date} — {course.end_date} · {course.weeks} semanas</p><div className="mt-6 space-y-3">{Object.entries(course.weights as Record<string, number>).map(([key, weight]) => <div key={key} className="flex items-center justify-between rounded-xl bg-muted/50 px-4 py-3 text-sm"><span>{{ homework: "Tareas", quizzes: "Evaluaciones", attendance: "Asistencia", final_exam: "Examen escrito", oral: "Presentación oral" }[key] ?? key}</span><strong>{weight}%</strong></div>)}</div><p className="mt-5 text-sm font-semibold text-primary">Aprueba con {Number(course.pass_grade)}/10 y {Number(course.min_attendance)}% de asistencia.</p></section>)}</TabsContent>
        <TabsContent value="contacts" className="mt-6"><section className="rounded-3xl border bg-card p-6"><h2 className="text-2xl font-bold">Mensajes a la escuela</h2><p className="mt-2 text-sm text-muted-foreground">Las últimas 100 consultas, de la más reciente a la más antigua.</p><div className="mt-5 space-y-4">{data.contacts.length ? data.contacts.map((contact) => <article key={contact.id} className="rounded-2xl border bg-background p-5"><div className="flex flex-wrap justify-between gap-2"><h3 className="font-bold">{contact.name}</h3><span className="text-xs text-muted-foreground">{new Date(contact.created_at).toLocaleDateString("es")}</span></div><p className="mt-1 break-all text-sm text-primary">{contact.email}</p><p className="mt-2 text-xs font-semibold text-muted-foreground">{contact.audience === "kids" ? "Portugués para niños" : contact.audience === "adults" ? "Portugués para adultos" : "Consulta general"}</p><p className="mt-3 whitespace-pre-wrap break-words text-sm leading-6">{contact.message}</p></article>) : <p className="py-8 text-sm text-muted-foreground">Todavía no hay mensajes.</p>}</div></section></TabsContent>
      </Tabs>
    </div>
  );
}

function PersonSelect({ label, value, onChange, options }: { label: string; value: string; onChange: (value: string) => void; options: { id: string; name: string }[] }) {
  return <div className="space-y-2"><Label>{label}</Label><Select value={value} onValueChange={onChange}><SelectTrigger><SelectValue placeholder={`Elige ${label.toLowerCase()}`} /></SelectTrigger><SelectContent>{options.map((option) => <SelectItem key={option.id} value={option.id}>{option.name}</SelectItem>)}</SelectContent></Select></div>;
}

function ActionCard({ title, description, icon: Icon, children, error, success }: { title: string; description: string; icon: typeof Users; children: React.ReactNode; error?: string | undefined; success: boolean }) {
  return <section className="rounded-3xl border bg-card p-6"><div className="flex gap-3"><span className="rounded-xl bg-secondary p-3 text-primary"><Icon className="size-5" /></span><div><h2 className="font-display text-2xl font-semibold">{title}</h2><p className="mt-1 text-sm text-muted-foreground">{description}</p></div></div><div className="mt-6">{children}</div>{error && <p role="alert" className="mt-3 text-sm text-destructive">{error}</p>}{success && <p className="mt-3 text-sm font-bold text-primary">Cambio guardado correctamente.</p>}</section>;
}

function ProfileEditor({ profile, roles, onSaved }: { profile: { id: string; full_name: string; email: string; audience: "kids" | "adults" | null; active: boolean }; roles: string[]; onSaved: () => void }) {
  const updateFn = useServerFn(updateProfile);
  const [name, setName] = useState(profile.full_name);
  const [audience, setAudience] = useState<string>(profile.audience ?? "none");
  const mutation = useMutation({ mutationFn: () => updateFn({ data: { userId: profile.id, fullName: name, audience: audience === "none" ? null : audience as "kids" | "adults", active: profile.active } }), onSuccess: onSaved });
  return <div className="grid gap-4 p-5 lg:grid-cols-[1.2fr_1fr_auto] lg:items-end"><div><Label htmlFor={`name-${profile.id}`}>Nombre</Label><Input id={`name-${profile.id}`} className="mt-2" value={name} onChange={(event) => setName(event.target.value)} /><p className="mt-2 text-xs text-muted-foreground">{profile.email}</p><div className="mt-2 flex flex-wrap gap-1">{roles.map((role) => <Badge key={role} variant="secondary">{roleNames[role as keyof typeof roleNames]}</Badge>)}</div></div><div><Label>Categoría</Label><Select value={audience} onValueChange={setAudience}><SelectTrigger className="mt-2"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="none">Sin definir</SelectItem><SelectItem value="adults">Adulto</SelectItem><SelectItem value="kids">Niño</SelectItem></SelectContent></Select></div><Button variant="outline" disabled={mutation.isPending || name.trim().length < 2} onClick={() => mutation.mutate()}>{mutation.isPending ? "Guardando…" : "Guardar"}</Button>{mutation.isError && <p className="text-sm text-destructive lg:col-span-3">{mutation.error.message}</p>}</div>;
}
