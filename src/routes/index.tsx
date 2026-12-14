import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, CalendarDays, ChevronRight, GraduationCap, LayoutDashboard, MessageCircle, ShieldCheck, Sparkles, Volume2 } from "lucide-react";
import tonicoAsset from "@/assets/tonico-saludo.png.asset.json";
import { Brand } from "@/components/brand";
import { ContactForm, WhatsAppButtons } from "@/components/contact-form";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { getCourseOffer } from "@/lib/offer.functions";
import { InterestSurvey, LaunchPrices } from "@/components/course-offer";
import { RouteError } from "@/components/route-error";

const offerQuery = queryOptions({ queryKey: ["course-offer"], queryFn: () => getCourseOffer() });

export const Route = createFileRoute("/")({
  loader: ({ context }) => context.queryClient.ensureQueryData(offerQuery),
  errorComponent: RouteError,
  notFoundComponent: () => <p className="p-10">Página no encontrada.</p>,
  head: () => ({ meta: [
    { title: "Mi escuela · Gerardo Leyton" },
    { name: "description", content: "Portugués desde cero para adultos y niños: cursos independientes de 4 semanas y 8 horas en vivo. Consulta la oferta y comparte tu disponibilidad." },
    { property: "og:title", content: "Mi escuela · Gerardo Leyton" },
    { property: "og:description", content: "Dos cursos iniciales de 4 semanas y 8 horas en vivo, para adultos y niños. Sin certificación oficial; horarios por definir." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: HomePage,
});

function HomePage() {
  const auth = useAuth();
  const { data: offer } = useSuspenseQuery(offerQuery);
  return <div className="school-layout">
    <aside className="school-sidebar">
      <Brand className="school-brand" />
      <p className="sidebar-caption">ESCUELA VIRTUAL</p>
      <nav aria-label="Navegación de la escuela" className="school-nav">
        <Link to="/" className="is-active"><LayoutDashboard />Mi escuela</Link>
        <Link to="/portal-ninos"><Sparkles />Espacio de niños<ChevronRight /></Link>
        <Link to="/aula-adultos"><BookOpen />Espacio de adultos<ChevronRight /></Link>
        <a href="#encuesta"><CalendarDays />Interés y disponibilidad</a>
        <a href="#contacto"><MessageCircle />Ayuda y contacto</a>
      </nav>
      <div className="sidebar-bottom"><GraduationCap /><p>Aprender hoy.<br /><strong>Transformar el mañana.</strong></p><span>Gerardo Leyton</span></div>
    </aside>
    <div className="school-workspace">
      <header className="school-topbar"><div><span className="hidden sm:inline">Escuela virtual</span><ChevronRight className="hidden size-4 sm:block" /><strong>Mi escuela</strong></div><Button asChild className="h-11 rounded-xl"><Link to={auth.isAuthenticated ? "/dashboard" : "/auth"}>{auth.isAuthenticated ? "Mi aula" : "Entrar a mi aula"}<ArrowRight /></Link></Button></header>
      <main className="school-content">
        <div className="welcome-heading"><div><p className="eyebrow">PORTUGUÉS DE BRASIL</p><h1>Tu lugar para aprender.</h1><p>Elige tu espacio. Cada edad, una forma de descubrir el portugués.</p></div><span className="school-label"><span />Escuela Gerardo Leyton</span></div>
        <section className="school-welcome" aria-label="Acceso a tu aprendizaje"><div className="welcome-icon"><GraduationCap /></div><div><h2>¡Bem-vindo a tu escuela!</h2><p>Entra para retomar tus lecciones, practicar y ver tus avances.</p></div><Button asChild variant="secondary" className="h-11 rounded-xl"><Link to={auth.isAuthenticated ? "/dashboard" : "/auth"}>Continuar mi aprendizaje<ArrowRight /></Link></Button></section>
        <div className="section-heading"><h2>Dos espacios. Un mismo propósito.</h2><span>Aprende desde cero</span></div>
        <section className="learning-spaces" aria-label="Espacios de aprendizaje">
          <article className="kids-space">
            <div className="course-copy"><span className="course-tag"><Sparkles className="size-4" />PARA NIÑOS</span><h2>Olá, Brasil! con Tonico</h2><p><strong>4 semanas · 8 horas en vivo</strong><br />Una clase de 2 horas por semana.</p><p>Tonico guía el primer contacto con el portugués: saludos, palabras y situaciones sencillas mediante juegos, canciones e historias, con movimiento y pausas.</p><div className="course-tools"><span>🎵 Canciones</span><span>🎮 Juegos</span><span>⭐ Historias</span></div><Button asChild className="h-12 rounded-2xl"><Link to="/portal-ninos">Entrar con Tonico<ArrowRight /></Link></Button></div>
            <div className="tonico-stage"><span className="tonico-greeting">Oi! ¡Vamos a jugar!</span><img src={tonicoAsset.url} alt="Tonico de cuerpo completo, mascota del espacio de niños" width={777} height={1117} fetchPriority="high" /><span className="tonico-name">Tu compañero Tonico</span></div>
          </article>
          <article className="adults-space"><div className="adult-decoration" aria-hidden="true">Aa<span>Oi.</span></div><div className="course-copy"><span className="course-tag"><BookOpen className="size-4" />PARA ADULTOS</span><h2>Portugués desde cero: primer contacto</h2><p><strong>4 semanas · 8 horas en vivo</strong><br />Una clase de 2 horas por semana.</p><p>Saludos, presentaciones, pronunciación básica y situaciones cotidianas. Un curso inicial corto para probar el idioma; no equivale a completar A1 ni otorga certificación oficial.</p><div className="course-tools"><span><BookOpen />Lecciones</span><span><Volume2 />Conversación</span><span><ShieldCheck />Práctica</span></div><Button asChild variant="secondary" className="h-12 rounded-xl"><Link to="/aula-adultos">Entrar al aula de adultos<ArrowRight /></Link></Button></div></article>
        </section>
        <LaunchPrices offer={offer} />
        <InterestSurvey googleFormsUrl={offer.google_forms_url} />
        <section className="study-guide" aria-label="Cómo funciona tu escuela"><div><span>01</span><p><strong>Abre tu semana</strong>Todo el material, en orden.</p></div><div><span>02</span><p><strong>Escucha y practica</strong>Usa el portugués desde hoy.</p></div><div><span>03</span><p><strong>Revisa tus avances</strong>Retoma donde lo dejaste.</p></div></section>
        <section id="contacto" className="school-contact"><div className="contact-info"><p className="eyebrow">ESTAMOS PARA ACOMPAÑARTE</p><h2>¿Necesitas una mano?</h2><p>Consulta sobre tu acceso o sobre los cursos. Escríbenos por WhatsApp o deja tu mensaje aquí.</p><WhatsAppButtons /><div className="course-date"><CalendarDays /><span>Cursos iniciales de 4 semanas · 8 horas<br /><strong>Inicio y horarios por definir con las respuestas</strong></span></div></div><div className="contact-panel"><h3>Escribe a la escuela</h3><ContactForm /></div></section>
        <footer className="school-footer"><span>© 2026 Gerardo Leyton · Educación para el Futuro</span><span>Tu aprendizaje empieza aquí.</span></footer>
      </main>
    </div>
  </div>;
}
