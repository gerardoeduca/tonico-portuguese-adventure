import { Link } from "@tanstack/react-router";
import logoAsset from "@/assets/logo_horizontal.png.asset.json";
import logoMarkAsset from "@/assets/logo_mark.png.asset.json";
import { cn } from "@/lib/utils";

export function Brand({ compact = false, className }: { compact?: boolean; className?: string }) {
  return (
    <Link to="/" aria-label="Gerardo Leyton, inicio" className={cn("inline-flex items-center", className)}>
      <img
        src={compact ? logoMarkAsset.url : logoAsset.url}
        alt="Gerardo Leyton · Educación para el Futuro"
        className={compact ? "size-10 object-contain" : "h-11 w-auto max-w-56 object-contain object-left"}
      />
    </Link>
  );
}
