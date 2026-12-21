import type { EntreeJournal } from "@/types/portal";

const JOURNAL_MOCK: EntreeJournal[] = [
  {
    id: "jrn-01",
    horodatage: "21 déc. 2026 · 09:02",
    utilisateur: "Nadine Moussavou",
    role: "Administrateur SI",
    type: "Connexion",
    action: "Connexion réussie au portail",
    cible: "Session web",
  },
  {
    id: "jrn-02",
    horodatage: "20 déc. 2026 · 14:12",
    utilisateur: "Jean-Paul Ekomy",
    role: "Responsable de service",
    type: "Demande",
    action: "Création de la demande DEM-0039",
    cible: "Réinitialisation certificat signature PDF",
  },
  {
    id: "jrn-03",
    horodatage: "19 déc. 2026 · 10:15",
    utilisateur: "Nadine Moussavou",
    role: "Administrateur SI",
    type: "Demande",
    action: "Passage du statut à « Prise en charge »",
    cible: "DEM-0043",
  },
  {
    id: "jrn-04",
    horodatage: "18 déc. 2026 · 14:05",
    utilisateur: "Célestin Mboumba",
    role: "Responsable de service",
    type: "Publication",
    action: "Publication d'une note de service",
    cible: "Note de service n° 018/MC/DGC",
  },
  {
    id: "jrn-05",
    horodatage: "18 déc. 2026 · 11:22",
    utilisateur: "Célestin Mboumba",
    role: "Responsable de service",
    type: "Téléversement",
    action: "Ajout de document (PDF · 1,8 Mo)",
    cible: "Circulaire_Archivage_Numerique_DGC_2026.pdf",
  },
  {
    id: "jrn-06",
    horodatage: "17 déc. 2026 · 16:40",
    utilisateur: "Marc-Antoine Ndong",
    role: "Agent",
    type: "Téléversement",
    action: "Ajout de document (Excel · 640 Ko)",
    cible: "Tableau_Suivi_Mercuriale_Libreville_Dec2026.xlsx",
  },
  {
    id: "jrn-07",
    horodatage: "10 oct. 2026 · 09:18",
    utilisateur: "Nadine Moussavou",
    role: "Administrateur SI",
    type: "Désactivation",
    action: "Désactivation du compte utilisateur",
    cible: "a.koumba@commerce.gouv.ga",
  },
];

export function getJournalActions(): EntreeJournal[] {
  return JOURNAL_MOCK;
}
