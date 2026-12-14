import { useEffect, useState, type FormEvent } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { dayLabels, timeLabels, formatPrice, formatOfferDate, type CourseOffer } from "@/lib/offer";
import { saveCourseOffer, submitCourseInterest } from "@/lib/offer.functions";

export function LaunchPrices({ offer }: { offer: CourseOffer }) {
  return <section aria-label="Precios y condiciones" className="mt-7 rounded-3xl border bg-card p-6 sm:p-8">
    <p className="eyebrow">PRECIOS TENTATIVOS DE LANZAMIENTO</p>
    <h2 className="mt-2 text-2xl font-extrabold">Un precio por el curso completo</h2>
    <p className="mt-3 text-sm leading-6 text-muted-foreground">Las mismas tarifas para adultos y niños. Cada curso es independiente: 4 semanas, una clase en vivo de 2 horas por semana, 8 horas en total.</p>
    <div className="mt-5 grid gap-4 sm:grid-cols-2">
      <article className="rounded-2xl bg-secondary p-5"><h3 className="font-bold">Lanzamiento anticipado</h3><p className="mt-2 text-sm">Pago confirmado del {formatOfferDate(offer.early_start)} al {formatOfferDate(offer.early_end)}.</p><p className="mt-4 text-xl font-extrabold">{formatPrice(offer.early_cop, "COP")}</p><p className="mt-1 text-xl font-extrabold">{formatPrice(offer.early_crc, "CRC")}</p><p className="mt-3 text-sm">Total por un curso completo; no por clase.</p></article>
      <article className="rounded-2xl border p-5"><h3 className="font-bold">Tarifa regular</h3><p className="mt-2 text-sm">Desde el {formatOfferDate(offer.regular_start)}.</p><p className="mt-4 text-xl font-extrabold">{formatPrice(offer.regular_cop, "COP")}</p><p className="mt-1 text-xl font-extrabold">{formatPrice(offer.regular_crc, "CRC")}</p><p className="mt-3 text-sm">Total por un curso completo; no por clase.</p></article>
    </div>
    <div className="mt-5 grid gap-4 text-sm leading-6 sm:grid-cols-2"><div><h3 className="font-bold">Medios de pago · Colombia</h3><p>Nequi: 3208775543 · Llaves: @GLR928 · PayPal: gerardleython@gmail.com. Transferencia: solicita los datos por WhatsApp.</p></div><div><h3 className="font-bold">Medios de pago · Costa Rica</h3><p>SINPE o transferencia.</p></div></div>
    <p className="mt-4 text-sm leading-6 text-muted-foreground">Para SINPE o transferencia, solicita los datos de pago a la escuela por WhatsApp. La continuación es opcional y se paga aparte. Este ciclo es inicial: no equivale a completar A1 y no otorga certificación oficial ni diploma.</p>
    <p className="mt-3 rounded-xl bg-muted p-4 text-sm font-semibold">Inicio y horario de clases por definir según la encuesta. Las fechas de promoción son de pago, no de clases.</p>
  </section>;
}

