import { useEffect, useState, type FormEvent } from "react";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { ArrowUpRight, CheckCircle2, Send } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { submitContact } from "@/lib/contact.functions";

export function WhatsAppButtons() {
  return <div className="whatsapp-links">
    <a href="https://wa.me/573208775543" target="_blank" rel="noopener noreferrer"><span><strong>WhatsApp Colombia</strong><small>+57 320 877 5543</small></span><ArrowUpRight aria-hidden="true" /></a>
    <a href="https://wa.me/50672738276" target="_blank" rel="noopener noreferrer"><span><strong>WhatsApp Costa Rica</strong><small>+506 7273 8276</small></span><ArrowUpRight aria-hidden="true" /></a>
  </div>;
}

export function ContactForm() {
  const send = useServerFn(submitContact);
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const [error, setError] = useState("");
  const mutation = useMutation({ mutationFn: send });
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault(); setError("");
    const form = new FormData(event.currentTarget);
    const audience = form.get("audience");
    mutation.mutate({ data: { name: String(form.get("name") ?? ""), email: String(form.get("email") ?? ""), message: String(form.get("message") ?? ""), audience: audience === "kids" || audience === "adults" ? audience : "other", trap: String(form.get("website") ?? "") } }, { onError: (e) => setError(e.message) });
  };
  if (mutation.isSuccess) return <div role="status" className="contact-success"><CheckCircle2 className="size-9" /><h3>Tu mensaje quedó guardado</h3><p>La escuela puede leerlo en su sección de consultas.</p><Button variant="outline" onClick={() => mutation.reset()}>Enviar otra consulta</Button></div>;
  return <form onSubmit={submit} className="contact-form">
    <div className="contact-fields"><div><Label htmlFor="contact-name">Tu nombre</Label><Input id="contact-name" name="name" autoComplete="name" required minLength={2} maxLength={120} placeholder="¿Cómo te llamas?" /></div><div><Label htmlFor="contact-email">Correo electrónico</Label><Input id="contact-email" name="email" type="email" autoComplete="email" required maxLength={254} placeholder="tu@correo.com" /></div></div>
    <div><Label htmlFor="contact-audience">¿En qué podemos ayudarte?</Label><select id="contact-audience" name="audience" defaultValue="other"><option value="other">Consulta general</option><option value="kids">Portugués para niños</option><option value="adults">Portugués para adultos</option></select></div>
    <div><Label htmlFor="contact-message">Tu mensaje</Label><textarea id="contact-message" name="message" required minLength={10} maxLength={3000} rows={3} placeholder="Cuéntanos qué necesitas…" /></div>
    <div className="hidden" aria-hidden="true"><label htmlFor="contact-website">Sitio web</label><input id="contact-website" name="website" tabIndex={-1} autoComplete="off" /></div>
    {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
    <div className="contact-submit"><p>Envía tu consulta sin salir de la escuela.</p><Button type="submit" disabled={!ready || mutation.isPending} className="h-11 rounded-xl">{mutation.isPending ? "Enviando…" : "Enviar mensaje"}<Send /></Button></div>
  </form>;
}
