import type {
  ActualiteApercu,
  DemandeApercu,
  DocumentApercu,
  NotificationApercu,
  RaccourciModule,
  StatistiqueAccueil,
  UtilisateurCourant,
} from "@/types/portal";

const UTILISATEUR_FICTIF: UtilisateurCourant = {
  id: "usr-dgc-01",
  nomComplet: "Marc-Antoine Ndong",
  initiales: "MN",
  email: "m.ndong@commerce.gouv.ga",
  poste: "Chargé d'études SI & Statistiques",
  service: "Système d'Information, Études et Statistique",
  role: "Agent",
};

const STATISTIQUES_FICTIVES: StatistiqueAccueil[] = [
  {
    id: "stat-actualites",
    libelle: "Actualités publiées",
    valeur: 14,
    precision: "3 notes de service épinglées",
    icone: "newspaper",
  },
  {
    id: "stat-documents",
    libelle: "Documents disponibles",
    valeur: 128,
    precision: "Selon vos droits d'accès",
    icone: "folder",
  },
  {
    id: "stat-demandes",
    libelle: "Mes demandes en cours",
    valeur: 3,
    precision: "Suivi par le service SI",
    icone: "ticket",
  },
  {
    id: "stat-agents",
    libelle: "Agents dans l'annuaire",
    valeur: 46,
    precision: "5 services rattachés",
    icone: "users",
  },
];

const ACTUALITES_FICTIVES: ActualiteApercu[] = [
  {
    id: "act-01",
    titre: "Note de service n° 018/MC/DGC — Procédure de dépôt des rapports mensuels",
    resume:
      "Les synthèses d'activité des directions provinciales doivent désormais être déposées au format PDF dans l'espace partagé avant le 5 de chaque mois.",
    categorie: "Note de service",
    acces: "Tous",
    auteur: "Secrétariat Général DGC",
    datePublication: "18 déc. 2026",
    epinglee: true,
  },
  {
    id: "act-02",
    titre: "Mise à jour des postes et renouvellement des accès messagerie",
    resume:
      "Le service Système d'Information procède au contrôle des comptes actifs. Merci de signaler tout changement d'affectation via une demande interne.",
    categorie: "Information SI",
    acces: "Tous",
    auteur: "Service SI, Études et Statistique",
    datePublication: "15 déc. 2026",
    epinglee: true,
  },
  {
    id: "act-03",
    titre: "Grille de contrôle des prix homologués — T1 2027",
    resume:
      "Document préparatoire destiné aux agents de la Brigade de Contrôle et de la Régulation des Marchés.",
    categorie: "Procédure",
    acces: "Service",
    serviceCible: "Régulation & Contrôle",
    auteur: "Responsable Régulation",
    datePublication: "12 déc. 2026",
    epinglee: false,
  },
];

const DOCUMENTS_FICTIFS: DocumentApercu[] = [
  {
    id: "doc-01",
    nom: "Circulaire_Archivage_Numerique_DGC_2026.pdf",
    dossier: "Notes & Circulaires / 2026",
    format: "PDF",
    taille: "1,8 Mo",
    acces: "Tous",
    service: "Direction Générale",
    ajoutePar: "C. Mboumba",
    dateAjout: "Il y a 2 heures",
  },
  {
    id: "doc-02",
    nom: "Tableau_Suivi_Mercuriale_Libreville_Dec2026.xlsx",
    dossier: "Études & Statistiques / Mercuriales",
    format: "Excel",
    taille: "640 Ko",
    acces: "Service",
    service: "SI, Études et Statistique",
    ajoutePar: "M.-A. Ndong",
    dateAjout: "Hier à 16:40",
  },
  {
    id: "doc-03",
    nom: "Modele_Compte_Rendu_Inspection_Commerciale.docx",
    dossier: "Modèles administratifs",
    format: "Word",
    taille: "420 Ko",
    acces: "Tous",
    service: "Régulation & Contrôle",
    ajoutePar: "S. Obiang",
    dateAjout: "17 déc. 2026",
  },
  {
    id: "doc-04",
    nom: "Audit_Habilitations_SI_Trimestre4.pdf",
    dossier: "Administration SI / Sécurité",
    format: "PDF",
    taille: "2,4 Mo",
    acces: "Restreint",
    service: "SI, Études et Statistique",
    ajoutePar: "Administrateur SI",
    dateAjout: "14 déc. 2026",
  },
];

