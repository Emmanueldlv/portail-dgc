import type { Metadata } from "next";
import { NewsListView } from "@/components/actualites/news-list-view";

export const metadata: Metadata = {
  title: "Actualités",
  description:
    "Notes de service, informations SI, procédures et événements internes de la Direction Générale du Commerce.",
};

export default function ActualitesPage() {
  return <NewsListView />;
}
