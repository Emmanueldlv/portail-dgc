import type { Reunion } from "@/types/portal";

const REUNIONS_MOCK: Reunion[] = [
  {
    id: "reu-01",
    titre: "Comité de suivi des mercuriales — Libreville",
    service: "Système d'Information, Études et Statistique",
    dateIso: "2026-12-24",
    heureDebut: "09:30",
    heureFin: "11:00",
    lieu: "Salle de conférence — 3e étage (Bât. A)",
    ordreDuJour:
      "Validation des relevés consolidés de décembre, préparation de la grille T1 2027 et point sur les remontées provinciales.",
    rappelDelai: "1 h",
    rappelEmailPrevu: true,
    statut: "À venir",
    organisateur: "Célestin Mboumba",
    participants: [
      {
        agentId: "agt-01",
        nomComplet: "Marc-Antoine Ndong",
        service: "Système d'Information, Études et Statistique",
        reponse: "Confirmé",
      },
      {
        agentId: "agt-02",
        nomComplet: "Célestin Mboumba",
        service: "Système d'Information, Études et Statistique",
        reponse: "Confirmé",
      },
      {
        agentId: "agt-04",
        nomComplet: "Sylvie Obiang",
        service: "Régulation & Contrôle",
        reponse: "En attente",
      },
    ],
  },
  {
    id: "reu-02",
    titre: "Point hebdomadaire sécurité & habilitations SI",
    service: "Système d'Information, Études et Statistique",
    dateIso: "2026-12-24",
    heureDebut: "14:00",
    heureFin: "15:00",
    lieu: "Bureau 202 — Service SI",
    lienExterne: "https://visio.portail-dgc.local/si-hebdo",
    ordreDuJour:
      "Revue des demandes DEM-0043 et DEM-0039, contrôle des comptes actifs et planification des sauvegardes de fin d'année.",
    rappelDelai: "15 min",
    rappelEmailPrevu: true,
    statut: "En cours",
    organisateur: "Nadine Moussavou",
    participants: [
      {
        agentId: "agt-01",
        nomComplet: "Marc-Antoine Ndong",
        service: "Système d'Information, Études et Statistique",
        reponse: "En attente",
      },
      {
        agentId: "agt-03",
        nomComplet: "Nadine Moussavou",
        service: "Système d'Information, Études et Statistique",
        reponse: "Confirmé",
      },
    ],
  },
  {
    id: "reu-03",
    titre: "Briefing Brigade de Contrôle des Marchés",
    service: "Régulation & Contrôle",
    dateIso: "2026-12-28",
    heureDebut: "08:30",
    heureFin: "10:00",
    lieu: "Salle de réunion — Bât. B",
    ordreDuJour:
      "Répartition des équipes pour la première semaine de janvier et rappel des consignes de saisie des comptes rendus.",
    rappelDelai: "24 h",
    rappelEmailPrevu: true,
    statut: "À venir",
    organisateur: "Jean-Paul Ekomy",
    participants: [
      {
        agentId: "agt-04",
        nomComplet: "Sylvie Obiang",
        service: "Régulation & Contrôle",
        reponse: "Confirmé",
      },
      {
        agentId: "agt-05",
        nomComplet: "Jean-Paul Ekomy",
        service: "Régulation & Contrôle",
        reponse: "Confirmé",
      },
    ],
  },
  {
    id: "reu-04",
    titre: "Réunion de direction — Bilan trimestriel DGC",
    service: "Direction Générale",
    dateIso: "2026-12-18",
    heureDebut: "10:00",
    heureFin: "12:00",
    lieu: "Salle du Conseil — 3e étage",
    ordreDuJour:
      "Présentation des indicateurs T4 2026 et priorités opérationnelles pour le premier trimestre 2027.",
    rappelDelai: "24 h",
    rappelEmailPrevu: true,
    statut: "Terminée",
    organisateur: "Hélène Nzeng",
    participants: [
      {
        agentId: "agt-06",
        nomComplet: "Hélène Nzeng",
        service: "Direction Générale",
        reponse: "Confirmé",
      },
      {
        agentId: "agt-02",
        nomComplet: "Célestin Mboumba",
        service: "Système d'Information, Études et Statistique",
        reponse: "Confirmé",
      },
      {
        agentId: "agt-05",
        nomComplet: "Jean-Paul Ekomy",
        service: "Régulation & Contrôle",
        reponse: "Confirmé",
      },
    ],
  },
  {
    id: "reu-05",
    titre: "Atelier accompagnement PME-PMI",
    service: "Appui aux PME-PMI",
    dateIso: "2026-12-22",
    heureDebut: "15:00",
    heureFin: "16:30",
    lieu: "Salle polyvalente — Bât. B",
    ordreDuJour:
      "Reporté à la mi-janvier suite à la réorganisation du calendrier des missions provinciales.",
    rappelDelai: "1 h",
    rappelEmailPrevu: true,
    statut: "Annulée",
    organisateur: "Fabrice Ondo",
    participants: [
      {
        agentId: "agt-07",
        nomComplet: "Fabrice Ondo",
        service: "Appui aux PME-PMI",
        reponse: "Décliné",
      },
    ],
  },
];

export function getReunions(): Reunion[] {
  return REUNIONS_MOCK;
}

export function getReunionsProches(): Reunion[] {
  return REUNIONS_MOCK.filter(
    (r) => r.statut === "À venir" || r.statut === "En cours"
  );
}

export function getServicesAgenda(): string[] {
  return Array.from(new Set(REUNIONS_MOCK.map((r) => r.service))).sort();
}
