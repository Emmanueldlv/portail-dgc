import { FolderOpen, Newspaper, Ticket, Users } from "lucide-react";
import type { StatistiqueAccueil } from "@/types/portal";
import { Card, CardContent } from "@/components/ui/card";

const ICONES_STAT = {
  newspaper: Newspaper,
  folder: FolderOpen,
  ticket: Ticket,
  users: Users,
} as const;

export function StatCards({
  statistiques,
}: {
  statistiques: StatistiqueAccueil[];
}) {
  return (
    <section
      aria-label="Indicateurs clés"
      className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
    >
      {statistiques.map((stat) => {
        const Icone = ICONES_STAT[stat.icone];
        return (
          <Card
            key={stat.id}
            className="rounded-xl border-[#DFE3E8] bg-white shadow-xs"
          >
            <CardContent className="flex items-start justify-between gap-4 p-5">
              <div className="space-y-1.5">
                <p className="text-xs font-medium text-[#475569]">
                  {stat.libelle}
                </p>
                <p className="text-2xl font-semibold tracking-tight text-[#0F172A] tabular-nums">
                  {stat.valeur}
                </p>
                <p className="text-xs text-[#8492A6]">{stat.precision}</p>
              </div>
              <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-[#F0FDFA] text-[#0F766E]">
                <Icone className="size-5" aria-hidden="true" />
              </div>
            </CardContent>
          </Card>
        );
      })}
    </section>
  );
}
