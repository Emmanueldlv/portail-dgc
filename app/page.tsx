import type { Metadata } from "next";
import { ActiveRequests } from "@/components/dashboard/active-requests";
import { PinnedNews } from "@/components/dashboard/pinned-news";
import { QuickShortcuts } from "@/components/dashboard/quick-shortcuts";
import { RecentDocuments } from "@/components/dashboard/recent-documents";
import { StatCards } from "@/components/dashboard/stat-cards";
import { PortalShell } from "@/components/layout/portal-shell";
import {
  getActualitesEpinglees,
  getDemandesEnCours,
  getDocumentsRecents,
  getNotifications,
  getRaccourcisRapides,
  getStatistiquesAccueil,
  getUtilisateurCourant,
} from "@/lib/data/dashboard";

export const metadata: Metadata = {
  title: "Tableau de bord",
  description:
    "Vue d'ensemble du portail collaboratif interne de la Direction Générale du Commerce.",
};

export default function DashboardPage() {
  const utilisateur = getUtilisateurCourant();
  const statistiques = getStatistiquesAccueil();
  const actualites = getActualitesEpinglees();
  const documents = getDocumentsRecents();
  const demandes = getDemandesEnCours();
  const notifications = getNotifications();
  const raccourcis = getRaccourcisRapides();

  return (
    <PortalShell utilisateur={utilisateur} notifications={notifications}>
      <div className="space-y-6">
        {/* En-tête de bienvenue */}
        <section className="flex flex-col justify-between gap-3 rounded-xl border border-[#DFE3E8] bg-white p-5 shadow-xs sm:flex-row sm:items-center sm:p-6">
          <div className="space-y-1">
            <p className="text-xs font-semibold tracking-wide text-[#0F766E] uppercase">
              Direction Générale du Commerce
            </p>
            <h1 className="text-xl font-semibold tracking-tight text-[#0F172A] sm:text-2xl">
              Bonjour, {utilisateur.nomComplet}
            </h1>
            <p className="text-sm text-[#475569]">
              {utilisateur.poste} · {utilisateur.service}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center rounded-full border border-[#99F6E4] bg-[#F0FDFA] px-3 py-1 text-xs font-medium text-[#0F766E]">
              Rôle : {utilisateur.role}
            </span>
          </div>
        </section>

        {/* Cartes statistiques */}
        <StatCards statistiques={statistiques} />

        {/* Raccourcis rapides */}
        <QuickShortcuts raccourcis={raccourcis} />

        {/* Grille principale : Actualités + Documents à gauche, Demandes en cours à droite */}
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
          <div className="min-w-0 space-y-6 xl:col-span-7">
            <PinnedNews actualites={actualites} />
            <RecentDocuments documents={documents} />
          </div>
          <div className="min-w-0 xl:col-span-5">
            <ActiveRequests demandes={demandes} />
          </div>
        </div>
      </div>
    </PortalShell>
  );
}
