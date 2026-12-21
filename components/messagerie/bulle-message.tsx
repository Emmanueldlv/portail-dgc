"use client";

import { Download, FileSpreadsheet, FileText, Trash2 } from "lucide-react";
import type { Message } from "@/types/portal";
import { Button } from "@/components/ui/button";

export function BulleMessage({
  message,
  estMoi,
  estGroupe,
  onSupprimer,
  lectureSeule = false,
}: {
  message: Message;
  estMoi: boolean;
  estGroupe: boolean;
  onSupprimer?: (id: string) => void;
  lectureSeule?: boolean;
}) {
  const IconePJ =
    message.pieceJointe?.format === "Excel" ? FileSpreadsheet : FileText;

  return (
    <div
      className={`group flex flex-col gap-1 ${
        estMoi ? "items-end" : "items-start"
      }`}
    >
      {estGroupe && !estMoi && (
        <span className="px-1 text-[11px] font-medium text-[#475569]">
          {message.auteurNom}
        </span>
      )}

      <div className="flex max-w-[85%] items-start gap-1.5 sm:max-w-[75%]">
        {!lectureSeule && estMoi && !message.supprime && onSupprimer && (
          <Button
            type="button"
            variant="ghost"
            size="icon-xs"
            onClick={() => onSupprimer(message.id)}
            aria-label="Supprimer mon message"
            className="mt-1 opacity-70 transition-opacity hover:text-red-600 sm:opacity-0 sm:group-hover:opacity-100"
          >
            <Trash2 className="size-3.5" aria-hidden="true" />
          </Button>
        )}

        <div
          className={`space-y-2 rounded-xl px-3.5 py-2.5 text-sm leading-relaxed ${
            message.supprime
              ? "border border-[#DFE3E8] bg-[#F5F6F8] italic text-[#8492A6]"
              : estMoi
                ? "bg-[#EEF0FF] text-[#0F172A] border border-[#C7CCF6]"
                : "border border-[#DFE3E8] bg-white text-[#0F172A]"
          }`}
        >
          <p className="break-words whitespace-pre-line">
            {message.supprime ? "Message supprimé" : message.texte}
          </p>

          {!message.supprime && message.pieceJointe && (
            <div className="flex items-center gap-2.5 rounded-lg border border-[#DFE3E8] bg-white p-2.5">
              <div className="flex size-8 shrink-0 items-center justify-center rounded-md bg-[#EEF0FF] text-[#3341C2]">
                <IconePJ className="size-4" aria-hidden="true" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="break-words text-xs font-medium text-[#0F172A]">
                  {message.pieceJointe.nom}
                </p>
                <p className="text-[11px] text-[#8492A6]">
                  {message.pieceJointe.format} · {message.pieceJointe.taille}
                </p>
              </div>
              {!lectureSeule && (
                <Button
                  type="button"
                  variant="outline"
                  size="xs"
                  className="shrink-0 gap-1 border-[#DFE3E8] text-[#3341C2]"
                  title="Téléchargement simulé"
                >
                  <Download className="size-3" aria-hidden="true" />
                  <span className="hidden sm:inline">Télécharger</span>
                </Button>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="flex items-center gap-1.5 px-1 text-[11px] text-[#8492A6]">
        <span>{message.date}</span>
        {estMoi && !message.supprime && (
          <span>· {message.statut === "lu" ? "Lu" : "Envoyé"}</span>
        )}
      </div>
    </div>
  );
}
