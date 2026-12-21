import type { Metadata } from "next";
import { NewsDetailView } from "@/components/actualites/news-detail-view";
import { getActualiteParSlug } from "@/lib/data/actualites";
import { getUtilisateurCourant } from "@/lib/data/dashboard";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const actu = getActualiteParSlug(slug);
  return {
    title: actu ? actu.titre : "Détail de l'actualité",
    description: actu?.resume,
  };
}

export default async function ActualiteDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const utilisateur = getUtilisateurCourant();

  return <NewsDetailView slug={slug} utilisateur={utilisateur} />;
}
