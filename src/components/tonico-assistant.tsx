import { useEffect, useRef, useState, type FormEvent } from "react";
import { useServerFn } from "@tanstack/react-start";
import { useMutation } from "@tanstack/react-query";
import { MessageCircle, Send, X } from "lucide-react";
import { Button } from "./ui/button";
import { WhatsAppButtons } from "./contact-form";
import { askTonico } from "@/lib/tonico.functions";
import { tonicoGreeting } from "@/lib/tonico";
import tonico from "@/assets/tonico-pose-1.png.asset.json";
type Message = { role: "user" | "assistant"; content: string };
export function TonicoAssistant() {
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const end = useRef<HTMLDivElement>(null);
  const run = useServerFn(askTonico);
  const mutation = useMutation({ mutationFn: run, onSuccess: response => {
    if (response.reply) { setMessages(current => [...current, { role: "assistant", content: response.reply }]); setText(""); }
  } });
  useEffect(() => setReady(true), []);
  useEffect(() => { if(open) end.current?.scrollIntoView({ block: "nearest" }); }, [messages, open, mutation.isPending]);
  function submit(event: FormEvent) {
    event.preventDefault(); if (!text.trim() || mutation.isPending) return;
    const next: Message[] = [...messages, { role: "user", content: text.trim() }];
    setMessages(next); mutation.mutate({ data: { messages: next.slice(-11) } });
  }
  if (!ready) return null;
  return <div className="tonico-widget">
    {open && <section role="dialog" aria-label="Conversación con Tonico" className="tonico-chat">
      <header className="flex items-center gap-3 border-b p-4"><img src={tonico.url} alt="" width={80} height={160} className="h-14 w-8 object-contain" /><div className="min-w-0 flex-1"><h2 className="font-extrabold">Tonico te acompaña</h2><p className="text-xs text-muted-foreground">Asistente virtual · Puede equivocarse</p></div><Button variant="ghost" size="icon" aria-label="Cerrar conversación" onClick={() => setOpen(false)}><X /></Button></header>
      <div className="tonico-messages" role="log" aria-live="polite"><p className="tonico-bubble">{tonicoGreeting}</p>{messages.map((message,index) => <p key={index} className={`tonico-bubble ${message.role === "user" ? "tonico-user" : ""}`}>{message.content}</p>)}{mutation.isPending && <p role="status" className="text-sm">Tonico está preparando tu respuesta…</p>}{(mutation.isError || mutation.data?.error) && <p role="alert" className="text-sm text-destructive">{mutation.data?.error || "No pudimos enviar la consulta. Puedes contactar a la escuela."}</p>}<div ref={end} /></div>
      <form onSubmit={submit} className="border-t p-4"><label htmlFor="tonico-query" className="text-xs font-bold">Tu pregunta para Tonico</label><div className="mt-2 flex gap-2"><input id="tonico-query" value={text} maxLength={1500} onChange={e => setText(e.target.value)} disabled={mutation.isPending} className="min-w-0 flex-1 rounded-xl border bg-background px-3 py-2 text-base" placeholder="¿Qué curso puedo tomar?" /><Button type="submit" size="icon" aria-label="Enviar pregunta a Tonico" disabled={!text.trim() || mutation.isPending}><Send /></Button></div><p className="mt-2 text-xs text-muted-foreground">No compartas contraseñas, documentos ni comprobantes. No confirma pagos ni cupos.</p></form>
      <div className="border-t px-4 py-3"><WhatsAppButtons /></div>
    </section>}
    {!open && <Button className="h-12 rounded-full shadow-lg" onClick={() => setOpen(true)}><MessageCircle />Hablar con Tonico</Button>}
  </div>;
}
