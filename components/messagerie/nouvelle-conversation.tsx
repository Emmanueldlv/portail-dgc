"use client";

import { useState, type FormEvent } from "react";
import type { AgentAnnuaire } from "@/types/portal";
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

export function NouvelleConversation({
  open,
  onOpenChange,
  agents,
  onCreer,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  agents: AgentAnnuaire[];
  onCreer: (payload: {
    type: "directe" | "groupe";
    nom: string;
    participantsIds: string[];
  }) => void;
}) {
  const [type, setType] = useState<"directe" | "groupe">("directe");
  const [nomGroupe, setNomGroupe] = useState("");
  const [selection, setSelection] = useState<string[]>([]);
  const [erreur, setErreur] = useState<string | null>(null);

  function toggleAgent(id: string) {
    if (type === "directe") {
      setSelection([id]);
      return;
    }
    setSelection((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (selection.length === 0) {
      setErreur("Veuillez sélectionner au moins un agent.");
      return;
    }
    if (type === "groupe" && nomGroupe.trim().length < 3) {
      setErreur("Veuillez saisir un nom de groupe (3 caractères minimum).");
      return;
    }

    const agentDirect = agents.find((a) => a.id === selection[0]);
    onCreer({
      type,
      nom:
        type === "groupe"
          ? nomGroupe.trim()
          : agentDirect?.nomComplet ?? "Conversation",
      participantsIds: selection,
    });
    setSelection([]);
    setNomGroupe("");
    setErreur(null);
    onOpenChange(false);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="border-[#DFE3E8] bg-white sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-[#0F172A]">
            Nouvelle conversation
          </DialogTitle>
          <DialogDescription className="text-[#475569]">
            Échangez avec un agent ou créez un groupe interne à partir de
            l&apos;annuaire.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => {
                setType("directe");
                setSelection((prev) => prev.slice(0, 1));
              }}
              className={`rounded-lg border py-2 text-xs font-medium transition-colors ${
                type === "directe"
                  ? "border-[#3341C2] bg-[#EEF0FF] text-[#3341C2]"
                  : "border-[#DFE3E8] text-[#475569]"
              }`}
            >
              Message direct
            </button>
            <button
              type="button"
              onClick={() => setType("groupe")}
              className={`rounded-lg border py-2 text-xs font-medium transition-colors ${
                type === "groupe"
                  ? "border-[#3341C2] bg-[#EEF0FF] text-[#3341C2]"
                  : "border-[#DFE3E8] text-[#475569]"
              }`}
            >
              Groupe
            </button>
          </div>

          {type === "groupe" && (
            <div className="space-y-1.5">
              <Label htmlFor="nom-groupe">Nom du groupe</Label>
              <Input
                id="nom-groupe"
                placeholder="Ex. Cellule Statistiques 2027"
                value={nomGroupe}
                onChange={(e) => setNomGroupe(e.target.value)}
                className="border-[#DFE3E8]"
              />
            </div>
          )}

          <div className="max-h-56 space-y-1.5 overflow-y-auto rounded-lg border border-[#DFE3E8] p-2">
            {agents.map((agent) => {
              const choisi = selection.includes(agent.id);
              return (
                <button
                  key={agent.id}
                  type="button"
                  onClick={() => toggleAgent(agent.id)}
                  className={`flex w-full items-center justify-between rounded-md px-2.5 py-2 text-left text-xs transition-colors ${
                    choisi
                      ? "bg-[#EEF0FF] text-[#3341C2]"
                      : "hover:bg-[#F5F6F8] text-[#0F172A]"
                  }`}
                >
                  <div>
                    <p className="font-medium">{agent.nomComplet}</p>
                    <p className="text-[11px] text-[#8492A6]">{agent.service}</p>
                  </div>
                  <span className="text-[11px] font-semibold">
                    {choisi ? "Sélectionné" : ""}
                  </span>
                </button>
              );
            })}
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
              Démarrer
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
