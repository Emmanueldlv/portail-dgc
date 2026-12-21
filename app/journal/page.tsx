import type { Metadata } from "next";
import { JournalView } from "@/components/journal/journal-view";
import { PortalShell } from "@/components/layout/portal-shell";
import { getNotifications, getUtilisateurCourant } from "@/lib/data/dashboard";
import { getJournalActions } from "@/lib/data/journal";

export const metadata: Metadata = {
  title: "Journal des actions",
  description:
    "Historique en lecture seule et exportable des actions du Portail DGC.",
};

export default function JournalPage() {
  const utilisateur = getUtilisateurCourant();
  const notifications = getNotifications();
  const entrees = getJournalActions();

  return (
    <PortalShell utilisateur={utilisateur} notifications={notifications}>
      <JournalView entrees={entrees} />
    </PortalShell>
  );
}
