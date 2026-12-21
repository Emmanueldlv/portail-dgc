"use client";

import { useRef, useState, type ChangeEvent, type KeyboardEvent } from "react";
import { Paperclip, Send, X } from "lucide-react";
import type { PieceJointeMessage } from "@/types/portal";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  detecterFormatDepuisNom,
  formaterTaille,
} from "@/lib/validations/documents";
import { pieceJointeMessageSchema } from "@/lib/validations/messagerie";

export function ZoneSaisie({
  onEnvoyer,
}: {
  onEnvoyer: (texte: string, pieceJointe?: PieceJointeMessage) => void;
}) {
  const [texte, setTexte] = useState("");
  const [pieceJointe, setPieceJointe] = useState<PieceJointeMessage | null>(
    null
  );
  const [erreurPJ, setErreurPJ] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  function handleSelectionFichier(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    const format = detecterFormatDepuisNom(file.name);
    if (!format) {
      setErreurPJ(
        "Format refusé. Seuls les fichiers PDF, Word (.doc/.docx) et Excel (.xls/.xlsx) sont acceptés."
      );
      setPieceJointe(null);
      e.target.value = "";
      return;
    }

    const parsed = pieceJointeMessageSchema.safeParse({
      nom: file.name,
      format,
      tailleOctets: file.size,
    });

    if (!parsed.success) {
      setErreurPJ(parsed.error.issues[0]?.message ?? "Fichier invalide.");
      setPieceJointe(null);
      e.target.value = "";
      return;
    }

    setErreurPJ(null);
    setPieceJointe({
      nom: file.name,
      format,
      taille: formaterTaille(file.size),
      tailleOctets: file.size,
    });
    e.target.value = "";
  }

  function soumettre() {
    if (!texte.trim() && !pieceJointe) return;
    // TODO: envoyer le message via Supabase Realtime / Server Action
    onEnvoyer(texte.trim() || "Pièce jointe envoyée.", pieceJointe ?? undefined);
    setTexte("");
    setPieceJointe(null);
    setErreurPJ(null);
  }

  function handleKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      soumettre();
    }
  }

  return (
    <div className="border-t border-[#DFE3E8] bg-white p-3 sm:p-4">
      {pieceJointe && (
        <div className="mb-2.5 flex items-center justify-between gap-2 rounded-lg border border-[#C7CCF6] bg-[#EEF0FF] px-3 py-2 text-xs text-[#0F172A]">
          <span className="truncate font-medium">
            {pieceJointe.nom} ({pieceJointe.format} · {pieceJointe.taille})
          </span>
          <button
            type="button"
            onClick={() => setPieceJointe(null)}
            aria-label="Retirer la pièce jointe"
            className="text-[#475569] hover:text-[#0F172A]"
          >
            <X className="size-3.5" aria-hidden="true" />
          </button>
        </div>
      )}

      {erreurPJ && (
        <p role="alert" className="mb-2 text-xs text-red-600">
          {erreurPJ}
        </p>
      )}

      <div className="flex items-end gap-2">
        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,.doc,.docx,.xls,.xlsx"
          onChange={handleSelectionFichier}
          className="sr-only"
        />

        <Button
          type="button"
          variant="outline"
          size="icon"
          onClick={() => fileInputRef.current?.click()}
          aria-label="Joindre un fichier (PDF, Word, Excel — 10 Mo max)"
          className="size-10 shrink-0 border-[#DFE3E8] text-[#475569] hover:text-[#3341C2]"
        >
          <Paperclip className="size-4" aria-hidden="true" />
        </Button>

        <Textarea
          rows={1}
          value={texte}
          onChange={(e) => setTexte(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Écrire un message... (Entrée pour envoyer, Maj+Entrée pour une ligne)"
          className="min-h-10 max-h-32 flex-1 resize-none border-[#DFE3E8] bg-[#F5F6F8] text-sm text-[#0F172A] placeholder:text-[#8492A6] focus-visible:border-[#3341C2] focus-visible:bg-white"
        />

        <Button
          type="button"
          onClick={soumettre}
          disabled={!texte.trim() && !pieceJointe}
          className="h-10 shrink-0 gap-1.5 bg-[#3341C2] px-4 text-sm font-medium text-white hover:bg-[#2935A1]"
        >
          <Send className="size-4" aria-hidden="true" />
          <span className="hidden sm:inline">Envoyer</span>
        </Button>
      </div>
    </div>
  );
}
