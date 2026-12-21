import type { Metadata } from "next";
import { AnnuaireView } from "@/components/annuaire/annuaire-view";
import { PortalShell } from "@/components/layout/portal-shell";
import { getAgentsAnnuaire, getServicesAnnuaire } from "@/lib/data/annuaire";
import { getNotifications, getUtilisateurCourant } from "@/lib/data/dashboard";

export const metadata: Metadata = {
  title: "Annuaire",
  description:
    "Annuaire des agents et services de la Direction Générale du Commerce.",
};

export default function AnnuairePage() {
  const utilisateur = getUtilisateurCourant();
  const notifications = getNotifications();
  const agents = getAgentsAnnuaire();
  const services = getServicesAnnuaire();

  return (
    <PortalShell utilisateur={utilisateur} notifications={notifications}>
      <AnnuaireView agents={agents} services={services} />
    </PortalShell>
  );
}
