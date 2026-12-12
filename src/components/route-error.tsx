import { useRouter } from "@tanstack/react-router";
import type { ErrorComponentProps } from "@tanstack/react-router";
import { AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export function RouteError({ error, reset }: ErrorComponentProps) {
  const router = useRouter();
  return (
    <div className="mx-auto flex min-h-[55vh] max-w-lg flex-col items-center justify-center px-6 text-center">
      <span className="mb-5 rounded-full bg-destructive/10 p-4 text-destructive"><AlertCircle className="size-7" /></span>
      <h1 className="font-display text-3xl font-semibold">No pudimos abrir esta página</h1>
      <p className="mt-3 text-sm leading-6 text-muted-foreground">{error instanceof Error && !error.message.startsWith("Unauthorized") ? error.message : "Tu sesión pudo haber vencido. Vuelve a intentarlo."}</p>
      <Button className="mt-6" onClick={() => { void router.invalidate(); reset(); }}>Intentar de nuevo</Button>
    </div>
  );
}
