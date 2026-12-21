import type { ReactNode } from "react";
import { NewsStoreProvider } from "@/components/actualites/news-store-provider";
import { PortalShell } from "@/components/layout/portal-shell";
import { getActualites } from "@/lib/data/actualites";
import { getNotifications, getUtilisateurCourant } from "@/lib/data/dashboard";

export default function ActualitesLayout({
  children,
}: {
  children: ReactNode;
}) {
  const utilisateur = getUtilisateurCourant();
  const notifications = getNotifications();
  const actualites = getActualites();

  return (
    <PortalShell utilisateur={utilisateur} notifications={notifications}>
      <NewsStoreProvider
        initialActualites={actualites}
        initialRole={utilisateur.role}
      >
        {children}
      </NewsStoreProvider>
    </PortalShell>
  );
}
