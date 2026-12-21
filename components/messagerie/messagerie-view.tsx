"use client";

import { useMemo, useState } from "react";
import { ShieldAlert } from "lucide-react";
import type {
  AgentAnnuaire,
  Conversation,
  Message,
  PieceJointeMessage,
  UtilisateurCourant,
} from "@/types/portal";
import { CharteMessagerie } from "@/components/messagerie/charte-messagerie";
import { FenetreDiscussion } from "@/components/messagerie/fenetre-discussion";
import { ListeConversations } from "@/components/messagerie/liste-conversations";
import { NouvelleConversation } from "@/components/messagerie/nouvelle-conversation";

export function MessagerieView({
  initialConversations,
  initialMessagesByConv,
  agents,
  utilisateur,
}: {
  initialConversations: Conversation[];
  initialMessagesByConv: Record<string, Message[]>;
  agents: AgentAnnuaire[];
  utilisateur: UtilisateurCourant;
}) {
  const [conversations, setConversations] =
    useState<Conversation[]>(initialConversations);
  const [messagesByConv, setMessagesByConv] = useState<
    Record<string, Message[]>
  >(initialMessagesByConv);
  const [conversationActiveId, setConversationActiveId] = useState<
    string | null
  >(initialConversations[0]?.id ?? null);
  const [vueMobileDiscussion, setVueMobileDiscussion] = useState(false);
  const [recherche, setRecherche] = useState("");
  const [modaleNouvelleOuverte, setModaleNouvelleOuverte] = useState(false);
  const [charteOuverte, setCharteOuverte] = useState(true);

  const conversationsFiltrees = useMemo(() => {
    const q = recherche.trim().toLowerCase();
    if (!q) return conversations;
    return conversations.filter((conv) => {
      if (conv.nom.toLowerCase().includes(q)) return true;
      const msgs = messagesByConv[conv.id] ?? [];
      return msgs.some(
        (m) => !m.supprime && m.texte.toLowerCase().includes(q)
      );
    });
  }, [conversations, messagesByConv, recherche]);

  const conversationActive =
    conversations.find((c) => c.id === conversationActiveId) ?? null;

  function selectionnerConversation(id: string) {
    setConversationActiveId(id);
    setVueMobileDiscussion(true);
    // TODO: marquer comme lu côté serveur (Supabase Realtime)
    setConversations((prev) =>
      prev.map((c) => (c.id === id ? { ...c, nonLus: 0 } : c))
    );
  }

  function envoyerMessage(texte: string, pieceJointe?: PieceJointeMessage) {
    if (!conversationActiveId) return;
    const nouveau: Message = {
      id: `msg-${Date.now()}`,
      conversationId: conversationActiveId,
      auteurId: utilisateur.id,
      auteurNom: utilisateur.nomComplet,
      texte,
      date: "À l'instant",
      jour: "Aujourd'hui",
      pieceJointe,
      statut: "envoyé",
    };

    // TODO: réception en direct des messages via WebSocket / Supabase Realtime
    setMessagesByConv((prev) => ({
      ...prev,
      [conversationActiveId]: [
        ...(prev[conversationActiveId] ?? []),
        nouveau,
      ],
    }));

    setConversations((prev) =>
      prev.map((c) =>
        c.id === conversationActiveId
          ? { ...c, dernierMessage: texte, heureDernierMessage: "À l'instant" }
          : c
      )
    );
  }

  function supprimerMessage(messageId: string) {
    if (!conversationActiveId) return;
    setMessagesByConv((prev) => ({
      ...prev,
      [conversationActiveId]: (prev[conversationActiveId] ?? []).map((m) =>
        m.id === messageId ? { ...m, supprime: true } : m
      ),
    }));
  }

  function creerConversation(payload: {
    type: "directe" | "groupe";
    nom: string;
    participantsIds: string[];
  }) {
    const id = `conv-${Date.now()}`;
    const nouvelle: Conversation = {
      id,
      type: payload.type,
      nom: payload.nom,
      participants: [utilisateur.id, ...payload.participantsIds],
      dernierMessage: "Conversation créée",
      heureDernierMessage: "À l'instant",
      nonLus: 0,
    };
    setConversations((prev) => [nouvelle, ...prev]);
    setMessagesByConv((prev) => ({ ...prev, [id]: [] }));
    setConversationActiveId(id);
    setVueMobileDiscussion(true);
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 rounded-lg border border-[#DFE3E8] bg-white px-4 py-2.5 text-xs text-[#475569]">
        <ShieldAlert
          className="size-4 shrink-0 text-[#3341C2]"
          aria-hidden="true"
        />
        <span>
          Messagerie professionnelle. Messages conservés 12 mois.
        </span>
      </div>

      <div className="grid h-[calc(100vh-12rem)] min-h-[520px] grid-cols-1 overflow-hidden rounded-xl border border-[#DFE3E8] bg-white shadow-xs md:grid-cols-12">
        <div
          className={`min-h-0 md:col-span-5 lg:col-span-4 ${
            vueMobileDiscussion ? "hidden md:block" : "block"
          }`}
        >
          <ListeConversations
            conversations={conversationsFiltrees}
            conversationActiveId={conversationActiveId}
            recherche={recherche}
            onRechercheChange={setRecherche}
            onSelectConversation={selectionnerConversation}
            onNouvelleConversation={() => setModaleNouvelleOuverte(true)}
          />
        </div>

        <div
          className={`min-h-0 md:col-span-7 lg:col-span-8 ${
            vueMobileDiscussion ? "block" : "hidden md:block"
          }`}
        >
          {conversationActive ? (
            <FenetreDiscussion
              conversation={conversationActive}
              messages={messagesByConv[conversationActive.id] ?? []}
              utilisateurId={utilisateur.id}
              onRetourListe={() => setVueMobileDiscussion(false)}
              onEnvoyerMessage={envoyerMessage}
              onSupprimerMessage={supprimerMessage}
            />
          ) : (
            <div className="flex h-full items-center justify-center p-6 text-sm text-[#8492A6]">
              Sélectionnez une conversation pour commencer.
            </div>
          )}
        </div>
      </div>

      <NouvelleConversation
        open={modaleNouvelleOuverte}
        onOpenChange={setModaleNouvelleOuverte}
        agents={agents}
        onCreer={creerConversation}
      />

      <CharteMessagerie
        open={charteOuverte}
        onAccepter={() => setCharteOuverte(false)}
      />
    </div>
  );
}
