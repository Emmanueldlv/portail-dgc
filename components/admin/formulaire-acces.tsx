"use client";

import { useState, type FormEvent } from "react";
import type { Conversation, MotifAccesExceptionnel } from "@/types/portal";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  dossierAccesSchema,
  MOTIFS_ACCES_EXCEPTIONNEL,
  type DossierAccesFormValues,
} from "@/lib/validations/messagerie";

export function FormulaireAcces({
  open,
  onOpenChange,
  conversations,
  onCreer,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  conversations: Conversation[];
  onCreer: (values: DossierAccesFormValues) => void;
}) {
  const [conversationId, setConversationId] = useState(
    conversations[0]?.id ?? ""
  );
  const [motif, setMotif] = useState<MotifAccesExceptionnel>("Litige grave");
  const [referenceAutorisation, setReferenceAutorisation] = useState("");
  const [autorisationJointe, setAutorisationJointe] = useState(false);
  const [justification, setJustification] = useState("");
  const [erreur, setErreur] = useState<string | null>(null);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const parsed = dossierAccesSchema.safeParse({
      conversationId,
      motif,
      referenceAutorisation,
      autorisationJointe,
      justification,
    });
    if (!parsed.success) {
      setErreur(parsed.error.issues[0]?.message ?? "Formulaire invalide.");
      return;
    }

    onCreer(parsed.data);
    setReferenceAutorisation("");
    setAutorisationJointe(false);
    setJustification("");
    setErreur(null);
    onOpenChange(false);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="border-[#DFE3E8] bg-white sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="text-[#0F172A]">
            Demande d&apos;accès exceptionnel
          </DialogTitle>
          <DialogDescription className="text-[#475569]">
            Soumise à la validation écrite d&apos;une autre personne (rôle
            Direction). Durée limitée à 48 heures.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="aex-conv">Conversation visée</Label>
            <select
              id="aex-conv"
              value={conversationId}
              onChange={(e) => setConversationId(e.target.value)}
              className="h-9 w-full rounded-lg border border-[#DFE3E8] bg-white px-2.5 text-sm text-[#0F172A]"
            >
              {conversations.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.nom}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="aex-motif">Motif</Label>
              <select
                id="aex-motif"
                value={motif}
                onChange={(e) =>
                  setMotif(e.target.value as MotifAccesExceptionnel)
                }
                className="h-9 w-full rounded-lg border border-[#DFE3E8] bg-white px-2.5 text-sm text-[#0F172A]"
              >
                {MOTIFS_ACCES_EXCEPTIONNEL.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="aex-ref">Réf. autorisation écrite</Label>
              <Input
                id="aex-ref"
                placeholder="DIR-DGC/2026/..."
                value={referenceAutorisation}
                onChange={(e) => setReferenceAutorisation(e.target.value)}
                className="border-[#DFE3E8]"
              />
            </div>
          </div>

          <label className="flex cursor-pointer items-center gap-2.5 text-xs text-[#0F172A]">
            <input
              type="checkbox"
              checked={autorisationJointe}
              onChange={(e) => setAutorisationJointe(e.target.checked)}
              className="size-4 rounded border-[#DFE3E8] accent-[#3341C2]"
            />
            <span>Autorisation écrite de la Direction jointe</span>
          </label>

          <div className="space-y-1.5">
            <Label htmlFor="aex-justif">
              Texte justificatif (50 caractères minimum)
            </Label>
            <Textarea
              id="aex-justif"
              rows={4}
              value={justification}
              onChange={(e) => setJustification(e.target.value)}
              placeholder="Décrivez précisément le litige ou l'enquête motivant cette demande..."
              className="border-[#DFE3E8]"
            />
          </div>

          {erreur && (
            <p role="alert" className="text-xs text-red-600">
              {erreur}
            </p>
          )}

          <DialogFooter className="gap-2 sm:justify-end">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="border-[#DFE3E8]"
            >
              Annuler
            </Button>
            <Button
              type="submit"
              className="bg-[#3341C2] text-white hover:bg-[#2935A1]"
            >
              Soumettre le dossier
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
