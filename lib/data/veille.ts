import type { ArticleVeille } from "@/types/portal";

const ARTICLES_VEILLE_MOCK: ArticleVeille[] = [
  {
    id: "vei-01",
    titre: "Bonnes pratiques de gouvernance des données dans l'administration publique",
    resume:
      "Principes clés pour organiser la collecte, le classement et la sécurisation des indicateurs statistiques au sein des ministères.",
    source: "Revue Gouvernance Numérique",
    urlSource: "https://example.org/gouvernance-donnees-admin",
    datePublication: "19 déc. 2026",
    tags: ["Données", "Gouvernance", "Sécurité"],
    ajoutePar: "Service SI, Études et Statistique",
    tempsLecture: "5 min",
  },
  {
    id: "vei-02",
    titre: "Sécurité des comptes collaboratifs : MFA, mots de passe et blocage préventif",
    resume:
      "Retour d'expérience sur la réduction des risques d'accès non autorisés grâce au verrouillage temporaire après tentatives répétées.",
    source: "ANSSI — Guide pratique",
    urlSource: "https://example.org/securite-comptes-mfa",
    datePublication: "16 déc. 2026",
    tags: ["Cybersécurité", "Sécurité", "Comptes"],
    ajoutePar: "Nadine Moussavou",
    tempsLecture: "4 min",
  },
  {
    id: "vei-03",
    titre: "Dématérialisation des notes de service et archivage électronique pérenne",
    resume:
      "Comment passer des circuits papier et messageries informelles à un portail documentaire structuré et traçable.",
    source: "Portail Modernisation SI",
    urlSource: "https://example.org/dematerialisation-notes-service",
    datePublication: "12 déc. 2026",
    tags: ["Dématérialisation", "Archivage", "Productivité"],
    ajoutePar: "Célestin Mboumba",
    tempsLecture: "6 min",
  },
  {
    id: "vei-04",
    titre: "Automatiser le suivi des mercuriales de prix avec des tableaux normalisés",
    resume:
      "Méthodologie de consolidation mensuelle des relevés de terrain pour accélérer l'édition des synthèses économiques.",
    source: "Cahiers de la Statistique",
    urlSource: "https://example.org/suivi-mercuriales-normalisees",
    datePublication: "09 déc. 2026",
    tags: ["Données", "Statistiques", "Productivité"],
    ajoutePar: "Marc-Antoine Ndong",
    tempsLecture: "5 min",
  },
  {
    id: "vei-05",
    titre: "Introduction aux architectures web modernes pour les portails internes",
    resume:
      "Panorama des approches Server Components, contrôle d'accès côté serveur et stockage objet privé par URL signées.",
    source: "Documentation Next.js",
    urlSource: "https://example.org/architectures-portails-internes",
    datePublication: "05 déc. 2026",
    tags: ["Web", "Architecture", "Sécurité"],
    ajoutePar: "Nadine Moussavou",
    tempsLecture: "7 min",
  },
  {
    id: "vei-06",
    titre: "Accompagner la transition numérique des PME-PMI en Afrique centrale",
    resume:
      "Synthèse des leviers d'adoption des outils numériques de gestion, de facturation et de conformité commerciale.",
    source: "Observatoire du Commerce",
    urlSource: "https://example.org/transition-numerique-pme",
    datePublication: "01 déc. 2026",
    tags: ["PME-PMI", "Dématérialisation", "Données"],
    ajoutePar: "Fabrice Ondo",
    tempsLecture: "4 min",
  },
];

export function getArticlesVeille(): ArticleVeille[] {
  return ARTICLES_VEILLE_MOCK;
}

export function getTagsVeille(): string[] {
  const tags = new Set<string>();
  for (const article of ARTICLES_VEILLE_MOCK) {
    for (const tag of article.tags) {
      tags.add(tag);
    }
  }
  return Array.from(tags).sort();
}
