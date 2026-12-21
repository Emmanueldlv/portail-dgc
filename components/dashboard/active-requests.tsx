import type { DemandeApercu } from "@/types/portal";
import { RequestStatusBadge } from "@/components/dashboard/status-badges";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function ActiveRequests({
  demandes,
}: {
  demandes: DemandeApercu[];
}) {
  return (
    <Card className="rounded-xl border-[#DFE3E8] bg-white shadow-xs">
      <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-2 border-b border-[#DFE3E8] px-4 py-4 sm:px-5">
        <div className="space-y-0.5">
          <CardTitle className="text-base font-semibold text-[#0F172A]">
            Mes demandes internes en cours
          </CardTitle>
          <p className="text-xs text-[#8492A6]">
            Suivi en temps réel avec le service informatique
          </p>
        </div>
        <span className="rounded-full bg-[#F0FDFA] px-2.5 py-1 text-xs font-medium text-[#0F766E]">
          {demandes.length} actives
        </span>
      </CardHeader>

      <CardContent className="divide-y divide-[#DFE3E8] p-0">
        {demandes.map((demande) => (
          <div key={demande.id} className="space-y-2 px-5 py-4">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-xs font-semibold text-[#0F766E]">
                {demande.numero}
              </span>
              <RequestStatusBadge statut={demande.statut} />
            </div>

            <p className="text-sm font-medium leading-snug text-[#0F172A]">
              {demande.objet}
            </p>

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#475569]">
              <span>{demande.categorie}</span>
              <span className="text-[11px] text-[#8492A6]">
                Créée le {demande.dateCreation}
              </span>
            </div>

            <p className="rounded-md bg-[#F5F6F8] px-2.5 py-1.5 text-[11px] text-[#475569]">
              {demande.derniereMaj}
            </p>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
