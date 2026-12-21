import type { Metadata } from "next";
import { AccesExceptionnelsView } from "@/components/admin/acces-exceptionnels-view";
import { PortalShell } from "@/components/layout/portal-shell";
import { getNotifications, getUtilisateurCourant } from "@/lib/data/dashboard";
import {
  getConversations,
  getDossiersAcces,
  getMessages,
} from "@/lib/data/messagerie";
import type { Message } from "@/types/portal";

export const metadata: Metadata = {
  title: "Accès exceptionnels",
  description:
    "Gestion encadrée des demandes d'accès exceptionnel à la messagerie interne.",
};

export default function AccesExceptionnelsPage() {
  const utilisateur = getUtilisateurCourant();
  const notifications = getNotifications();
  const dossiers = getDossiersAcces();
  const conversations = getConversations();

  const messagesByConv: Record<string, Message[]> = {};
  for (const conv of conversations) {
    messagesByConv[conv.id] = getMessages(conv.id);
  }

  return (
    <PortalShell utilisateur={utilisateur} notifications={notifications}>
      <AccesExceptionnelsView
        initialDossiers={dossiers}
        conversations={conversations}
        messagesByConv={messagesByConv}
      />
    </PortalShell>
  );
}
