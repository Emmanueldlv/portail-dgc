import type { Metadata } from "next";
import { PortalShell } from "@/components/layout/portal-shell";
import { VeilleView } from "@/components/veille/veille-view";
import { getNotifications, getUtilisateurCourant } from "@/lib/data/dashboard";
import { getArticlesVeille, getTagsVeille } from "@/lib/data/veille";

export const metadata: Metadata = {
  title: "Veille technologique",
  description:
    "Articles et ressources de veille technologique pour les agents de la Direction Générale du Commerce.",
};

export default function VeillePage() {
  const utilisateur = getUtilisateurCourant();
  const notifications = getNotifications();
  const articles = getArticlesVeille();
  const tags = getTagsVeille();

  return (
    <PortalShell utilisateur={utilisateur} notifications={notifications}>
      <VeilleView articles={articles} tags={tags} />
    </PortalShell>
  );
}
