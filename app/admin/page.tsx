import type { Metadata } from "next";
import { AdminView } from "@/components/admin/admin-view";
import { PortalShell } from "@/components/layout/portal-shell";
import { getComptesUtilisateurs, getServicesDGC } from "@/lib/data/admin";
import { getNotifications, getUtilisateurCourant } from "@/lib/data/dashboard";

export const metadata: Metadata = {
  title: "Administration",
  description:
    "Gestion des comptes utilisateurs et services de la Direction Générale du Commerce.",
};

export default function AdminPage() {
  const utilisateur = getUtilisateurCourant();
  const notifications = getNotifications();
  const comptes = getComptesUtilisateurs();
  const services = getServicesDGC();

  return (
    <PortalShell utilisateur={utilisateur} notifications={notifications}>
      <AdminView initialComptes={comptes} services={services} />
    </PortalShell>
  );
}
