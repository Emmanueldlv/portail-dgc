import type { Metadata } from "next";
import { DemandesView } from "@/components/demandes/demandes-view";
import { PortalShell } from "@/components/layout/portal-shell";
import { getNotifications, getUtilisateurCourant } from "@/lib/data/dashboard";
import { getDemandesInternes } from "@/lib/data/demandes";

export const metadata: Metadata = {
  title: "Demandes internes",
  description:
    "Suivi des demandes adressées au service informatique de la DGC.",
};

export default function DemandesPage() {
  const utilisateur = getUtilisateurCourant();
  const notifications = getNotifications();
  const demandes = getDemandesInternes();

  return (
    <PortalShell utilisateur={utilisateur} notifications={notifications}>
      <DemandesView initialDemandes={demandes} utilisateur={utilisateur} />
    </PortalShell>
  );
}
