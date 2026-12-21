import { Pin } from "lucide-react";
import type { ActualiteApercu } from "@/types/portal";
import { AccessBadge } from "@/components/dashboard/status-badges";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function PinnedNews({
  actualites,
}: {
  actualites: ActualiteApercu[];
}) {
  return (
    <Card className="rounded-xl border-[#DFE3E8] bg-white shadow-xs">
      <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-2 border-b border-[#DFE3E8] px-4 py-4 sm:px-5">
        <div className="space-y-0.5">
          <CardTitle className="text-base font-semibold text-[#0F172A]">
            Dernières actualités
          </CardTitle>
          <p className="text-xs text-[#8492A6]">
            Notes de service et informations officielles
          </p>
        </div>
        <span className="rounded-full bg-[#F5F6F8] px-2.5 py-1 text-xs font-medium text-[#475569]">
          {actualites.length} publications
        </span>
      </CardHeader>

      <CardContent className="divide-y divide-[#DFE3E8] p-0">
        {actualites.map((actu) => (
          <article key={actu.id} className="space-y-2 px-5 py-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center rounded-full border border-[#DFE3E8] bg-[#F5F6F8] px-2.5 py-0.5 text-[11px] font-medium text-[#0F172A]">
                  {actu.categorie}
                </span>
                <AccessBadge acces={actu.acces} />
                {actu.epinglee && (
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#0F766E]">
                    <Pin className="size-3" aria-hidden="true" />
                    Épinglée
                  </span>
                )}
              </div>
              <time className="text-xs text-[#8492A6]">
                {actu.datePublication}
              </time>
            </div>

            <h3 className="text-sm font-semibold leading-snug text-[#0F172A]">
              {actu.titre}
            </h3>
            <p className="text-xs leading-relaxed text-[#475569]">
              {actu.resume}
            </p>
            <p className="text-[11px] text-[#8492A6]">
              Publié par {actu.auteur}
              {actu.serviceCible ? ` · ${actu.serviceCible}` : ""}
            </p>
          </article>
        ))}
      </CardContent>
    </Card>
  );
}
