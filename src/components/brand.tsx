import { Link } from "@tanstack/react-router";
import logoAsset from "@/assets/escuela-cabecera.png.asset.json";
import logoMarkAsset from "@/assets/logo-oficial.png.asset.json";
import { cn } from "@/lib/utils";

export function Brand({ compact = false, className }: { compact?: boolean; className?: string }) {
  return (
    <Link to="/" aria-label="Gerardo Leyton, inicio" className={cn("inline-flex min-w-0 items-center", className)}>
      <img
        src={compact ? logoMarkAsset.url : logoAsset.url}
        width={compact ? 881 : 1636}
        height={compact ? 850 : 527}
        alt="Gerardo Leyton · Educación para el Futuro"
        className={compact ? "size-12 object-contain" : "h-auto w-64 max-w-full object-contain object-left"}
      />
    </Link>
  );
}
