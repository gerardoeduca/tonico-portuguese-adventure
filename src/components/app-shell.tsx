import { Link, useNavigate } from "@tanstack/react-router";
import {
  BookOpen,
  GraduationCap,
  LayoutDashboard,
  LogOut,
  Menu,
  Settings,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import { useState, type ReactNode } from "react";
import { Brand } from "@/components/brand";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";

export function AppShell({ children }: { children: ReactNode }) {
  const auth = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const links = [
    { to: "/dashboard" as const, label: "Mi inicio", icon: LayoutDashboard, show: true },
    {
      to: "/aula-adultos" as const,
      label: "Aula de adultos",
      icon: BookOpen,
      show: auth.isAdmin || auth.isTeacher || auth.profile?.audience !== "kids",
    },
    {
      to: "/portal-ninos" as const,
      label: "Portal de niños",
      icon: Sparkles,
      show: auth.isAdmin || auth.isTeacher || auth.profile?.audience === "kids",
    },
    {
      to: "/teacher" as const,
      label: "Panel docente",
      icon: Users,
      show: auth.isAdmin || auth.isTeacher,
    },
    { to: "/acudiente" as const, label: "Panel de acudiente", icon: Users, show: auth.isGuardian },
    { to: "/admin" as const, label: "Administración", icon: Settings, show: auth.isAdmin },
  ].filter((link) => link.show);
  const signOut = async () => {
    await auth.signOut();
    await navigate({ to: "/" });
  };
  return (
    <div className="school-layout signed-school">
      <aside className="school-sidebar">
        <div className="flex items-center justify-between gap-3">
          <Brand className="school-brand" />
          <Button
            variant="ghost"
            size="icon"
            className="text-campus-foreground lg:hidden"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
          >
            {open ? <X /> : <Menu />}
          </Button>
        </div>
        <p className="sidebar-caption">MI APRENDIZAJE</p>
        <nav
          className={open ? "school-nav" : "school-nav hidden lg:flex"}
          aria-label="Navegación principal"
        >
          {links.map(({ to, label, icon: Icon }) => (
            <Link
              key={to}
              to={to}
              onClick={() => setOpen(false)}
              activeProps={{ className: "is-active" }}
            >
              <Icon />
              {label}
            </Link>
          ))}
          <button
            onClick={signOut}
            className="flex min-h-12 items-center gap-3 rounded-xl px-4 text-left text-sm text-campus-foreground/75"
          >
            <LogOut className="size-5" />
            Cerrar sesión
          </button>
        </nav>
        <div className="sidebar-bottom">
          <GraduationCap />
          <p>
            Aprender hoy.
            <br />
            <strong>Transformar el mañana.</strong>
          </p>
        </div>
      </aside>
      <div className="school-workspace">
        <header className="school-topbar">
          <div>
            <GraduationCap className="size-5" />
            <strong>Mi espacio de aprendizaje</strong>
          </div>
          <div className="min-w-0">
            <span className="max-w-40 truncate font-semibold">
              {auth.profile?.full_name || "Mi cuenta"}
            </span>
            <Button variant="ghost" size="icon" onClick={signOut} aria-label="Cerrar sesión">
              <LogOut />
            </Button>
          </div>
        </header>
        <main>{children}</main>
        <footer className="school-footer px-6">
          <span>Gerardo Leyton · Educación para el Futuro</span>
          <span>Aprender hoy, transformar el mañana.</span>
        </footer>
      </div>
    </div>
  );
}
