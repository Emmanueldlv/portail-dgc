"use client";

import { ArrowLeft, Users } from "lucide-react";
import type { Conversation, Message, PieceJointeMessage } from "@/types/portal";
import { BulleMessage } from "@/components/messagerie/bulle-message";
import { ZoneSaisie } from "@/components/messagerie/zone-saisie";
import { Button } from "@/components/ui/button";

export function FenetreDiscussion({
  conversation,
  messages,
  utilisateurId,
  onRetourListe,
  onEnvoyerMessage,
  onSupprimerMessage,
}: {
  conversation: Conversation;
  messages: Message[];
  utilisateurId: string;
  onRetourListe: () => void;
  onEnvoyerMessage: (texte: string, pieceJointe?: PieceJointeMessage) => void;
  onSupprimerMessage: (messageId: string) => void;
}) {
  return (
    <div className="flex h-full min-h-0 flex-col bg-[#F5F6F8]/60">
      <header className="flex items-center justify-between gap-3 border-b border-[#DFE3E8] bg-white px-4 py-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            onClick={onRetourListe}
            aria-label="Retour à la liste des conversations"
            className="shrink-0 md:hidden"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
          </Button>
          <div className="min-w-0">
            <h2 className="truncate text-sm font-semibold text-[#0F172A]">
              {conversation.nom}
            </h2>
            <p className="flex items-center gap-1.5 text-xs text-[#8492A6]">
              {conversation.type === "groupe" ? (
                <>
                  <Users className="size-3.5" aria-hidden="true" />
                  <span>{conversation.participants.length} membres</span>
                </>
              ) : (
                <span>Conversation directe</span>
              )}
              {conversation.referenceDemande && (
                <span className="rounded bg-[#EEF0FF] px-1.5 py-0.5 font-mono text-[10px] font-medium text-[#3341C2]">
                  {conversation.referenceDemande}
                </span>
              )}
            </p>
          </div>
        </div>
        {/* TODO: indicateur en direct « écrit… » via Supabase Realtime */}
      </header>

      <div className="flex-1 space-y-4 overflow-y-auto p-4">
        {messages.map((msg, index) => {
          const afficherSeparateur =
            index === 0 || msg.jour !== messages[index - 1]?.jour;

          return (
            <div key={msg.id} className="space-y-3">
              {afficherSeparateur && (
                <div className="flex justify-center">
                  <span className="rounded-full border border-[#DFE3E8] bg-white px-3 py-0.5 text-[11px] font-medium text-[#8492A6]">
                    {msg.jour}
                  </span>
                </div>
              )}
              <BulleMessage
                message={msg}
                estMoi={msg.auteurId === utilisateurId}
                estGroupe={conversation.type === "groupe"}
                onSupprimer={onSupprimerMessage}
              />
            </div>
          );
        })}
      </div>

      <ZoneSaisie onEnvoyer={onEnvoyerMessage} />
    </div>
  );
}
