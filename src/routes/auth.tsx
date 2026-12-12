import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, CheckCircle2, Eye, EyeOff, KeyRound, Mail } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { LovableMark } from "@lovable.dev/cloud-auth-js/react";
import { Brand } from "@/components/brand";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/hooks/use-auth";
import { lovable } from "@/integrations/lovable";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/auth")({
  head: () => ({ meta: [{ title: "Iniciar sesión · Gerardo Leyton" }, { name: "robots", content: "noindex" }] }),
  component: AuthPage,
});

function GoogleLogo() {
  return <svg aria-hidden="true" className="size-[18px]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"/><path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/></svg>;
}

function AuthPage() {
  const auth = useAuth();
  const navigate = useNavigate();
  const [mode, setMode] = useState<"login" | "forgot">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (!auth.loading && auth.isAuthenticated) void navigate({ to: "/dashboard" });
  }, [auth.loading, auth.isAuthenticated, navigate]);

  const login = async (event: FormEvent) => {
    event.preventDefault();
    setBusy(true); setError("");
    const { error: loginError } = await supabase.auth.signInWithPassword({ email, password });
    setBusy(false);
    if (loginError) {
      setError(loginError.message.includes("Invalid login") ? "El correo o la contraseña no coinciden." : loginError.message.includes("Email not confirmed") ? "Confirma tu correo usando el enlace que recibiste antes de entrar." : "No pudimos iniciar sesión. Inténtalo de nuevo.");
      return;
    }
    await navigate({ to: "/dashboard" });
  };

  const reset = async (event: FormEvent) => {
    event.preventDefault();
    setBusy(true); setError("");
    const { error: resetError } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: `${window.location.origin}/reset-password` });
    setBusy(false);
    if (resetError) { setError("No pudimos enviar el enlace. Revisa el correo e inténtalo de nuevo."); return; }
    setSent(true);
  };

  const social = async (provider: "google" | "lovable") => {
    setBusy(true); setError("");
    const result = await lovable.auth.signInWithOAuth(provider, { redirect_uri: window.location.origin });
    if (result.error) { setBusy(false); setError("No pudimos abrir el acceso. Inténtalo de nuevo."); return; }
    if (result.redirected) return;
    await auth.refresh();
    await navigate({ to: "/dashboard" });
  };

  return (
    <div className="grid min-h-screen bg-background lg:grid-cols-[1fr_.9fr]">
      <aside className="relative hidden overflow-hidden bg-primary p-12 text-primary-foreground lg:flex lg:flex-col lg:justify-between">
        <div className="tile-pattern absolute inset-0 opacity-25" />
        <div className="relative"><span className="inline-flex rounded-full border border-primary-foreground/25 px-4 py-2 text-xs font-bold tracking-widest">ESCUELA VIRTUAL</span></div>
        <div className="relative max-w-xl">
          <p className="font-display text-6xl font-medium leading-[1.08] tracking-tight">“Aqui, cada palavra abre uma nova porta.”</p>
          <p className="mt-6 text-lg text-primary-foreground/70">Aquí, cada palabra abre una nueva puerta.</p>
        </div>
        <div className="relative flex items-center gap-3 text-sm text-primary-foreground/70"><CheckCircle2 className="size-5 text-sun" />Tu aprendizaje, tus tareas y tus logros en un solo lugar.</div>
      </aside>
      <main className="flex flex-col px-5 py-6 sm:px-10 lg:px-16">
        <div className="flex items-center justify-between">
          <Brand />
          <Button asChild variant="ghost" size="sm"><Link to="/"><ArrowLeft />Volver</Link></Button>
        </div>
        <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-12">
          {mode === "login" ? (
            <>
              <p className="mb-3 text-xs font-extrabold uppercase tracking-[.2em] text-primary">Bem-vindo de volta</p>
              <h1 className="font-display text-4xl font-semibold tracking-tight">Qué bueno verte de nuevo</h1>
              <p className="mt-3 leading-6 text-muted-foreground">Entra con la cuenta que el administrador creó para ti.</p>
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                <Button type="button" variant="outline" disabled={busy} onClick={() => void social("google")} className="h-12 border-[#747775] bg-white px-3 text-sm font-medium text-[#1F1F1F] hover:bg-[#f7f7f7] hover:text-[#1F1F1F]"><GoogleLogo />Continuar con Google</Button>
                <Button type="button" variant="outline" disabled={busy} onClick={() => void social("lovable")} className="h-12 px-3"><LovableMark className="size-[18px]" />Continuar con Lovable</Button>
              </div>
              <div className="my-7 flex items-center gap-4"><span className="h-px flex-1 bg-border" /><span className="text-xs font-semibold text-muted-foreground">O CON TU CORREO</span><span className="h-px flex-1 bg-border" /></div>
              <form onSubmit={login} className="space-y-5">
                <div className="space-y-2"><Label htmlFor="email">Correo electrónico</Label><div className="relative"><Mail className="absolute left-3.5 top-3.5 size-4 text-muted-foreground" /><Input id="email" type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className="h-12 pl-10" placeholder="tu@correo.com" /></div></div>
                <div className="space-y-2"><div className="flex items-center justify-between"><Label htmlFor="password">Contraseña</Label><button type="button" onClick={() => { setMode("forgot"); setError(""); }} className="text-xs font-bold text-primary hover:underline">¿La olvidaste?</button></div><div className="relative"><KeyRound className="absolute left-3.5 top-3.5 size-4 text-muted-foreground" /><Input id="password" type={showPassword ? "text" : "password"} required autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} className="h-12 px-10" placeholder="Tu contraseña" /><button type="button" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"} className="absolute right-3 top-3 text-muted-foreground">{showPassword ? <EyeOff className="size-5" /> : <Eye className="size-5" />}</button></div></div>
                {error && <p role="alert" className="rounded-xl bg-destructive/10 p-3 text-sm text-destructive">{error}</p>}
                <Button type="submit" size="lg" disabled={busy} className="h-12 w-full rounded-xl">{busy ? "Entrando…" : "Entrar a mi escuela"}<ArrowRight /></Button>
              </form>
              <p className="mt-7 text-center text-xs leading-5 text-muted-foreground">¿Aún no tienes cuenta? La escuela la crea por ti.<br />No necesitas registrarte por tu cuenta.</p>
            </>
          ) : (
            <>
              <p className="mb-3 text-xs font-extrabold uppercase tracking-[.2em] text-primary">Recuperar acceso</p>
              <h1 className="font-display text-4xl font-semibold">Crea una nueva contraseña</h1>
              <p className="mt-3 leading-6 text-muted-foreground">Te enviaremos un enlace seguro a tu correo.</p>
              {sent ? <div className="mt-8 rounded-2xl border border-leaf/30 bg-secondary p-6"><CheckCircle2 className="size-8 text-primary" /><h2 className="mt-4 font-bold">Revisa tu correo</h2><p className="mt-2 text-sm leading-6 text-muted-foreground">Si la cuenta existe, recibirás un enlace para continuar. Revisa también la carpeta de spam.</p></div> : <form onSubmit={reset} className="mt-8 space-y-5"><div className="space-y-2"><Label htmlFor="reset-email">Correo electrónico</Label><Input id="reset-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="h-12" placeholder="tu@correo.com" /></div>{error && <p role="alert" className="text-sm text-destructive">{error}</p>}<Button disabled={busy} className="h-12 w-full">{busy ? "Enviando…" : "Enviar enlace seguro"}</Button></form>}
              <Button variant="ghost" className="mt-6 self-start" onClick={() => { setMode("login"); setSent(false); setError(""); }}><ArrowLeft />Volver a iniciar sesión</Button>
            </>
          )}
        </div>
      </main>
    </div>
  );
}