const DEMANDES_FICTIVES: DemandeApercu[] = [
  {
    id: "dem-43",
    numero: "DEM-0043",
    objet: "Accès au dossier partagé « Statistiques Export »",
    categorie: "Droits & Accès",
    statut: "En cours",
    dateCreation: "19 déc. 2026",
    derniereMaj: "Pris en charge par le service SI",
  },
  {
    id: "dem-41",
    numero: "DEM-0041",
    objet: "Configuration imprimante réseau — Bureau 204",
    categorie: "Matériel & Poste",
    statut: "Prise en charge",
    dateCreation: "16 déc. 2026",
    derniereMaj: "Intervention planifiée ce matin",
  },
  {
    id: "dem-39",
    numero: "DEM-0039",
    objet: "Réinitialisation certificat signature PDF",
    categorie: "Logiciel métier",
    statut: "Nouvelle",
    dateCreation: "20 déc. 2026",
    derniereMaj: "En attente de qualification",
  },
];

const NOTIFICATIONS_FICTIVES: NotificationApercu[] = [
  {
    id: "notif-agenda",
    titre: "Rappel de réunion — Aujourd'hui 09:30",
    description:
      "Comité de suivi des mercuriales — Salle de conférence (3e étage). Rappel 1 h avant.",
    horodatage: "À l'instant",
    lue: false,
  },
  {
    id: "notif-00",
    titre: "Accès exceptionnel signalé",
    description:
      "Votre conversation a fait l'objet d'un accès exceptionnel (AEX-0001).",
    horodatage: "Il y a 10 min",
    lue: false,
  },
  {
    id: "notif-01",
    titre: "Demande DEM-0043 mise à jour",
    description: "Le statut est passé à « En cours » par le service SI.",
    horodatage: "Il y a 25 min",
    lue: false,
  },
  {
    id: "notif-02",
    titre: "Nouvelle note de service publiée",
    description: "Procédure de dépôt des rapports mensuels (tous les services).",
    horodatage: "Il y a 3 heures",
    lue: false,
  },
  {
    id: "notif-03",
    titre: "Document ajouté dans Études & Statistiques",
    description: "Tableau_Suivi_Mercuriale_Libreville_Dec2026.xlsx disponible.",
    horodatage: "Hier",
    lue: true,
  },
];

const RACCOURCIS_FICTIFS: RaccourciModule[] = [
  {
    id: "rac-01",
    titre: "Nouvelle demande SI",
    description: "Signaler un incident ou demander un accès",
    module: "Demandes internes",
    icone: "ticket-plus",
  },
  {
    id: "rac-02",
    titre: "Déposer un document",
    description: "PDF, Word ou Excel (10 Mo max)",
    module: "Documents",
    icone: "file-plus",
  },
  {
    id: "rac-03",
    titre: "Consulter l'annuaire",
    description: "Coordonnées des agents et services",
    module: "Annuaire",
    icone: "users",
  },
  {
    id: "rac-04",
    titre: "Lire les actualités",
    description: "Notes de service et informations SI",
    module: "Actualités",
    icone: "newspaper",
  },
];

export function getUtilisateurCourant(): UtilisateurCourant {
  return UTILISATEUR_FICTIF;
}

export function getStatistiquesAccueil(): StatistiqueAccueil[] {
  return STATISTIQUES_FICTIVES;
}

export function getActualitesEpinglees(): ActualiteApercu[] {
  return ACTUALITES_FICTIVES;
}

export function getDocumentsRecents(): DocumentApercu[] {
  return DOCUMENTS_FICTIFS;
}

export function getDemandesEnCours(): DemandeApercu[] {
  return DEMANDES_FICTIVES;
}

export function getNotifications(): NotificationApercu[] {
  return NOTIFICATIONS_FICTIVES;
}

export function getRaccourcisRapides(): RaccourciModule[] {
  return RACCOURCIS_FICTIFS;
}
