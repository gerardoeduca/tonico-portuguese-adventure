import { Star } from "lucide-react";
import { starsFromScore } from "@/lib/grades";
import { cn } from "@/lib/utils";

export function StarRow({ score, large = false }: { score: number; large?: boolean }) {
  const stars = starsFromScore(score);
  return <span className="inline-flex items-center gap-1" aria-label={`${stars} de 5 estrellas`}>{Array.from({ length: 5 }, (_, index) => <Star key={index} className={cn("size-4 text-muted", large && "size-7", index < stars && "fill-sun text-sun")} />)}</span>;
}
