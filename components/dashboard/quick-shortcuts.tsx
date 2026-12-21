import Link from "next/link";
import { FilePlus2, Newspaper, TicketPlus, Users } from "lucide-react";
import type { RaccourciModule } from "@/types/portal";

const ICONES_RACCOURCI = {
  "file-plus": FilePlus2,
  "ticket-plus": TicketPlus,
  users: Users,
  newspaper: Newspaper,
} as const;

export function QuickShortcuts({
  raccourcis,
}: {
  raccourcis: RaccourciModule[];
}) {
  return (
    <section aria-labelledby="titre-raccourcis" className="space-y-3">
      <div className="flex items-center justify-between">
        <h2
          id="titre-raccourcis"
          className="text-sm font-semibold text-[#0F172A]"
        >
          Raccourcis rapides
        </h2>
        <span className="text-xs text-[#8492A6]">
          Accès direct aux fonctionnalités
        </span>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {raccourcis.map((item) => {
          const Icone = ICONES_RACCOURCI[item.icone];
          const contenu = (
            <>
              <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-[#F0FDFA] text-[#0F766E]">
                <Icone className="size-4.5" aria-hidden="true" />
              </div>
              <div className="min-w-0 space-y-0.5">
                <p className="break-words text-sm font-medium text-[#0F172A]">
                  {item.titre}
                </p>
                <p className="text-xs leading-relaxed text-[#475569]">
                  {item.description}
                </p>
              </div>
            </>
          );

          if (item.module === "Actualités") {
            return (
              <Link
                key={item.id}
                href="/actualites"
                className="flex items-start gap-3 rounded-xl border border-[#DFE3E8] bg-white p-4 shadow-xs transition-colors hover:border-[#0F766E]"
              >
                {contenu}
              </Link>
            );
          }

          if (item.module === "Documents") {
            return (
              <Link
                key={item.id}
                href="/documents"
                className="flex items-start gap-3 rounded-xl border border-[#DFE3E8] bg-white p-4 shadow-xs transition-colors hover:border-[#0F766E]"
              >
                {contenu}
              </Link>
            );
          }

          if (item.module === "Annuaire") {
            return (
              <Link
                key={item.id}
                href="/annuaire"
                className="flex items-start gap-3 rounded-xl border border-[#DFE3E8] bg-white p-4 shadow-xs transition-colors hover:border-[#0F766E]"
              >
                {contenu}
              </Link>
            );
          }

          if (item.module === "Demandes internes") {
            return (
              <Link
                key={item.id}
                href="/demandes"
                className="flex items-start gap-3 rounded-xl border border-[#DFE3E8] bg-white p-4 shadow-xs transition-colors hover:border-[#0F766E]"
              >
                {contenu}
              </Link>
            );
          }

          return (
            <div
              key={item.id}
              title={`Module ${item.module} prévu à l'étape suivante`}
              className="flex items-start gap-3 rounded-xl border border-[#DFE3E8] bg-white p-4 shadow-xs opacity-90"
            >
              {contenu}
            </div>
          );
        })}
      </div>
    </section>
  );
}
