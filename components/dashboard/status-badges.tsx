import { Lock } from "lucide-react";
import type { NiveauAcces, StatutDemande } from "@/types/portal";
import { cn } from "@/lib/utils";

const STYLE_ACCES: Record<NiveauAcces, string> = {
  Tous: "border-[#DFE3E8] bg-[#F5F6F8] text-[#475569]",
  Service: "border-[#99F6E4] bg-[#F0FDFA] text-[#0F766E]",
  Restreint: "border-amber-200 bg-amber-50 text-amber-800",
};

const STYLE_STATUT_DEMANDE: Record<StatutDemande, string> = {
  Nouvelle: "border-slate-200 bg-slate-100 text-[#475569]",
  "Prise en charge": "border-sky-200 bg-sky-50 text-sky-800",
  "En cours": "border-[#99F6E4] bg-[#F0FDFA] text-[#0F766E]",
  Terminée: "border-emerald-200 bg-emerald-50 text-emerald-800",
};

export function AccessBadge({
  acces,
  className,
}: {
  acces: NiveauAcces;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-medium",
        STYLE_ACCES[acces],
        className
      )}
    >
      {acces === "Restreint" && <Lock className="size-3" aria-hidden="true" />}
      <span>{acces}</span>
    </span>
  );
}

export function RequestStatusBadge({
  statut,
  className,
}: {
  statut: StatutDemande;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium whitespace-nowrap",
        STYLE_STATUT_DEMANDE[statut],
        className
      )}
    >
      {statut}
    </span>
  );
}
