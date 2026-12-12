import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, CalendarDays, ChevronRight, GraduationCap, LayoutDashboard, MessageCircle, ShieldCheck, Sparkles, Volume2 } from "lucide-react";
import tonicoAsset from "@/assets/tonico_1.jpg.asset.json";
import { Brand } from "@/components/brand";
import { ContactForm, WhatsAppButtons } from "@/components/contact-form";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Mi escuela · Gerardo Leyton" },
    { name: "description", content: "Tu escuela de portugués: aulas para niños y adultos, lecciones, actividades y acompañamiento." },
    { property: "og:title", content: "Mi escuela · Gerardo Leyton" },
    { property: "og:description", content: "Un espacio para aprender portugués a tu ritmo, con Gerardo Leyton." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: HomePage,
});

function HomePage() {
  const auth = useAuth();
  return <div className="school-layout">
    <aside className="school-sidebar">
      <Brand className="school-brand" />
      <p className="sidebar-caption">ESCUELA VIRTUAL</p>
      <nav aria-label="Navegación de la escuela" className="school-nav">
        <Link to="/" className="is-active"><LayoutDashboard />Mi escuela</Link>
        <Link to="/portal-ninos"><Sparkles />Espacio de niños<ChevronRight /></Link>
        <Link to="/aula-adultos"><BookOpen />Espacio de adultos<ChevronRight /></Link>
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
            <div className="course-copy"><span className="course-tag"><Sparkles className="size-4" />PARA NIÑOS</span><h2>Olá, Brasil!</h2><p>Una aventura pequeña.<br />¡Grandes descubrimientos!</p><div className="course-tools"><span>🎵 Canciones</span><span>🎮 Juegos</span><span>⭐ Misiones</span></div><Button asChild className="h-12 rounded-2xl"><Link to="/portal-ninos">Entrar con Tonico<ArrowRight /></Link></Button></div>
            <div className="tonico-stage"><span className="tonico-greeting">Oi! ¡Vamos a jugar!</span><img src={tonicoAsset.url} alt="Tonico de cuerpo completo, mascota del espacio de niños" width={288} height={576} fetchPriority="high" /><span className="tonico-name">Tu compañero Tonico</span></div>
          </article>
          <article className="adults-space"><div className="adult-decoration" aria-hidden="true">Aa<span>Oi.</span></div><div className="course-copy"><span className="course-tag"><BookOpen className="size-4" />PARA ADULTOS</span><h2>Primeiro contato</h2><p>Portugués para la vida real.<br />Paso a paso, con confianza.</p><div className="course-tools"><span><BookOpen />Lecciones</span><span><Volume2 />Conversación</span><span><ShieldCheck />Práctica</span></div><Button asChild variant="secondary" className="h-12 rounded-xl"><Link to="/aula-adultos">Entrar al aula de adultos<ArrowRight /></Link></Button></div></article>
        </section>
        <section className="study-guide" aria-label="Cómo funciona tu escuela"><div><span>01</span><p><strong>Abre tu semana</strong>Todo el material, en orden.</p></div><div><span>02</span><p><strong>Escucha y practica</strong>Usa el portugués desde hoy.</p></div><div><span>03</span><p><strong>Revisa tus avances</strong>Retoma donde lo dejaste.</p></div></section>
        <section id="contacto" className="school-contact"><div className="contact-info"><p className="eyebrow">ESTAMOS PARA ACOMPAÑARTE</p><h2>¿Necesitas una mano?</h2><p>Consulta sobre tu acceso o sobre los cursos. Escríbenos por WhatsApp o deja tu mensaje aquí.</p><WhatsAppButtons /><div className="course-date"><CalendarDays /><span>Próximo curso de 8 semanas<br /><strong>4 enero — 26 febrero de 2027</strong></span></div></div><div className="contact-panel"><h3>Escribe a la escuela</h3><ContactForm /></div></section>
        <footer className="school-footer"><span>© 2026 Gerardo Leyton · Educación para el Futuro</span><span>Tu aprendizaje empieza aquí.</span></footer>
      </main>
    </div>
  </div>;
}
