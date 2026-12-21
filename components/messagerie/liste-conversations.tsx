"use client";

import { Plus, Search, Users } from "lucide-react";
import type { Conversation } from "@/types/portal";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

function getInitiales(nom: string): string {
  return nom
    .split(" ")
    .filter(Boolean)
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function ListeConversations({
  conversations,
  conversationActiveId,
  recherche,
  onRechercheChange,
  onSelectConversation,
  onNouvelleConversation,
}: {
  conversations: Conversation[];
  conversationActiveId: string | null;
  recherche: string;
  onRechercheChange: (val: string) => void;
  onSelectConversation: (id: string) => void;
  onNouvelleConversation: () => void;
}) {
  return (
    <div className="flex h-full min-h-0 flex-col border-r border-[#DFE3E8] bg-white">
      <div className="space-y-3 border-b border-[#DFE3E8] p-3.5">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-sm font-semibold text-[#0F172A]">
            Conversations
          </h2>
          <Button
            type="button"
            size="sm"
            onClick={onNouvelleConversation}
            className="h-8 gap-1.5 bg-[#3341C2] px-2.5 text-xs font-medium text-white hover:bg-[#2935A1]"
          >
            <Plus className="size-3.5" aria-hidden="true" />
            <span>Nouvelle conversation</span>
          </Button>
        </div>

        <div className="relative">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-[#8492A6]"
            aria-hidden="true"
          />
          <Input
            type="search"
            aria-label="Rechercher une conversation ou un message"
            placeholder="Rechercher..."
            value={recherche}
            onChange={(e) => onRechercheChange(e.target.value)}
            className="h-9 border-[#DFE3E8] bg-[#F5F6F8] pl-9 text-sm text-[#0F172A] placeholder:text-[#8492A6] focus-visible:border-[#3341C2] focus-visible:bg-white"
          />
        </div>
      </div>

      <div className="flex-1 divide-y divide-[#DFE3E8] overflow-y-auto">
        {conversations.length === 0 ? (
          <p className="px-4 py-10 text-center text-xs text-[#8492A6]">
            Aucune conversation ne correspond à votre recherche.
          </p>
        ) : (
          conversations.map((conv) => {
            const actif = conv.id === conversationActiveId;
            return (
              <button
                key={conv.id}
                type="button"
                onClick={() => onSelectConversation(conv.id)}
                className={`flex w-full items-start gap-3 px-3.5 py-3 text-left transition-colors ${
                  actif
                    ? "bg-[#EEF0FF]"
                    : "hover:bg-[#F5F6F8]"
                }`}
              >
                <Avatar className="mt-0.5 size-10 shrink-0 border border-[#DFE3E8]">
                  <AvatarFallback
                    className={
                      actif
                        ? "bg-[#3341C2] text-xs font-semibold text-white"
                        : "bg-[#F5F6F8] text-xs font-semibold text-[#3341C2]"
                    }
                  >
                    {conv.type === "groupe" ? (
                      <Users className="size-4" aria-hidden="true" />
                    ) : (
                      getInitiales(conv.nom)
                    )}
                  </AvatarFallback>
                </Avatar>

                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="truncate text-sm font-semibold text-[#0F172A]">
                      {conv.nom}
                    </p>
                    <span className="shrink-0 text-[11px] text-[#8492A6]">
                      {conv.heureDernierMessage}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <p className="truncate text-xs text-[#475569]">
                      {conv.dernierMessage}
                    </p>
                    {conv.nonLus > 0 && (
                      <span className="inline-flex min-w-5 shrink-0 items-center justify-center rounded-full bg-[#3341C2] px-1.5 py-0.5 text-[10px] font-semibold text-white">
                        {conv.nonLus}
                      </span>
                    )}
                  </div>
                </div>
              </button>
            );
          })
        )}
      </div>
    </div>
  );
}
