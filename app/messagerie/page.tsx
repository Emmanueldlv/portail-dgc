import type { Metadata } from "next";
import { PortalShell } from "@/components/layout/portal-shell";
import { MessagerieView } from "@/components/messagerie/messagerie-view";
import { getAgentsAnnuaire } from "@/lib/data/annuaire";
import { getNotifications, getUtilisateurCourant } from "@/lib/data/dashboard";
import { getConversations, getMessages } from "@/lib/data/messagerie";
import type { Message } from "@/types/portal";

export const metadata: Metadata = {
  title: "Messagerie",
  description:
    "Messagerie interne confidentielle de la Direction Générale du Commerce.",
};

export default function MessageriePage() {
  const utilisateur = getUtilisateurCourant();
  const notifications = getNotifications();
  const conversations = getConversations();
  const agents = getAgentsAnnuaire();

  const messagesByConv: Record<string, Message[]> = {};
  for (const conv of conversations) {
    messagesByConv[conv.id] = getMessages(conv.id);
  }

  return (
    <PortalShell utilisateur={utilisateur} notifications={notifications}>
      <MessagerieView
        initialConversations={conversations}
        initialMessagesByConv={messagesByConv}
        agents={agents}
        utilisateur={utilisateur}
      />
    </PortalShell>
  );
}
