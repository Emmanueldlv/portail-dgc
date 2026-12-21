import type { DocumentItem, DossierDocument } from "@/types/portal";

const DOSSIERS_MOCK: DossierDocument[] = [
  {
    id: "dos-notes",
    nom: "Notes & Circulaires",
    parentId: null,
    acces: "Tous",
  },
  {
    id: "dos-notes-2026",
    nom: "2026",
    parentId: "dos-notes",
    acces: "Tous",
  },
  {
    id: "dos-etudes",
    nom: "Études & Statistiques",
    parentId: null,
    acces: "Service",
    service: "Système d'Information, Études et Statistique",
  },
  {
    id: "dos-mercuriales",
    nom: "Mercuriales",
    parentId: "dos-etudes",
    acces: "Service",
    service: "Système d'Information, Études et Statistique",
  },
  {
    id: "dos-modeles",
    nom: "Modèles administratifs",
    parentId: null,
    acces: "Tous",
  },
  {
    id: "dos-si",
    nom: "Administration SI",
    parentId: null,
    acces: "Restreint",
    service: "Système d'Information, Études et Statistique",
  },
  {
    id: "dos-si-securite",
    nom: "Sécurité & Habilitations",
    parentId: "dos-si",
    acces: "Restreint",
    service: "Système d'Information, Études et Statistique",
  },
];

const DOCUMENTS_MOCK: DocumentItem[] = [
  {
    id: "doc-01",
    nom: "Circulaire_Archivage_Numerique_DGC_2026.pdf",
    dossierId: "dos-notes-2026",
    format: "PDF",
    taille: "1,8 Mo",
    tailleOctets: 1887436,
    acces: "Tous",
    service: "Direction Générale",
    ajoutePar: "Célestin Mboumba",
    dateAjout: "18 déc. 2026",
    description:
      "Directives officielles d'archivage et de classement numérique des documents administratifs.",
  },
  {
    id: "doc-02",
    nom: "Note_Service_018_Rapports_Mensuels.pdf",
    dossierId: "dos-notes-2026",
    format: "PDF",
    taille: "920 Ko",
    tailleOctets: 942080,
    acces: "Tous",
    service: "Direction Générale",
    ajoutePar: "Secrétariat Général DGC",
    dateAjout: "18 déc. 2026",
    description:
      "Procédure de dépôt mensuel des synthèses d'activité des directions centrales et provinciales.",
  },
  {
    id: "doc-03",
    nom: "Tableau_Suivi_Mercuriale_Libreville_Dec2026.xlsx",
    dossierId: "dos-mercuriales",
    format: "Excel",
    taille: "640 Ko",
    tailleOctets: 655360,
    acces: "Service",
    service: "Système d'Information, Études et Statistique",
    ajoutePar: "Marc-Antoine Ndong",
    dateAjout: "17 déc. 2026",
    description:
      "Relevés consolidés des prix homologués sur les principaux marchés de Libreville.",
  },
  {
    id: "doc-04",
    nom: "Indicateurs_Commerce_Interieur_T4_2026.xlsx",
    dossierId: "dos-etudes",
    format: "Excel",
    taille: "1,2 Mo",
    tailleOctets: 1258291,
    acces: "Service",
    service: "Système d'Information, Études et Statistique",
    ajoutePar: "Marc-Antoine Ndong",
    dateAjout: "14 déc. 2026",
    description:
      "Tableaux de bord trimestriels des flux commerciaux et statistiques sectorielles.",
  },
  {
    id: "doc-05",
    nom: "Modele_Compte_Rendu_Inspection_Commerciale.docx",
    dossierId: "dos-modeles",
    format: "Word",
    taille: "420 Ko",
    tailleOctets: 430080,
    acces: "Tous",
    service: "Régulation & Contrôle",
    ajoutePar: "Sylvie Obiang",
    dateAjout: "16 déc. 2026",
    description:
      "Trame standardisée à utiliser lors des missions de contrôle sur le terrain.",
  },
  {
    id: "doc-06",
    nom: "Modele_Note_Service_DGC.docx",
    dossierId: "dos-modeles",
    format: "Word",
    taille: "310 Ko",
    tailleOctets: 317440,
    acces: "Tous",
    service: "Direction Générale",
    ajoutePar: "Secrétariat Général DGC",
    dateAjout: "10 déc. 2026",
    description:
      "Gabarit officiel avec en-tête ministériel et charte typographique DGC.",
  },
  {
    id: "doc-07",
    nom: "Audit_Habilitations_SI_Trimestre4.pdf",
    dossierId: "dos-si-securite",
    format: "PDF",
    taille: "2,4 Mo",
    tailleOctets: 2516582,
    acces: "Restreint",
    service: "Système d'Information, Études et Statistique",
    ajoutePar: "Administrateur SI",
    dateAjout: "14 déc. 2026",
    description:
      "Revue confidentielle des comptes actifs, rôles et accès sensibles.",
  },
  {
    id: "doc-08",
    nom: "Procedure_Sauvegarde_Restauration_SI.pdf",
    dossierId: "dos-si",
    format: "PDF",
    taille: "1,1 Mo",
    tailleOctets: 1153433,
    acces: "Restreint",
    service: "Système d'Information, Études et Statistique",
    ajoutePar: "Administrateur SI",
    dateAjout: "08 déc. 2026",
    description:
      "Manuel interne d'exploitation destiné exclusivement à l'équipe SI.",
  },
];

export function getDossiersDocuments(): DossierDocument[] {
  return DOSSIERS_MOCK;
}

export function getDocuments(): DocumentItem[] {
  return DOCUMENTS_MOCK;
}
