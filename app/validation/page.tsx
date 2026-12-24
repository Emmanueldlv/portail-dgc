import type { Metadata } from "next";
import { PortalShell } from "@/components/layout/portal-shell";
import { ValidationView } from "@/components/validation/validation-view";
import { getServicesAnnuaire } from "@/lib/data/annuaire";
import { getNotifications, getUtilisateurCourant } from "@/lib/data/dashboard";
import { getDocumentsValidation } from "@/lib/data/validation";

export const metadata: Metadata = {
  title: "Circuit de validation",
  description:
    "Revue, approbation et publication contrôlée des documents internes de la DGC.",
};

export default function ValidationPage() {
  const utilisateur = getUtilisateurCourant();
  const notifications = getNotifications();
  const documents = getDocumentsValidation();
  const services = getServicesAnnuaire();

  return (
    <PortalShell utilisateur={utilisateur} notifications={notifications}>
      <ValidationView
        initialDocuments={documents}
        services={services}
        utilisateur={utilisateur}
      />
    </PortalShell>
  );
}
