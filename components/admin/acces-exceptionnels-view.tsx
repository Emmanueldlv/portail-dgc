"use client";

import { useState } from "react";
import { Info, Plus, ShieldCheck } from "lucide-react";
import type {
  Conversation,
  DossierAcces,
  Message,
  RoleUtilisateur,
} from "@/types/portal";
import { FormulaireAcces } from "@/components/admin/formulaire-acces";
import { TableauAcces } from "@/components/admin/tableau-acces";
import { VueLectureSeule } from "@/components/admin/vue-lecture-seule";
import { Button } from "@/components/ui/button";
import type { DossierAccesFormValues } from "@/lib/validations/messagerie";

export function AccesExceptionnelsView({
  initialDossiers,
  conversations,
  messagesByConv,
}: {
  initialDossiers: DossierAcces[];
  conversations: Conversation[];
  messagesByConv: Record<string, Message[]>;
}) {
  const [dossiers, setDossiers] = useState<DossierAcces[]>(initialDossiers);
  const [roleSimule, setRoleSimule] =
    useState<RoleUtilisateur>("Administrateur SI");
  const [modaleOuverte, setModaleOuverte] = useState(false);
  const [dossierConsulte, setDossierConsulte] = useState<DossierAcces | null>(
    null
  );
  const [logsSession, setLogsSession] = useState<string[]>([]);

  const nomUtilisateurSimule =
    roleSimule === "Direction" ? "Hélène Nzeng" : "Nadine Moussavou";

  function ajouterLog(action: string) {
    setLogsSession((prev) => [`${new Date().toLocaleTimeString("fr-FR")} — ${action}`, ...prev]);
  }

  function handleCreer(values: DossierAccesFormValues) {
    const conv = conversations.find((c) => c.id === values.conversationId);
    const numero = `AEX-${String(dossiers.length + 1).padStart(4, "0")}`;
    const nouveau: DossierAcces = {
      id: `aex-${Date.now()}`,
      numero,
      conversationId: values.conversationId,
      conversationNom: conv?.nom ?? "Conversation",
      motif: values.motif,
      referenceAutorisation: values.referenceAutorisation,
      justification: values.justification,
      demandeur: nomUtilisateurSimule,
      statut: "En attente",
      dateCreation: "À l'instant",
    };
    // TODO: vérifier le rôle admin côté serveur et écrire dans la table journal_actions
    setDossiers((prev) => [nouveau, ...prev]);
    ajouterLog(`Création ${numero} par ${nomUtilisateurSimule} (${values.motif})`);
  }

  function handleApprouver(id: string) {
    // TODO: vérifier côté serveur que role === 'direction' et validateur !== demandeur
    const expiration = new Date(Date.now() + 48 * 60 * 60 * 1000).toLocaleString(
      "fr-FR"
    );
    setDossiers((prev) =>
      prev.map((d) =>
        d.id === id
          ? {
              ...d,
              statut: "Approuvé",
              validateur: nomUtilisateurSimule,
              dateExpiration: expiration,
            }
          : d
      )
    );
    const cible = dossiers.find((d) => d.id === id);
    ajouterLog(
      `Approbation ${cible?.numero ?? id} par ${nomUtilisateurSimule} (expiration 48h)`
    );
  }

  function handleRefuser(id: string) {
    setDossiers((prev) =>
      prev.map((d) =>
        d.id === id
          ? { ...d, statut: "Refusé", validateur: nomUtilisateurSimule }
          : d
      )
    );
    const cible = dossiers.find((d) => d.id === id);
    ajouterLog(`Refus ${cible?.numero ?? id} par ${nomUtilisateurSimule}`);
  }

  function handleOuvrirLectureSeule(dossier: DossierAcces) {
    // TODO: vérifier l'expiration serveur et notifier les participants
    setDossierConsulte(dossier);
    ajouterLog(
      `Ouverture en lecture seule de ${dossier.numero} par ${nomUtilisateurSimule}`
    );
  }

  if (dossierConsulte) {
    return (
      <VueLectureSeule
        dossier={dossierConsulte}
        messages={messagesByConv[dossierConsulte.conversationId] ?? []}
        onFermer={() => setDossierConsulte(null)}
      />
    );
  }

  return (
    <div className="space-y-6">
      <section className="flex flex-col justify-between gap-4 rounded-xl border border-[#DFE3E8] bg-white p-4 shadow-xs sm:flex-row sm:items-center sm:p-6">
        <div className="min-w-0 space-y-1">
          <p className="text-xs font-semibold tracking-wide text-[#3341C2] uppercase">
            Conformité &amp; Litiges
          </p>
          <h1 className="break-words text-xl font-semibold tracking-tight text-[#0F172A] sm:text-2xl">
            Accès exceptionnels à la messagerie
          </h1>
          <p className="text-sm text-[#475569]">
            Procédure strictement encadrée : litige grave, accord écrit de la
            Direction et validation par une autre personne (durée 48h).
          </p>
        </div>

        {roleSimule === "Administrateur SI" && (
          <Button
            type="button"
            onClick={() => setModaleOuverte(true)}
            className="h-9 gap-2 bg-[#3341C2] px-4 text-sm font-medium text-white hover:bg-[#2935A1]"
          >
            <Plus className="size-4" aria-hidden="true" />
            <span>Nouvelle demande</span>
          </Button>
        )}
      </section>

      <div className="flex flex-col justify-between gap-3 rounded-xl border border-[#DFE3E8] bg-white px-4 py-3 text-xs text-[#475569] sm:flex-row sm:items-center">
        <div className="flex items-start gap-2 sm:items-center">
          <Info
            className="mt-0.5 size-4 shrink-0 text-[#3341C2] sm:mt-0"
            aria-hidden="true"
          />
          <p>
            Maquette UI sans contrôle serveur : basculez entre{" "}
            <strong>Administrateur SI</strong> et <strong>Direction</strong>{" "}
            pour tester la création et la validation croisée.
          </p>
        </div>

        <select
          aria-label="Rôle simulé"
          value={roleSimule}
          onChange={(e) => setRoleSimule(e.target.value as RoleUtilisateur)}
          className="h-9 rounded-lg border border-[#DFE3E8] bg-[#F5F6F8] px-2.5 text-xs font-medium text-[#0F172A] sm:h-8"
        >
          <option value="Administrateur SI">Administrateur SI</option>
          <option value="Direction">Direction</option>
        </select>
      </div>

      <TableauAcces
        dossiers={dossiers}
        roleSimule={roleSimule}
        nomUtilisateur={nomUtilisateurSimule}
        onApprouver={handleApprouver}
        onRefuser={handleRefuser}
        onOuvrirLectureSeule={handleOuvrirLectureSeule}
      />

      {logsSession.length > 0 && (
        <div className="space-y-2 rounded-xl border border-[#DFE3E8] bg-white p-4">
          <p className="flex items-center gap-1.5 text-xs font-semibold text-[#0F172A]">
            <ShieldCheck className="size-4 text-[#3341C2]" aria-hidden="true" />
            <span>Événements tracés dans la session (journal simulé)</span>
          </p>
          <ul className="space-y-1 text-xs text-[#475569]">
            {logsSession.map((log, i) => (
              <li key={i}>{log}</li>
            ))}
          </ul>
        </div>
      )}

      <FormulaireAcces
        open={modaleOuverte}
        onOpenChange={setModaleOuverte}
        conversations={conversations}
        onCreer={handleCreer}
      />
    </div>
  );
}
