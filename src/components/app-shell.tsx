import { Link, useNavigate } from "@tanstack/react-router";
import { BookOpen, GraduationCap, LayoutDashboard, LogOut, Menu, Settings, Sparkles, X } from "lucide-react";
import { useState, type ReactNode } from "react";
import { Brand } from "@/components/brand";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";
import { cn } from "@/lib/utils";

export function AppShell({ children }: { children: ReactNode }) {
  const auth = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const links = [
    { to: "/dashboard" as const, label: "Mi inicio", icon: LayoutDashboard, show: true },
    { to: "/aula-adultos" as const, label: "Aula de adultos", icon: BookOpen, show: auth.isAdmin || auth.isTeacher || auth.profile?.audience !== "kids" },
    { to: "/portal-ninos" as const, label: "Portal de niños", icon: Sparkles, show: auth.isAdmin || auth.isTeacher || auth.profile?.audience === "kids" },
    { to: "/admin" as const, label: "Administración", icon: Settings, show: auth.isAdmin },
  ].filter((link) => link.show);

  const signOut = async () => {
    await auth.signOut();
    await navigate({ to: "/" });
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur">
        <div className="mx-auto flex h-18 max-w-[1500px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Brand />
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Navegación principal">
            {links.map(({ to, label, icon: Icon }) => (
              <Link key={to} to={to} className="rounded-full px-3 py-2 text-sm font-semibold text-muted-foreground transition hover:bg-secondary hover:text-secondary-foreground" activeProps={{ className: "bg-secondary text-secondary-foreground" }}>
                <span className="flex items-center gap-2"><Icon className="size-4" />{label}</span>
              </Link>
            ))}
          </nav>
          <div className="hidden items-center gap-3 sm:flex">
            <div className="text-right">
              <p className="max-w-44 truncate text-sm font-bold">{auth.profile?.full_name || "Mi cuenta"}</p>
              <p className="max-w-44 truncate text-xs text-muted-foreground">{auth.profile?.email || auth.session?.user.email}</p>
            </div>
            <Button variant="ghost" size="icon" onClick={signOut} aria-label="Cerrar sesión"><LogOut /></Button>
          </div>
          <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setOpen(!open)} aria-label={open ? "Cerrar menú" : "Abrir menú"}>
            {open ? <X /> : <Menu />}
          </Button>
        </div>
        {open && (
          <div className="border-t bg-card p-4 lg:hidden">
            <nav className="mx-auto flex max-w-2xl flex-col gap-1">
              {links.map(({ to, label, icon: Icon }) => (
                <Link key={to} to={to} onClick={() => setOpen(false)} className="flex items-center gap-3 rounded-xl px-4 py-3 font-semibold" activeProps={{ className: "bg-secondary text-secondary-foreground" }}>
                  <Icon className="size-5" />{label}
                </Link>
              ))}
              <button onClick={signOut} className={cn("flex items-center gap-3 rounded-xl px-4 py-3 text-left font-semibold text-muted-foreground")}><LogOut className="size-5" />Cerrar sesión</button>
            </nav>
          </div>
        )}
      </header>
      <main>{children}</main>
      <footer className="mt-16 border-t py-8">
        <div className="mx-auto flex max-w-[1500px] flex-col gap-2 px-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <span>Gerardo Leyton · Educación para el Futuro</span>
          <span className="flex items-center gap-2"><GraduationCap className="size-4" />Aprender hoy, transformar el mañana.</span>
        </div>
      </footer>
    </div>
  );
}
