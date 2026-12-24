export type RoleUtilisateur =
  | "Agent"
  | "Responsable de service"
  | "Administrateur SI"
  | "Direction";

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

export interface DossierDocument {
  id: string;
  nom: string;
  parentId: string | null;
  acces: NiveauAcces;
  service?: string;
}

export interface DocumentItem {
  id: string;
  nom: string;
  dossierId: string;
  format: FormatDocument;
  taille: string;
  tailleOctets: number;
  acces: NiveauAcces;
  service: string;
  ajoutePar: string;
  dateAjout: string;
  description?: string;
}

export interface AgentAnnuaire {
  id: string;
  nomComplet: string;
  initiales: string;
  poste: string;
  service: string;
  role: RoleUtilisateur;
  email: string;
  telephone: string;
  bureau: string;
  actif: boolean;
}

export interface ArticleVeille {
  id: string;
  titre: string;
  resume: string;
  source: string;
  urlSource: string;
  datePublication: string;
  tags: string[];
  ajoutePar: string;
  tempsLecture: string;
}

export interface EtapeChronologie {
  id: string;
  date: string;
  auteur: string;
  message: string;
  statut?: StatutDemande;
}

export interface DemandeInterne {
  id: string;
  numero: string;
  objet: string;
  description: string;
  categorie: string;
  priorite: "Normale" | "Haute" | "Urgente";
  statut: StatutDemande;
  demandeur: string;
  service: string;
  dateCreation: string;
  chronologie: EtapeChronologie[];
}

export interface CompteUtilisateur {
  id: string;
  nomComplet: string;
  email: string;
  poste: string;
  service: string;
  role: RoleUtilisateur;
  actif: boolean;
  dateCreation: string;
  derniereConnexion: string;
}

export interface ServiceDGC {
  id: string;
  nom: string;
  sigle: string;
  responsable: string;
  effectif: number;
}

export type TypeActionJournal =
  | "Connexion"
  | "Publication"
  | "Téléversement"
  | "Désactivation"
  | "Demande";

export interface EntreeJournal {
  id: string;
  horodatage: string;
  utilisateur: string;
  role: RoleUtilisateur;
  type: TypeActionJournal;
  action: string;
  cible: string;
}

export interface PieceJointeMessage {
  nom: string;
  taille: string;
  tailleOctets: number;
  format: FormatDocument;
}

export interface Message {
  id: string;
  conversationId: string;
  auteurId: string;
  auteurNom: string;
  texte: string;
  date: string;
  jour: string;
  pieceJointe?: PieceJointeMessage;
  statut: "envoyé" | "lu";
  supprime?: boolean;
}

export interface Conversation {
  id: string;
  type: "directe" | "groupe";
  nom: string;
  participants: string[];
  dernierMessage: string;
  heureDernierMessage: string;
  nonLus: number;
  referenceDemande?: string;
}

export type MotifAccesExceptionnel =
  | "Litige grave"
  | "Enquête interne"
  | "Injonction d'une autorité";

export type StatutDossierAcces =
  | "En attente"
  | "Approuvé"
  | "Refusé"
  | "Expiré";

export interface DossierAcces {
  id: string;
  numero: string;
  conversationId: string;
  conversationNom: string;
  motif: MotifAccesExceptionnel;
  referenceAutorisation: string;
  justification: string;
  demandeur: string;
  validateur?: string;
  statut: StatutDossierAcces;
  dateCreation: string;
  dateExpiration?: string;
}

export type StatutReunion = "À venir" | "En cours" | "Terminée" | "Annulée";

export type DelaiRappel = "15 min" | "1 h" | "24 h";

export type ReponseParticipation = "Confirmé" | "En attente" | "Décliné";

export interface ParticipantReunion {
  agentId: string;
  nomComplet: string;
  service: string;
  reponse: ReponseParticipation;
}

export interface Reunion {
  id: string;
  titre: string;
  service: string;
  dateIso: string; // YYYY-MM-DD
  heureDebut: string; // HH:mm
  heureFin: string; // HH:mm
  lieu: string;
  lienExterne?: string;
  ordreDuJour: string;
  rappelDelai: DelaiRappel;
  rappelEmailPrevu: boolean;
  statut: StatutReunion;
  organisateur: string;
  participants: ParticipantReunion[];
}

export type StatutValidationDocument =
  | "Brouillon"
  | "En attente de validation"
  | "Validé / Publié"
  | "Refusé";

export interface ActionValidation {
  id: string;
  auteur: string;
  role: RoleUtilisateur;
  date: string;
  decision: "Création" | "Soumission" | "Approbation" | "Refus" | "Correction";
  commentaire: string;
}

export interface VersionDocumentValidation {
  id: string;
  numero: string; // ex. "v1", "v2"
  nomFichier: string;
  date: string;
  auteur: string;
  statut: "Version officielle" | "Archive" | "Brouillon";
  taille: string;
  note?: string;
}

export interface DocumentValidation {
  id: string;
  titre: string;
  nomFichier: string;
  categorie: string;
  service: string;
  format: FormatDocument;
  taille: string;
  statut: StatutValidationDocument;
  deposant: string;
  dateDepot: string;
  description: string;
  historique: ActionValidation[];
  versions: VersionDocumentValidation[];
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
