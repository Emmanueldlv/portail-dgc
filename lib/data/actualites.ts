import type { Actualite, CategorieActualite } from "@/types/portal";

export const COUVERTURES_DISPONIBLES: {
  label: string;
  url: string;
  categorie: CategorieActualite;
}[] = [
  {
    label: "Note de service (DGC)",
    url: "/images/actualites/note-service.svg",
    categorie: "Note de service",
  },
  {
    label: "Information SI",
    url: "/images/actualites/info-si.svg",
    categorie: "Information SI",
  },
  {
    label: "Procédure interne",
    url: "/images/actualites/procedure.svg",
    categorie: "Procédure",
  },
  {
    label: "Événement & Agenda",
    url: "/images/actualites/evenement.svg",
    categorie: "Événement",
  },
];

const ACTUALITES_MOCK: Actualite[] = [
  {
    id: "act-01",
    slug: "note-service-018-depot-rapports-mensuels",
    titre:
      "Note de service n° 018/MC/DGC — Procédure de dépôt des rapports mensuels",
    resume:
      "Les synthèses d'activité des directions provinciales doivent désormais être déposées au format PDF dans l'espace partagé avant le 5 de chaque mois.",
    contenu: `## Objet de la note\n\nÀ compter du 1er janvier 2027, la transmission des rapports mensuels d'activité des directions centrales et provinciales s'effectue exclusivement via le **Portail collaboratif DGC**.\n\n## Modalités pratiques\n\n- Format exigé : **PDF** (taille maximale de 10 Mo).\n- Nomenclature : \`RAPPORT_SERVICE_AAAA_MM.pdf\`.\n- Délai de dépôt : au plus tard le **5 de chaque mois** à 16h00.\n\n## Accompagnement\n\nEn cas de difficulté d'accès au dossier partagé de votre service, veuillez ouvrir une demande interne auprès du **Service Système d'Information, Études et Statistique**.`,
    categorie: "Note de service",
    statut: "Publié",
    acces: "Tous",
    imageCouverture: "/images/actualites/note-service.svg",
    auteur: "Secrétariat Général DGC",
    datePublication: "18 déc. 2026",
    epinglee: true,
    tags: ["rapport", "procédure", "direction-generale"],
    reactions: { utile: 18, important: 9, lu: 34 },
    commentaires: [
      {
        id: "com-01",
        auteur: "Célestin Mboumba",
        role: "Responsable de service",
        date: "18 déc. 2026 · 14:20",
        contenu:
          "Bien reçu. Le modèle PDF harmonisé a été relayé auprès de notre équipe.",
      },
      {
        id: "com-02",
        auteur: "Sylvie Obiang",
        role: "Agent",
        date: "19 déc. 2026 · 09:05",
        contenu:
          "Faut-il également déposer les annexes Excel séparément dans le dossier Statistiques ?",
      },
    ],
  },
  {
    id: "act-02",
    slug: "mise-a-jour-postes-renouvellement-acces-messagerie",
    titre: "Mise à jour des postes et renouvellement des accès messagerie",
    resume:
      "Le service Système d'Information procède au contrôle des comptes actifs. Merci de signaler tout changement d'affectation via une demande interne.",
    contenu: `## Contrôle périodique des habilitations\n\nDans le cadre du renforcement de la sécurité des systèmes d'information du Ministère, une revue complète des comptes utilisateurs est planifiée cette semaine.\n\n## Points de vigilance\n\n- Ne partagez jamais vos identifiants professionnels par messagerie instantanée.\n- Tout poste laissé sans surveillance doit être verrouillé.\n- Après **5 échecs de connexion**, le compte est automatiquement bloqué par sécurité.\n\nPour toute réactivation, contactez l'**Administrateur SI**.`,
    categorie: "Information SI",
    statut: "Publié",
    acces: "Tous",
    imageCouverture: "/images/actualites/info-si.svg",
    auteur: "Service SI, Études et Statistique",
    datePublication: "15 déc. 2026",
    epinglee: true,
    tags: ["securite", "messagerie", "comptes"],
    reactions: { utile: 12, important: 14, lu: 29 },
    commentaires: [
      {
        id: "com-03",
        auteur: "Marc-Antoine Ndong",
        role: "Agent",
        date: "15 déc. 2026 · 11:45",
        contenu:
          "Rappel très utile. Les nouveaux agents du bureau 204 ont bien reçu leurs accès.",
      },
    ],
  },
  {
    id: "act-03",
    slug: "grille-controle-prix-homologues-t1-2027",
    titre: "Grille de contrôle des prix homologués — Préparation T1 2027",
    resume:
      "Document préparatoire destiné aux agents de la Brigade de Contrôle et de la Régulation des Marchés pour les relevés du premier trimestre.",
    contenu: `## Cadre d'intervention\n\nLa nouvelle grille de référence pour les relevés de prix sur les marchés de Libreville, Owendo et Akanda entrera en vigueur début janvier.\n\n## Éléments à vérifier sur le terrain\n\n- Affichage réglementaire des tarifs en vitrine.\n- Conformité des unités de mesure et facturation.\n- Remontée des écarts constatés dans les **48 heures**.`,
    categorie: "Procédure",
    statut: "Publié",
    acces: "Service",
    serviceCible: "Régulation & Contrôle",
    imageCouverture: "/images/actualites/procedure.svg",
    auteur: "Responsable Régulation",
    datePublication: "12 déc. 2026",
    epinglee: false,
    tags: ["prix", "controle", "marches"],
    reactions: { utile: 9, important: 6, lu: 21 },
    commentaires: [],
  },
  {
    id: "act-04",
    slug: "atelier-harmonisation-statistiques-commerce-interieur",
    titre: "Atelier d'harmonisation des statistiques du commerce intérieur",
    resume:
      "Réunion de cadrage réunissant les chefs de service et les chargés d'études à la salle de conférence du 3e étage.",
    contenu: `## Programme de la journée\n\nLe service Études et Statistique organise un atelier de travail consacré à la fiabilisation des indicateurs trimestriels.\n\n## Ordre du jour\n\n- **09h30** : Ouverture par le Directeur Général du Commerce.\n- **10h15** : Présentation du référentiel des mercuriales 2027.\n- **11h30** : Échanges sur les circuits de collecte provinciaux.`,
    categorie: "Événement",
    statut: "Publié",
    acces: "Tous",
    imageCouverture: "/images/actualites/evenement.svg",
    auteur: "Direction des Études",
    datePublication: "10 déc. 2026",
    epinglee: false,
    tags: ["atelier", "statistiques", "libreville"],
    reactions: { utile: 7, important: 4, lu: 19 },
    commentaires: [],
  },
  {
    id: "act-05",
    slug: "brouillon-charte-nommage-documents-partages",
    titre: "Charte de nommage des documents partagés — Version de travail",
    resume:
      "Projet de convention de nommage pour faciliter le classement et la recherche documentaire entre services.",
    contenu: `## Proposition de structure\n\nCe brouillon vise à recueillir l'avis des responsables de service avant publication officielle.\n\n- Préfixe par service (\`DGC\`, \`SIES\`, \`REG\`).\n- Date au format ISO (\`AAAA-MM-JJ\`).\n- Sans accents ni caractères spéciaux dans les noms de fichiers.`,
    categorie: "Procédure",
    statut: "Brouillon",
    acces: "Service",
    serviceCible: "SI, Études et Statistique",
    imageCouverture: "/images/actualites/procedure.svg",
    auteur: "Marc-Antoine Ndong",
    datePublication: "20 déc. 2026",
    epinglee: false,
    tags: ["archivage", "procédure", "documents"],
    reactions: { utile: 2, important: 1, lu: 4 },
    commentaires: [],
  },
  {
    id: "act-06",
    slug: "brouillon-calendrier-maintenance-reseau-janvier",
    titre: "Calendrier prévisionnel de maintenance réseau — Janvier 2027",
    resume:
      "Fenêtres d'intervention prévues hors heures ouvrées pour la mise à niveau des équipements réseau.",
    contenu: `## Interventions planifiées\n\nLes opérations seront menées le samedi matin afin de ne perturber aucune activité des services.\n\n- Vérification des sauvegardes.\n- Mise à jour des commutateurs d'étage.`,
    categorie: "Information SI",
    statut: "Brouillon",
    acces: "Restreint",
    serviceCible: "SI, Études et Statistique",
    imageCouverture: "/images/actualites/info-si.svg",
    auteur: "Administrateur SI",
    datePublication: "19 déc. 2026",
    epinglee: false,
    tags: ["maintenance", "reseau", "si"],
    reactions: { utile: 1, important: 2, lu: 3 },
    commentaires: [],
  },
  {
    id: "act-07",
    slug: "campagne-sensibilisation-pme-libreville-novembre",
    titre: "Bilan de la campagne de sensibilisation des PME-PMI à Libreville",
    resume:
      "Retour sur les journées d'information dédiées à l'immatriculation et à la conformité commerciale des jeunes entrepreneurs.",
    contenu: `## Synthèse des résultats\n\nPlus de 140 porteurs de projets ont été accueillis et orientés par les équipes de la Direction Générale du Commerce durant les trois jours de campagne.\n\nLes fiches pratiques restent disponibles dans l'espace documentaire.`,
    categorie: "Événement",
    statut: "Archivé",
    acces: "Tous",
    imageCouverture: "/images/actualites/evenement.svg",
    auteur: "Cellule Communication DGC",
    datePublication: "28 nov. 2026",
    epinglee: false,
    tags: ["pme", "entrepreneuriat", "bilan"],
    reactions: { utile: 15, important: 5, lu: 42 },
    commentaires: [],
  },
  {
    id: "act-08",
    slug: "note-service-012-horaires-permanence-novembre",
    titre: "Note de service n° 012/MC/DGC — Permanence administrative de novembre",
    resume:
      "Organisation des permanences hebdomadaires pour la continuité de l'accueil des usagers et opérateurs économiques.",
    contenu: `## Dispositif appliqué\n\nNote archivée suite à la mise à jour du planning de décembre. Conservée pour traçabilité administrative.`,
    categorie: "Note de service",
    statut: "Archivé",
    acces: "Tous",
    imageCouverture: "/images/actualites/note-service.svg",
    auteur: "Secrétariat Général DGC",
    datePublication: "04 nov. 2026",
    epinglee: false,
    tags: ["permanence", "direction-generale"],
    reactions: { utile: 6, important: 3, lu: 25 },
    commentaires: [],
  },
];

export function getActualites(): Actualite[] {
  return ACTUALITES_MOCK;
}

export function getActualiteParSlug(slug: string): Actualite | undefined {
  return ACTUALITES_MOCK.find((item) => item.slug === slug);
}

export function getActualitesSimilaires(
  actu: Actualite,
  limite = 3
): Actualite[] {
  return ACTUALITES_MOCK.filter((item) => item.id !== actu.id)
    .map((item) => {
      const tagsCommuns = item.tags.filter((tag) =>
        actu.tags.includes(tag)
      ).length;
      const memeCategorie = item.categorie === actu.categorie ? 2 : 0;
      return { item, score: memeCategorie + tagsCommuns };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limite)
    .map((entry) => entry.item);
}
