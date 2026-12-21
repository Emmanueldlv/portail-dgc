import type { Metadata } from "next";
import { NewsEditorForm } from "@/components/actualites/news-editor-form";
import { getUtilisateurCourant } from "@/lib/data/dashboard";

export const metadata: Metadata = {
  title: "Modifier l'actualité",
  description: "Édition d'une actualité interne sur le Portail DGC.",
};

export default async function EditionActualitePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const utilisateur = getUtilisateurCourant();

  return (
    <NewsEditorForm
      mode="edition"
      slugEdition={slug}
      utilisateur={utilisateur}
    />
  );
}
