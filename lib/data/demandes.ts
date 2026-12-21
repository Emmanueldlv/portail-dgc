import type { DemandeInterne } from "@/types/portal";

const DEMANDES_MOCK: DemandeInterne[] = [
  {
    id: "dem-43",
    numero: "DEM-0043",
    objet: "Accès au dossier partagé « Statistiques Export »",
    description:
      "Merci d'ouvrir les droits de lecture et de dépôt sur le dossier partagé « Statistiques Export » pour les deux chargés d'études.",
    categorie: "Droits & Accès",
    priorite: "Haute",
    statut: "En cours",
    demandeur: "Marc-Antoine Ndong",
    service: "Système d'Information, Études et Statistique",
    dateCreation: "19 déc. 2026",
    chronologie: [
      {
        id: "chr-1",
        date: "19 déc. 2026 · 08:40",
        auteur: "Marc-Antoine Ndong",
        message: "Demande créée et transmise au service informatique.",
        statut: "Nouvelle",
      },
      {
        id: "chr-2",
        date: "19 déc. 2026 · 10:15",
        auteur: "Nadine Moussavou",
        message: "Demande prise en charge pour vérification des habilitations.",
        statut: "Prise en charge",
      },
      {
        id: "chr-3",
        date: "20 déc. 2026 · 09:30",
        auteur: "Nadine Moussavou",
        message: "Mise à jour des droits en cours sur l'espace documentaire.",
        statut: "En cours",
      },
    ],
  },
  {
    id: "dem-41",
    numero: "DEM-0041",
    objet: "Configuration imprimante réseau — Bureau 204",
    description:
      "Le poste du bureau 204 ne détecte plus l'imprimante réseau du 2e étage suite au redémarrage de la semaine.",
    categorie: "Matériel & Poste",
    priorite: "Normale",
    statut: "Prise en charge",
    demandeur: "Sylvie Obiang",
    service: "Régulation & Contrôle",
    dateCreation: "16 déc. 2026",
    chronologie: [
      {
        id: "chr-4",
        date: "16 déc. 2026 · 11:05",
        auteur: "Sylvie Obiang",
        message: "Demande enregistrée.",
        statut: "Nouvelle",
      },
      {
        id: "chr-5",
        date: "17 déc. 2026 · 08:50",
        auteur: "Nadine Moussavou",
        message: "Intervention planifiée avec le technicien de permanence.",
        statut: "Prise en charge",
      },
    ],
  },
  {
    id: "dem-39",
    numero: "DEM-0039",
    objet: "Réinitialisation certificat signature PDF",
    description:
      "Le certificat utilisé pour signer les comptes rendus d'inspection est arrivé à expiration.",
    categorie: "Logiciel métier",
    priorite: "Urgente",
    statut: "Nouvelle",
    demandeur: "Jean-Paul Ekomy",
    service: "Régulation & Contrôle",
    dateCreation: "20 déc. 2026",
    chronologie: [
      {
        id: "chr-6",
        date: "20 déc. 2026 · 14:12",
        auteur: "Jean-Paul Ekomy",
        message: "Demande déposée, en attente de qualification par le SI.",
        statut: "Nouvelle",
      },
    ],
  },
  {
    id: "dem-35",
    numero: "DEM-0035",
    objet: "Création de compte messagerie pour nouvel agent",
    description:
      "Ouverture d'une boîte professionnelle suite à l'affectation de M. Fabrice Ondo au service Appui aux PME-PMI.",
    categorie: "Droits & Accès",
    priorite: "Normale",
    statut: "Terminée",
    demandeur: "Hélène Nzeng",
    service: "Direction Générale",
    dateCreation: "10 déc. 2026",
    chronologie: [
      {
        id: "chr-7",
        date: "10 déc. 2026 · 09:00",
        auteur: "Hélène Nzeng",
        message: "Demande créée.",
        statut: "Nouvelle",
      },
      {
        id: "chr-8",
        date: "10 déc. 2026 · 11:30",
        auteur: "Nadine Moussavou",
        message: "Compte créé et mot de passe temporaire remis.",
        statut: "Terminée",
      },
    ],
  },
];

export function getDemandesInternes(): DemandeInterne[] {
  return DEMANDES_MOCK;
}
