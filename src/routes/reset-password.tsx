import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { CheckCircle2, KeyRound } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { Brand } from "@/components/brand";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/reset-password")({
  head: () => ({ meta: [{ title: "Nueva contraseña · Gerardo Leyton" }, { name: "robots", content: "noindex" }] }),
  component: ResetPasswordPage,
});

function ResetPasswordPage() {
  const navigate = useNavigate();
  const [validLink, setValidLink] = useState(false);
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    const checkHash = () => setValidLink(window.location.hash.includes("type=recovery"));
    checkHash();
    const { data } = supabase.auth.onAuthStateChange((event) => {
      if (event === "PASSWORD_RECOVERY") setValidLink(true);
    });
    return () => data.subscription.unsubscribe();
  }, []);

  const update = async (event: FormEvent) => {
    event.preventDefault(); setError("");
    if (password.length < 8) { setError("Usa al menos 8 caracteres."); return; }
    if (password !== confirmation) { setError("Las contraseñas no coinciden."); return; }
    setBusy(true);
    const { error: updateError } = await supabase.auth.updateUser({ password });
    setBusy(false);
    if (updateError) { setError("No pudimos cambiar la contraseña. Abre de nuevo el enlace de tu correo."); return; }
    setDone(true);
    setTimeout(() => void navigate({ to: "/dashboard" }), 1800);
  };

  return (
    <main className="soft-grid flex min-h-screen items-center justify-center p-5">
      <div className="w-full max-w-md rounded-3xl border bg-card p-7 shadow-xl sm:p-9">
        <Brand />
        {done ? <div className="py-10 text-center"><CheckCircle2 className="mx-auto size-12 text-leaf" /><h1 className="mt-5 font-display text-3xl font-semibold">Contraseña actualizada</h1><p className="mt-3 text-sm text-muted-foreground">Ya puedes continuar a tu escuela.</p></div> : validLink ? <><div className="mt-10"><span className="rounded-full bg-secondary p-3 text-primary"><KeyRound className="size-5" /></span><h1 className="mt-5 font-display text-3xl font-semibold">Elige una nueva contraseña</h1><p className="mt-2 text-sm leading-6 text-muted-foreground">Usa una contraseña que no utilices en otros servicios.</p></div><form onSubmit={update} className="mt-7 space-y-5"><div className="space-y-2"><Label htmlFor="new-password">Nueva contraseña</Label><Input id="new-password" type="password" minLength={8} required autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} className="h-12" /></div><div className="space-y-2"><Label htmlFor="confirm-password">Repite la contraseña</Label><Input id="confirm-password" type="password" minLength={8} required autoComplete="new-password" value={confirmation} onChange={(e) => setConfirmation(e.target.value)} className="h-12" /></div>{error && <p role="alert" className="text-sm text-destructive">{error}</p>}<Button disabled={busy} className="h-12 w-full">{busy ? "Guardando…" : "Guardar y entrar"}</Button></form></> : <div className="py-10 text-center"><h1 className="font-display text-3xl font-semibold">Abre el enlace de tu correo</h1><p className="mt-3 text-sm leading-6 text-muted-foreground">Esta página funciona únicamente desde el enlace de recuperación que te enviamos.</p><Button asChild className="mt-6"><Link to="/auth">Solicitar un enlace nuevo</Link></Button></div>}
      </div>
    </main>
  );
}
