import type { Metadata } from "next";
import { DocumentsView } from "@/components/documents/documents-view";
import { getUtilisateurCourant } from "@/lib/data/dashboard";

export const metadata: Metadata = {
  title: "Documents",
  description:
    "Espace documentaire collaboratif de la Direction Générale du Commerce.",
};

export default function DocumentsPage() {
  const utilisateur = getUtilisateurCourant();

  return <DocumentsView utilisateur={utilisateur} />;
}
