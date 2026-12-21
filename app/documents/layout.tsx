import type { ReactNode } from "react";
import { DocumentsStoreProvider } from "@/components/documents/documents-store-provider";
import { PortalShell } from "@/components/layout/portal-shell";
import { getDocuments, getDossiersDocuments } from "@/lib/data/documents";
import { getNotifications, getUtilisateurCourant } from "@/lib/data/dashboard";

export default function DocumentsLayout({
  children,
}: {
  children: ReactNode;
}) {
  const utilisateur = getUtilisateurCourant();
  const notifications = getNotifications();
  const dossiers = getDossiersDocuments();
  const documents = getDocuments();

  return (
    <PortalShell utilisateur={utilisateur} notifications={notifications}>
      <DocumentsStoreProvider
        initialDossiers={dossiers}
        initialDocuments={documents}
        initialRole={utilisateur.role}
      >
        {children}
      </DocumentsStoreProvider>
    </PortalShell>
  );
}
