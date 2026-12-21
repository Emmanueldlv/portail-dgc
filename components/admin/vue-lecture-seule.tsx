"use client";

import { ArrowLeft, ShieldAlert } from "lucide-react";
import type { DossierAcces, Message } from "@/types/portal";
import { BulleMessage } from "@/components/messagerie/bulle-message";
import { Button } from "@/components/ui/button";

export function VueLectureSeule({
  dossier,
  messages,
  onFermer,
}: {
  dossier: DossierAcces;
  messages: Message[];
  onFermer: () => void;
}) {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-xs text-amber-900">
        <div className="flex items-center gap-2">
          <ShieldAlert className="size-4 shrink-0" aria-hidden="true" />
          <span className="font-semibold">
            Accès exceptionnel {dossier.numero}, expire le{" "}
            {dossier.dateExpiration ?? "48h après approbation"} — Lecture seule.
          </span>
        </div>
        <Button
          type="button"
          variant="outline"
          size="xs"
          onClick={onFermer}
          className="h-7 gap-1 border-amber-300 bg-white text-amber-900"
        >
          <ArrowLeft className="size-3" />
          <span>Retour aux dossiers</span>
        </Button>
      </div>

      <div className="space-y-4 rounded-xl border border-[#DFE3E8] bg-white p-5 shadow-xs">
        <div className="border-b border-[#DFE3E8] pb-3">
          <h2 className="text-base font-semibold text-[#0F172A]">
            {dossier.conversationNom}
          </h2>
          <p className="text-xs text-[#8492A6]">
            Motif : {dossier.motif} · Réf. écrite :{" "}
            {dossier.referenceAutorisation} · Aucune action de modification,
            suppression, réponse ou export n&apos;est disponible.
          </p>
        </div>

        <div className="space-y-4">
          {messages.map((msg) => (
            <BulleMessage
              key={msg.id}
              message={msg}
              estMoi={false}
              estGroupe={true}
              lectureSeule={true}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
