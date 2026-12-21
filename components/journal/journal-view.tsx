"use client";

import { useMemo, useState } from "react";
import { Download, ScrollText, Search } from "lucide-react";
import type { EntreeJournal, TypeActionJournal } from "@/types/portal";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const TYPES_ACTION: ("Tous" | TypeActionJournal)[] = [
  "Tous",
  "Connexion",
  "Publication",
  "Téléversement",
  "Demande",
  "Désactivation",
];

export function JournalView({ entrees }: { entrees: EntreeJournal[] }) {
  const [recherche, setRecherche] = useState("");
  const [filtreType, setFiltreType] = useState<"Tous" | TypeActionJournal>(
    "Tous"
  );

  const entreesFiltrees = useMemo(() => {
    const q = recherche.trim().toLowerCase();
    return entrees.filter((e) => {
      if (filtreType !== "Tous" && e.type !== filtreType) return false;
      if (!q) return true;
      return (
        e.utilisateur.toLowerCase().includes(q) ||
        e.action.toLowerCase().includes(q) ||
        e.cible.toLowerCase().includes(q)
      );
    });
  }, [entrees, recherche, filtreType]);

  function exporterCSV() {
    const enTete = ["Horodatage", "Utilisateur", "Rôle", "Type", "Action", "Cible"];
    const lignes = entreesFiltrees.map((e) =>
      [e.horodatage, e.utilisateur, e.role, e.type, e.action, e.cible]
        .map((val) => `"${val.replace(/"/g, '""')}"`)
        .join(";")
    );
    const csv = [enTete.join(";"), ...lignes].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "journal-actions-portail-dgc.csv";
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-6">
      <section className="flex flex-col justify-between gap-4 rounded-xl border border-[#DFE3E8] bg-white p-4 shadow-xs sm:flex-row sm:items-center sm:p-6">
        <div className="min-w-0 space-y-1">
          <p className="text-xs font-semibold tracking-wide text-[#0F766E] uppercase">
            Traçabilité &amp; Audit
          </p>
          <h1 className="break-words text-xl font-semibold tracking-tight text-[#0F172A] sm:text-2xl">
            Journal des actions
          </h1>
          <p className="text-sm text-[#475569]">
            Historique en lecture seule des connexions, publications,
            téléversements, demandes et désactivations.
          </p>
        </div>

        <Button
          type="button"
          variant="outline"
          onClick={exporterCSV}
          className="h-9 gap-2 border-[#DFE3E8] bg-white text-[#0F172A] hover:bg-[#F5F6F8]"
        >
          <Download className="size-4 text-[#0F766E]" aria-hidden="true" />
          <span>Exporter en CSV</span>
        </Button>
      </section>

      <Card className="rounded-xl border-[#DFE3E8] bg-white shadow-xs">
        <CardHeader className="flex flex-col gap-3 border-b border-[#DFE3E8] p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
          <CardTitle className="flex items-center gap-2 text-base font-semibold text-[#0F172A]">
            <ScrollText className="size-4 text-[#0F766E]" aria-hidden="true" />
            <span>Événements ({entreesFiltrees.length})</span>
          </CardTitle>

          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <div className="relative w-full sm:w-64">
              <Search
                className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-[#8492A6]"
                aria-hidden="true"
              />
              <Input
                type="search"
                aria-label="Rechercher dans le journal"
                placeholder="Utilisateur, action, cible..."
                value={recherche}
                onChange={(e) => setRecherche(e.target.value)}
                className="h-9 border-[#DFE3E8] bg-[#F5F6F8] pl-9 text-sm"
              />
            </div>

            <select
              aria-label="Filtrer par type d'action"
              value={filtreType}
              onChange={(e) =>
                setFiltreType(e.target.value as "Tous" | TypeActionJournal)
              }
              className="h-9 rounded-lg border border-[#DFE3E8] bg-white px-2.5 text-sm text-[#0F172A]"
            >
              {TYPES_ACTION.map((t) => (
                <option key={t} value={t}>
                  {t === "Tous" ? "Tous les types" : t}
                </option>
              ))}
            </select>
          </div>
        </CardHeader>

        <CardContent className="divide-y divide-[#DFE3E8] p-0">
          {entreesFiltrees.length === 0 ? (
            <p className="px-5 py-10 text-center text-sm text-[#8492A6]">
              Aucune entrée ne correspond à votre filtre.
            </p>
          ) : (
            entreesFiltrees.map((entree) => (
              <div
                key={entree.id}
                className="flex flex-col justify-between gap-2 px-4 py-3.5 sm:px-5 md:flex-row md:items-center"
              >
                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full border border-[#DFE3E8] bg-[#F5F6F8] px-2 py-0.5 text-[11px] font-medium text-[#0F766E]">
                      {entree.type}
                    </span>
                    <span className="text-sm font-medium text-[#0F172A]">
                      {entree.action}
                    </span>
                  </div>
                  <p className="break-words text-xs text-[#475569]">
                    {entree.utilisateur} ({entree.role}) · Cible :{" "}
                    <span className="font-medium text-[#0F172A]">
                      {entree.cible}
                    </span>
                  </p>
                </div>

                <time className="shrink-0 text-xs text-[#8492A6]">
                  {entree.horodatage}
                </time>
              </div>
            ))
          )}
        </CardContent>
      </Card>
    </div>
  );
}
