"use client";

import { useMemo, useState } from "react";
import { Building2, Mail, MapPin, Phone, RotateCcw, Search, Users } from "lucide-react";
import type { AgentAnnuaire, RoleUtilisateur } from "@/types/portal";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const STYLE_ROLE: Record<RoleUtilisateur, string> = {
  Agent: "border-[#DFE3E8] bg-[#F5F6F8] text-[#475569]",
  "Responsable de service": "border-[#99F6E4] bg-[#F0FDFA] text-[#0F766E]",
  "Administrateur SI": "border-sky-200 bg-sky-50 text-sky-800",
  Direction: "border-[#C7CCF6] bg-[#EEF0FF] text-[#3341C2]",
};

export function AnnuaireView({
  agents,
  services,
}: {
  agents: AgentAnnuaire[];
  services: string[];
}) {
  const [recherche, setRecherche] = useState("");
  const [serviceFiltre, setServiceFiltre] = useState("Tous");

  const agentsFiltres = useMemo(() => {
    const q = recherche.trim().toLowerCase();
    return agents.filter((agent) => {
      if (serviceFiltre !== "Tous" && agent.service !== serviceFiltre) {
        return false;
      }
      if (!q) return true;
      return (
        agent.nomComplet.toLowerCase().includes(q) ||
        agent.poste.toLowerCase().includes(q) ||
        agent.service.toLowerCase().includes(q) ||
        agent.email.toLowerCase().includes(q)
      );
    });
  }, [agents, recherche, serviceFiltre]);

  const filtresActifs = recherche.trim() !== "" || serviceFiltre !== "Tous";

  function reinitialiser() {
    setRecherche("");
    setServiceFiltre("Tous");
  }

  return (
    <div className="space-y-6">
      <section className="flex flex-col justify-between gap-4 rounded-xl border border-[#DFE3E8] bg-white p-4 shadow-xs sm:flex-row sm:items-center sm:p-6">
        <div className="min-w-0 space-y-1">
          <p className="text-xs font-semibold tracking-wide text-[#0F766E] uppercase">
            Organisation interne
          </p>
          <h1 className="break-words text-xl font-semibold tracking-tight text-[#0F172A] sm:text-2xl">
            Annuaire des agents
          </h1>
          <p className="text-sm text-[#475569]">
            Fiches professionnelles alimentées automatiquement par les comptes
            actifs de la Direction Générale du Commerce.
          </p>
        </div>

        <div className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[#DFE3E8] bg-[#F5F6F8] px-3 py-1.5 text-xs font-medium text-[#0F172A]">
          <Users className="size-3.5 text-[#0F766E]" aria-hidden="true" />
          <span>
            {agentsFiltres.length} agent{agentsFiltres.length > 1 ? "s" : ""}
          </span>
        </div>
      </section>

      <section
        aria-label="Recherche et filtres de l'annuaire"
        className="flex flex-col gap-3 rounded-xl border border-[#DFE3E8] bg-white p-3.5 shadow-xs sm:p-4 lg:flex-row lg:items-center lg:justify-between"
      >
        <div className="relative w-full lg:max-w-sm">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-[#8492A6]"
            aria-hidden="true"
          />
          <Input
            type="search"
            aria-label="Rechercher un agent"
            placeholder="Nom, poste, service ou e-mail..."
            value={recherche}
            onChange={(e) => setRecherche(e.target.value)}
            className="h-10 border-[#DFE3E8] bg-[#F5F6F8] pl-9 text-sm text-[#0F172A] placeholder:text-[#8492A6] focus-visible:border-[#0F766E] focus-visible:bg-white sm:h-9"
          />
        </div>

        <div className="grid grid-cols-1 gap-2 sm:flex sm:flex-wrap sm:items-center">
          <select
            aria-label="Filtrer par service"
            value={serviceFiltre}
            onChange={(e) => setServiceFiltre(e.target.value)}
            className="h-10 w-full rounded-lg border border-[#DFE3E8] bg-white px-3 text-sm text-[#0F172A] focus:border-[#0F766E] focus:outline-none sm:h-9 sm:w-auto"
          >
            <option value="Tous">Tous les services</option>
            {services.map((service) => (
              <option key={service} value={service}>
                {service}
              </option>
            ))}
          </select>

          {filtresActifs && (
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={reinitialiser}
              className="h-10 w-full gap-1.5 border-[#DFE3E8] text-[#475569] sm:h-9 sm:w-auto"
            >
              <RotateCcw className="size-3.5" aria-hidden="true" />
              <span>Réinitialiser</span>
            </Button>
          )}
        </div>
      </section>

      {agentsFiltres.length === 0 ? (
        <Card className="rounded-xl border-[#DFE3E8] bg-white shadow-xs">
          <CardContent className="flex flex-col items-center justify-center px-6 py-12 text-center">
            <Users className="mb-3 size-8 text-[#8492A6]" aria-hidden="true" />
            <p className="text-sm font-semibold text-[#0F172A]">
              Aucun agent trouvé
            </p>
            <p className="mt-1 text-xs text-[#475569]">
              Essayez un autre nom ou sélectionnez un autre service.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {agentsFiltres.map((agent) => (
            <Card
              key={agent.id}
              className="flex min-w-0 flex-col rounded-xl border-[#DFE3E8] bg-white shadow-xs transition-colors hover:border-[#0F766E]/40"
            >
              <CardContent className="flex flex-1 flex-col justify-between gap-4 p-5">
                <div className="flex items-start gap-3.5">
                  <Avatar className="size-11 shrink-0 border border-[#DFE3E8]">
                    <AvatarFallback className="bg-[#F0FDFA] text-sm font-semibold text-[#0F766E]">
                      {agent.initiales}
                    </AvatarFallback>
                  </Avatar>
                  <div className="min-w-0 space-y-1">
                    <h2 className="break-words text-sm font-semibold text-[#0F172A]">
                      {agent.nomComplet}
                    </h2>
                    <p className="break-words text-xs text-[#475569]">
                      {agent.poste}
                    </p>
                    <span
                      className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-medium ${STYLE_ROLE[agent.role]}`}
                    >
                      {agent.role}
                    </span>
                  </div>
                </div>

                <div className="space-y-2 border-t border-[#DFE3E8] pt-3 text-xs text-[#475569]">
                  <p className="flex items-start gap-2">
                    <Building2
                      className="mt-0.5 size-3.5 shrink-0 text-[#8492A6]"
                      aria-hidden="true"
                    />
                    <span className="break-words">{agent.service}</span>
                  </p>
                  <p className="flex items-start gap-2">
                    <Mail
                      className="mt-0.5 size-3.5 shrink-0 text-[#8492A6]"
                      aria-hidden="true"
                    />
                    <a
                      href={`mailto:${agent.email}`}
                      className="break-all text-[#0F766E] hover:underline"
                    >
                      {agent.email}
                    </a>
                  </p>
                  <p className="flex items-center gap-2">
                    <Phone
                      className="size-3.5 shrink-0 text-[#8492A6]"
                      aria-hidden="true"
                    />
                    <span>{agent.telephone}</span>
                  </p>
                  <p className="flex items-start gap-2">
                    <MapPin
                      className="mt-0.5 size-3.5 shrink-0 text-[#8492A6]"
                      aria-hidden="true"
                    />
                    <span className="break-words">{agent.bureau}</span>
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
