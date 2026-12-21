import type { Metadata } from "next";
import { NewsEditorForm } from "@/components/actualites/news-editor-form";
import { getUtilisateurCourant } from "@/lib/data/dashboard";

export const metadata: Metadata = {
  title: "Nouvelle actualité",
  description: "Rédiger et publier une actualité interne sur le Portail DGC.",
};

export default function NouvelleActualitePage() {
  const utilisateur = getUtilisateurCourant();

  return <NewsEditorForm mode="creation" utilisateur={utilisateur} />;
}
