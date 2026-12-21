export type RoleUtilisateur =
  | "Agent"
  | "Responsable de service"
  | "Administrateur SI";

export type NiveauAcces = "Tous" | "Service" | "Restreint";

export type StatutDemande =
  | "Nouvelle"
  | "Prise en charge"
  | "En cours"
  | "Terminée";

export type CategorieActualite =
  | "Note de service"
  | "Information SI"
  | "Procédure"
  | "Événement";

export type StatutActualite = "Brouillon" | "Publié" | "Archivé";

export type ReactionType = "utile" | "important" | "lu";

export type FormatDocument = "PDF" | "Word" | "Excel";

export interface UtilisateurCourant {
  id: string;
  nomComplet: string;
  initiales: string;
  email: string;
  poste: string;
  service: string;
  role: RoleUtilisateur;
}

export interface StatistiqueAccueil {
  id: string;
  libelle: string;
  valeur: number;
  precision: string;
  icone: "newspaper" | "folder" | "ticket" | "users";
}

export interface ActualiteApercu {
  id: string;
  titre: string;
  resume: string;
  categorie: CategorieActualite;
  acces: NiveauAcces;
  serviceCible?: string;
  auteur: string;
  datePublication: string;
  epinglee: boolean;
}

export interface CommentaireActualite {
  id: string;
  auteur: string;
  role: RoleUtilisateur;
  date: string;
  contenu: string;
}

export interface Actualite {
  id: string;
  slug: string;
  titre: string;
  resume: string;
  contenu: string;
  categorie: CategorieActualite;
  statut: StatutActualite;
  acces: NiveauAcces;
  serviceCible?: string;
  imageCouverture: string;
  auteur: string;
  datePublication: string;
  epinglee: boolean;
  tags: string[];
  reactions: Record<ReactionType, number>;
  commentaires: CommentaireActualite[];
}

export interface DocumentApercu {
  id: string;
  nom: string;
  dossier: string;
  format: FormatDocument;
  taille: string;
  acces: NiveauAcces;
  service: string;
  ajoutePar: string;
  dateAjout: string;
}

export interface DemandeApercu {
  id: string;
  numero: string;
  objet: string;
  categorie: string;
  statut: StatutDemande;
  dateCreation: string;
  derniereMaj: string;
}

export interface NotificationApercu {
  id: string;
  titre: string;
  description: string;
  horodatage: string;
  lue: boolean;
}

export interface RaccourciModule {
  id: string;
  titre: string;
  description: string;
  module: string;
  icone: "file-plus" | "ticket-plus" | "users" | "newspaper";
}
