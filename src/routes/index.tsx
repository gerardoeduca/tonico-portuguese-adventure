import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, CalendarDays, Check, Clock3, Mail, MessageCircle, MoveRight, Sparkles, Star, Users } from "lucide-react";
import tonicoAsset from "@/assets/tonico_1.jpg.asset.json";
import { Brand } from "@/components/brand";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Gerardo Leyton · Educación para el Futuro" },
      { name: "description", content: "Cursos de portugués de Brasil para niños y adultos. Aprende con clases en vivo, práctica guiada y una comunidad que te acompaña." },
      { property: "og:title", content: "Gerardo Leyton · Educación para el Futuro" },
      { property: "og:description", content: "Portugués de Brasil para niños y adultos. Inicio: 4 de enero de 2027." },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const auth = useAuth();
  return (
    <div className="overflow-hidden bg-background">
      <header className="relative z-20 border-b border-primary/10">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
          <Brand />
          <nav className="hidden items-center gap-8 text-sm font-semibold text-muted-foreground md:flex" aria-label="Información pública">
            <a href="#cursos" className="transition hover:text-primary">Cursos</a>
            <a href="#metodo" className="transition hover:text-primary">Cómo aprendes</a>
            <a href="#escuela" className="transition hover:text-primary">La escuela</a>
          </nav>
          <Button asChild className="rounded-full px-5">
            <Link to={auth.isAuthenticated ? "/dashboard" : "/auth"}>{auth.isAuthenticated ? "Ir a mi aula" : "Iniciar sesión"}<ArrowRight /></Link>
          </Button>
        </div>
      </header>

      <main>
        <section className="relative">
          <div className="tile-pattern absolute inset-y-0 right-0 hidden w-[38%] opacity-60 lg:block" />
          <div className="absolute -left-28 top-24 size-80 rounded-full bg-sun/20 blur-3xl" />
          <div className="relative mx-auto grid max-w-7xl gap-12 px-5 pb-20 pt-14 sm:px-8 lg:grid-cols-[1.08fr_.92fr] lg:items-center lg:pb-28 lg:pt-20">
            <div>
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-card/80 px-4 py-2 text-xs font-bold tracking-wide text-primary shadow-sm">
                <span className="size-2 rounded-full bg-leaf" /> MATRÍCULAS ABIERTAS · ENERO 2027
              </div>
              <h1 className="max-w-3xl font-display text-5xl font-semibold leading-[1.03] tracking-[-0.04em] text-balance sm:text-6xl lg:text-[5.25rem]">
                Un idioma nuevo.<br /><span className="italic text-primary">Un mundo por descubrir.</span>
              </h1>
              <p className="mt-7 max-w-xl text-lg leading-8 text-muted-foreground">
                Aprende portugués de Brasil con clases en vivo, práctica que sí recuerdas y el acompañamiento cercano de Gerardo Leyton.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Button asChild size="lg" className="h-13 rounded-full px-7 text-base">
                  <a href="#cursos">Conoce los cursos <MoveRight /></a>
                </Button>
                <Button asChild size="lg" variant="outline" className="h-13 rounded-full border-primary/25 bg-card px-7 text-base">
                  <a href="mailto:gerardoleytoneduca@gmail.com?subject=Información%20cursos%20de%20portugués"><Mail />Solicitar información</a>
                </Button>
              </div>
              <div className="mt-10 flex flex-wrap gap-x-7 gap-y-3 text-sm text-muted-foreground">
                <span className="flex items-center gap-2"><Check className="size-4 text-leaf" />Grupos para niños y adultos</span>
                <span className="flex items-center gap-2"><Check className="size-4 text-leaf" />Desde cero</span>
                <span className="flex items-center gap-2"><Check className="size-4 text-leaf" />Certificado de finalización</span>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-lg lg:mx-0">
              <div className="absolute -left-8 top-10 size-28 rounded-full border-[18px] border-sun/70" />
              <div className="relative ml-auto aspect-[4/4.4] w-[88%] overflow-hidden rounded-[3rem_3rem_8rem_3rem] border-8 border-card bg-secondary shadow-2xl shadow-primary/15">
                <img src={tonicoAsset.url} alt="Tonico, la mascota de los cursos de portugués" className="size-full object-cover" />
              </div>
              <div className="absolute -left-2 bottom-16 rotate-[-4deg] rounded-2xl border bg-card px-5 py-4 shadow-xl sm:-left-10">
                <p className="font-display text-2xl font-semibold text-primary">Oi! Tudo bem?</p>
                <p className="mt-1 text-xs text-muted-foreground">Tu primera conversación empieza aquí.</p>
              </div>
              <div className="absolute right-0 top-4 flex rotate-3 items-center gap-2 rounded-full bg-sun px-4 py-3 text-sm font-extrabold text-sun-foreground shadow-lg">
                <Star className="size-4 fill-current" /> APRENDER ES UNA AVENTURA
              </div>
            </div>
          </div>
        </section>

        <section id="cursos" className="bg-primary py-20 text-primary-foreground sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="mb-3 text-xs font-bold uppercase tracking-[.2em] text-sun">Próxima cohorte</p>
                <h2 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">Tu primer paso en portugués</h2>
              </div>
              <div className="flex items-center gap-3 text-sm text-primary-foreground/80"><CalendarDays className="size-5 text-sun" />4 de enero — 26 de febrero de 2027</div>
            </div>
            <div className="mt-12 grid gap-6 lg:grid-cols-2">
              <article className="group rounded-3xl bg-card p-7 text-card-foreground shadow-xl transition-transform hover:-translate-y-1 sm:p-9">
                <div className="flex items-start justify-between gap-4">
                  <span className="rounded-full bg-secondary px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-secondary-foreground">Para adultos</span>
                  <BookOpen className="size-8 text-primary/40" />
                </div>
                <h3 className="mt-8 font-display text-4xl font-semibold">Primeiro contato</h3>
                <p className="mt-3 leading-7 text-muted-foreground">Comunícate desde la primera clase: saludos, presentaciones, familia, rutinas, restaurantes y cultura brasileña.</p>
                <div className="my-7 grid grid-cols-2 gap-4 border-y py-5 text-sm">
                  <span className="flex items-center gap-2"><Clock3 className="size-4 text-primary" />8 semanas</span>
                  <span className="flex items-center gap-2"><Users className="size-4 text-primary" />2 horas por semana</span>
                </div>
                <a href="mailto:gerardoleytoneduca@gmail.com?subject=Quiero%20información%20sobre%20Primeiro%20contato" className="inline-flex items-center gap-2 font-bold text-primary">Quiero más información <ArrowRight className="size-4 transition group-hover:translate-x-1" /></a>
              </article>
              <article className="group rounded-3xl bg-sun p-7 text-sun-foreground shadow-xl transition-transform hover:-translate-y-1 sm:p-9">
                <div className="flex items-start justify-between gap-4">
                  <span className="rounded-full bg-card/70 px-4 py-2 text-xs font-extrabold uppercase tracking-wider">Para niños</span>
                  <Sparkles className="size-8" />
                </div>
                <h3 className="mt-8 font-display text-4xl font-semibold">Olá, Brasil!</h3>
                <p className="mt-3 leading-7 opacity-80">Una aventura con Tonico: historias, canciones, juegos y misiones para descubrir el portugués de forma natural y divertida.</p>
                <div className="my-7 grid grid-cols-2 gap-4 border-y border-sun-foreground/20 py-5 text-sm font-medium">
                  <span className="flex items-center gap-2"><Clock3 className="size-4" />8 semanas</span>
                  <span className="flex items-center gap-2"><Users className="size-4" />Con portal del acudiente</span>
                </div>
                <a href="mailto:gerardoleytoneduca@gmail.com?subject=Quiero%20información%20sobre%20Olá%20Brasil" className="inline-flex items-center gap-2 font-bold">Quiero más información <ArrowRight className="size-4 transition group-hover:translate-x-1" /></a>
              </article>
            </div>
          </div>
        </section>

        <section id="metodo" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
          <div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
            <div>
              <p className="text-xs font-bold uppercase tracking-[.2em] text-primary">Una escuela que te acompaña</p>
              <h2 className="mt-4 font-display text-4xl font-semibold leading-tight sm:text-5xl">No estudias solo.<br /><span className="italic text-primary">Avanzas con propósito.</span></h2>
              <p className="mt-5 max-w-md leading-7 text-muted-foreground">Todo tu recorrido está en un mismo lugar: la clase, el vocabulario, los ejercicios, las tareas y tus logros.</p>
            </div>
            <div className="grid gap-5 sm:grid-cols-3">
              {[
                { n: "01", title: "Conversa", text: "Clases en vivo para usar el idioma en situaciones reales, sin miedo a equivocarte." },
                { n: "02", title: "Practica", text: "Actividades interactivas, audios y retroalimentación para afianzar cada tema." },
                { n: "03", title: "Avanza", text: "Tu progreso queda guardado y sabes exactamente cuál es el siguiente paso." },
              ].map((item) => (
                <div key={item.n} className="rounded-3xl border bg-card p-6">
                  <span className="font-display text-4xl italic text-leaf">{item.n}</span>
                  <h3 className="mt-8 text-xl font-extrabold">{item.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="escuela" className="border-y bg-secondary/45">
          <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-16 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-bold text-primary">GERARDO LEYTON · EDUCACIÓN PARA EL FUTURO</p>
              <h2 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">El portugués es solo el comienzo.</h2>
              <p className="mt-4 leading-7 text-muted-foreground">Estamos construyendo una escuela para aprender idiomas, tecnología y nuevas habilidades. Hoy empezamos por Brasil.</p>
            </div>
            <Button asChild size="lg" className="h-12 w-fit rounded-full px-6"><a href="mailto:gerardoleytoneduca@gmail.com"><MessageCircle />Hablemos de tu aprendizaje</a></Button>
          </div>
        </section>
      </main>
      <footer className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-10 text-sm text-muted-foreground sm:px-8 md:flex-row md:items-center md:justify-between">
        <Brand />
        <p>© 2026 Gerardo Leyton. Hecho para aprender con cercanía.</p>
      </footer>
    </div>
  );
}
