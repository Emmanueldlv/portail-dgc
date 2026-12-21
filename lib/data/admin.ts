import type { CompteUtilisateur, ServiceDGC } from "@/types/portal";

const COMPTES_MOCK: CompteUtilisateur[] = [
  {
    id: "usr-01",
    nomComplet: "Marc-Antoine Ndong",
    email: "m.ndong@commerce.gouv.ga",
    poste: "Chargé d'études SI & Statistiques",
    service: "Système d'Information, Études et Statistique",
    role: "Agent",
    actif: true,
    dateCreation: "12 janv. 2026",
    derniereConnexion: "21 déc. 2026 · 08:15",
  },
  {
    id: "usr-02",
    nomComplet: "Célestin Mboumba",
    email: "c.mboumba@commerce.gouv.ga",
    poste: "Chef de service SI, Études et Statistique",
    service: "Système d'Information, Études et Statistique",
    role: "Responsable de service",
    actif: true,
    dateCreation: "05 janv. 2026",
    derniereConnexion: "20 déc. 2026 · 17:42",
  },
  {
    id: "usr-03",
    nomComplet: "Nadine Moussavou",
    email: "n.moussavou@commerce.gouv.ga",
    poste: "Administratrice des systèmes d'information",
    service: "Système d'Information, Études et Statistique",
    role: "Administrateur SI",
    actif: true,
    dateCreation: "02 janv. 2026",
    derniereConnexion: "21 déc. 2026 · 09:02",
  },
  {
    id: "usr-04",
    nomComplet: "Sylvie Obiang",
    email: "s.obiang@commerce.gouv.ga",
    poste: "Inspectrice du commerce intérieur",
    service: "Régulation & Contrôle",
    role: "Agent",
    actif: true,
    dateCreation: "20 févr. 2026",
    derniereConnexion: "19 déc. 2026 · 15:20",
  },
  {
    id: "usr-05",
    nomComplet: "Jean-Paul Ekomy",
    email: "jp.ekomy@commerce.gouv.ga",
    poste: "Responsable Brigade de Contrôle",
    service: "Régulation & Contrôle",
    role: "Responsable de service",
    actif: true,
    dateCreation: "15 janv. 2026",
    derniereConnexion: "20 déc. 2026 · 14:12",
  },
  {
    id: "usr-06",
    nomComplet: "Alain Koumba",
    email: "a.koumba@commerce.gouv.ga",
    poste: "Ancien stagiaire SI",
    service: "Système d'Information, Études et Statistique",
    role: "Agent",
    actif: false,
    dateCreation: "10 mai 2026",
    derniereConnexion: "30 sept. 2026 · 16:00",
  },
];

const SERVICES_MOCK: ServiceDGC[] = [
  {
    id: "srv-01",
    nom: "Système d'Information, Études et Statistique",
    sigle: "SIES",
    responsable: "Célestin Mboumba",
    effectif: 12,
  },
  {
    id: "srv-02",
    nom: "Régulation & Contrôle",
    sigle: "REG",
    responsable: "Jean-Paul Ekomy",
    effectif: 18,
  },
  {
    id: "srv-03",
    nom: "Direction Générale",
    sigle: "DG",
    responsable: "Hélène Nzeng",
    effectif: 6,
  },
  {
    id: "srv-04",
    nom: "Appui aux PME-PMI",
    sigle: "PME",
    responsable: "Fabrice Ondo",
    effectif: 10,
  },
];

export function getComptesUtilisateurs(): CompteUtilisateur[] {
  return COMPTES_MOCK;
}

export function getServicesDGC(): ServiceDGC[] {
  return SERVICES_MOCK;
}
