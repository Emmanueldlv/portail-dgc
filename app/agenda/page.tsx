import type { Metadata } from "next";
import { AgendaView } from "@/components/agenda/agenda-view";
import { PortalShell } from "@/components/layout/portal-shell";
import { getReunions, getServicesAgenda } from "@/lib/data/agenda";
import { getAgentsAnnuaire } from "@/lib/data/annuaire";
import { getNotifications, getUtilisateurCourant } from "@/lib/data/dashboard";

export const metadata: Metadata = {
  title: "Agenda et réunions",
  description:
    "Agenda partagé et suivi des réunions de la Direction Générale du Commerce.",
};

export default function AgendaPage() {
  const utilisateur = getUtilisateurCourant();
  const notifications = getNotifications();
  const reunions = getReunions();
  const services = getServicesAgenda();
  const agents = getAgentsAnnuaire();

  return (
    <PortalShell utilisateur={utilisateur} notifications={notifications}>
      <AgendaView
        initialReunions={reunions}
        services={services}
        agents={agents}
        utilisateur={utilisateur}
      />
    </PortalShell>
  );
}
