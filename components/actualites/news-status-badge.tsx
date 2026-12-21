import type { CategorieActualite, StatutActualite } from "@/types/portal";
import { cn } from "@/lib/utils";

const STYLE_STATUT_ACTUALITE: Record<StatutActualite, string> = {
  Brouillon: "border-amber-200 bg-amber-50 text-amber-800",
  Publié: "border-[#99F6E4] bg-[#F0FDFA] text-[#0F766E]",
  Archivé: "border-slate-200 bg-slate-100 text-[#475569]",
};

export function NewsStatusBadge({
  statut,
  className,
}: {
  statut: StatutActualite;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium whitespace-nowrap",
        STYLE_STATUT_ACTUALITE[statut],
        className
      )}
    >
      {statut}
    </span>
  );
}

export function NewsCategoryBadge({
  categorie,
  className,
}: {
  categorie: CategorieActualite;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-[#DFE3E8] bg-[#F5F6F8] px-2.5 py-0.5 text-[11px] font-medium text-[#0F172A] whitespace-nowrap",
        className
      )}
    >
      {categorie}
    </span>
  );
}