export function InterestSurvey({ googleFormsUrl }: { googleFormsUrl: string }) {
  const send = useServerFn(submitCourseInterest);
  const mutation = useMutation({ mutationFn: send });
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    mutation.mutate({ data: {
      country: form.get("country") === "CR" ? "CR" : "CO",
      audience: form.get("audience") === "kids" ? "kids" : "adults",
      days: form.getAll("days") as (keyof typeof dayLabels)[],
      time_windows: form.getAll("time_windows") as (keyof typeof timeLabels)[],
      trap: String(form.get("website") ?? ""),
    } });
  };
  return <section id="encuesta" aria-label="Encuesta de interés y disponibilidad" className="mt-7 rounded-3xl border bg-card p-6 sm:p-8">
    <p className="eyebrow">AYÚDANOS A ORGANIZAR LOS GRUPOS</p><h2 className="mt-2 text-2xl font-extrabold">Interés y disponibilidad</h2>
    <p className="mt-3 text-sm leading-6 text-muted-foreground">Responde según la hora local del país que indiques. Son franjas generales, no horarios de clase confirmados. Para niños, responde una persona adulta responsable.</p>
    <p className="mt-3 text-sm font-bold">Responder no reserva cupo ni requiere pago. No necesitas crear una cuenta.</p>
    {mutation.isSuccess ? <div role="status" className="mt-5 rounded-2xl bg-secondary p-5"><h3 className="font-bold">Tu disponibilidad quedó guardada</h3><p className="mt-2 text-sm">Gracias. Tu respuesta no es una reserva; los horarios y fechas definitivas siguen por definir.</p></div> : <form onSubmit={submit} className="contact-form mt-5">
      <div className="contact-fields"><div><Label htmlFor="interest-country">País (hora local)</Label><select id="interest-country" name="country" required defaultValue=""><option value="" disabled>Elige tu país</option><option value="CO">Colombia</option><option value="CR">Costa Rica</option></select></div><div><Label htmlFor="interest-audience">Curso de interés</Label><select id="interest-audience" name="audience" required defaultValue=""><option value="" disabled>Elige un curso</option><option value="adults">Adultos — Primer contacto</option><option value="kids">Niños — Olá, Brasil! con Tonico</option></select></div></div>
      <fieldset><legend className="mb-3 text-sm font-bold">Días disponibles (elige uno o más)</legend><div className="flex flex-wrap gap-4">{Object.entries(dayLabels).map(([value, label]) => <label key={value} className="flex items-center gap-2 text-sm"><input className="size-4" type="checkbox" name="days" value={value} />{label}</label>)}</div></fieldset>
      <fieldset><legend className="mb-3 text-sm font-bold">Franjas generales (hora local)</legend><div className="flex flex-wrap gap-4">{Object.entries(timeLabels).map(([value, label]) => <label key={value} className="flex items-center gap-2 text-sm"><input className="size-4" type="checkbox" name="time_windows" value={value} />{label}</label>)}</div></fieldset>
      <div className="hidden" aria-hidden="true"><label htmlFor="interest-website">Sitio web</label><input id="interest-website" name="website" tabIndex={-1} autoComplete="off" /></div>
      {mutation.isError && <p role="alert" className="text-sm text-destructive">{mutation.error.message}</p>}
      <Button type="submit" disabled={!ready || mutation.isPending} className="w-fit">{mutation.isPending ? "Guardando…" : "Enviar disponibilidad"}</Button>
    </form>}
    {googleFormsUrl ? <p className="mt-5 text-sm"><a className="font-bold text-primary underline" href={googleFormsUrl} target="_blank" rel="noopener noreferrer">Responder en Google Forms</a> · Puedes usar una de las dos opciones.</p> : <p className="mt-5 text-sm text-muted-foreground">Enlace de Google Forms pendiente. Puedes responder aquí mientras se habilita.</p>}
  </section>;
}

export function OfferEditor({ offer }: { offer: CourseOffer }) {
  const save = useServerFn(saveCourseOffer);
  const queryClient = useQueryClient();
  const mutation = useMutation({ mutationFn: save, onSuccess: () => {
    void queryClient.invalidateQueries({ queryKey: ["course-offer"] });
  } });
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    mutation.mutate({ data: {
      early_cop: Number(form.get("early_cop")), early_crc: Number(form.get("early_crc")),
      regular_cop: Number(form.get("regular_cop")), regular_crc: Number(form.get("regular_crc")),
      early_start: String(form.get("early_start")), early_end: String(form.get("early_end")),
      regular_start: String(form.get("regular_start")), google_forms_url: String(form.get("google_forms_url") ?? ""),
    } });
  };
  return <section className="rounded-3xl border bg-card p-6"><h2 className="text-2xl font-bold">Oferta y encuesta</h2><p className="mt-2 text-sm text-muted-foreground">Tarifas tentativas por curso completo. Estas fechas corresponden a pagos; no establecen fechas de clase.</p>
    <form onSubmit={submit} className="mt-5 space-y-5"><div className="grid gap-4 sm:grid-cols-2">{([
      ["early_cop", "Lanzamiento COP"], ["early_crc", "Lanzamiento CRC"], ["regular_cop", "Regular COP"], ["regular_crc", "Regular CRC"],
    ] as const).map(([key, label]) => <div key={key}><Label htmlFor={`offer-${key}`}>{label}</Label><Input className="mt-2" id={`offer-${key}`} name={key} type="number" min={1} max={100000000} required defaultValue={offer[key]} /></div>)}</div>
      <div className="grid gap-4 sm:grid-cols-3">{([["early_start", "Inicio de promoción"], ["early_end", "Fin de promoción"], ["regular_start", "Inicio de tarifa regular"]] as const).map(([key, label]) => <div key={key}><Label htmlFor={`offer-${key}`}>{label}</Label><Input className="mt-2" id={`offer-${key}`} name={key} type="date" required defaultValue={offer[key]} /></div>)}</div>
      <div><Label htmlFor="offer-forms">Enlace de Google Forms (opcional)</Label><Input className="mt-2" id="offer-forms" name="google_forms_url" type="url" maxLength={2000} defaultValue={offer.google_forms_url} /><p className="mt-2 text-xs text-muted-foreground">Déjalo vacío hasta tener el enlace. La encuesta de la escuela sigue disponible.</p></div>
      {mutation.isError && <p role="alert" className="text-sm text-destructive">{mutation.error.message}</p>}{mutation.isSuccess && <p role="status" className="text-sm font-bold text-primary">Oferta guardada.</p>}
      <Button disabled={mutation.isPending}>{mutation.isPending ? "Guardando…" : "Guardar oferta"}</Button>
    </form>
  </section>;
}