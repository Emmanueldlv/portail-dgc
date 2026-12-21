import type {
  Conversation,
  DossierAcces,
  Message,
} from "@/types/portal";

const CONVERSATIONS_MOCK: Conversation[] = [
  {
    id: "conv-01",
    type: "directe",
    nom: "Célestin Mboumba",
    participants: ["usr-dgc-01", "agt-02"],
    dernierMessage: "Peux-tu vérifier le tableau de la mercuriale avant 15h ?",
    heureDernierMessage: "10:42",
    nonLus: 2,
  },
  {
    id: "conv-02",
    type: "groupe",
    nom: "Service Système d'Information",
    participants: ["usr-dgc-01", "agt-02", "agt-03"],
    dernierMessage: "La sauvegarde nocturne s'est terminée sans erreur.",
    heureDernierMessage: "09:15",
    nonLus: 1,
  },
  {
    id: "conv-03",
    type: "directe",
    nom: "DEM-0043 · Nadine Moussavou",
    participants: ["usr-dgc-01", "agt-03"],
    dernierMessage: "Les droits sur « Statistiques Export » sont en cours d'ajout.",
    heureDernierMessage: "Hier",
    nonLus: 1,
    referenceDemande: "DEM-0043",
  },
  {
    id: "conv-04",
    type: "groupe",
    nom: "Direction Générale",
    participants: ["usr-dgc-01", "agt-02", "agt-06"],
    dernierMessage: "Merci à tous pour la synthèse trimestrielle.",
    heureDernierMessage: "18 déc.",
    nonLus: 0,
  },
  {
    id: "conv-05",
    type: "directe",
    nom: "Sylvie Obiang",
    participants: ["usr-dgc-01", "agt-04"],
    dernierMessage: "Bien reçu le modèle PDF pour l'inspection.",
    heureDernierMessage: "17 déc.",
    nonLus: 0,
  },
  {
    id: "conv-06",
    type: "directe",
    nom: "Fabrice Ondo",
    participants: ["usr-dgc-01", "agt-07"],
    dernierMessage: "On fait le point lundi matin sur le dossier PME-PMI.",
    heureDernierMessage: "15 déc.",
    nonLus: 0,
  },
];

const MESSAGES_MOCK: Message[] = [
  {
    id: "msg-01",
    conversationId: "conv-01",
    auteurId: "agt-02",
    auteurNom: "Célestin Mboumba",
    texte: "Bonjour Marc-Antoine, est-ce que les relevés de décembre sont consolidés ?",
    date: "10:30",
    jour: "Aujourd'hui",
    statut: "lu",
  },
  {
    id: "msg-02",
    conversationId: "conv-01",
    auteurId: "usr-dgc-01",
    auteurNom: "Marc-Antoine Ndong",
    texte: "Bonjour Chef, oui la version provisoire est prête. Je vous l'envoie pour relecture.",
    date: "10:35",
    jour: "Aujourd'hui",
    statut: "lu",
  },
  {
    id: "msg-03",
    conversationId: "conv-01",
    auteurId: "usr-dgc-01",
    auteurNom: "Marc-Antoine Ndong",
    texte: "Voici la note préparatoire au format PDF.",
    date: "10:36",
    jour: "Aujourd'hui",
    statut: "lu",
    pieceJointe: {
      nom: "Note_Synthese_Mercuriale_Dec2026.pdf",
      taille: "1,2 Mo",
      tailleOctets: 1258291,
      format: "PDF",
    },
  },
  {
    id: "msg-04",
    conversationId: "conv-01",
    auteurId: "agt-02",
    auteurNom: "Célestin Mboumba",
    texte: "Peux-tu vérifier le tableau de la mercuriale avant 15h ?",
    date: "10:42",
    jour: "Aujourd'hui",
    statut: "envoyé",
  },
  {
    id: "msg-05",
    conversationId: "conv-02",
    auteurId: "agt-03",
    auteurNom: "Nadine Moussavou",
    texte: "Bonjour l'équipe, la maintenance des sauvegardes est programmée samedi à 07h00.",
    date: "08:50",
    jour: "Aujourd'hui",
    statut: "lu",
  },
  {
    id: "msg-06",
    conversationId: "conv-02",
    auteurId: "agt-03",
    auteurNom: "Nadine Moussavou",
    texte: "La sauvegarde nocturne s'est terminée sans erreur.",
    date: "09:15",
    jour: "Aujourd'hui",
    statut: "envoyé",
  },
  {
    id: "msg-07",
    conversationId: "conv-03",
    auteurId: "usr-dgc-01",
    auteurNom: "Marc-Antoine Ndong",
    texte: "Bonjour Nadine, je te relance concernant la demande DEM-0043 pour le dossier Export.",
    date: "15:10",
    jour: "Hier",
    statut: "lu",
  },
  {
    id: "msg-08",
    conversationId: "conv-03",
    auteurId: "agt-03",
    auteurNom: "Nadine Moussavou",
    texte: "Les droits sur « Statistiques Export » sont en cours d'ajout.",
    date: "16:02",
    jour: "Hier",
    statut: "envoyé",
  },
  {
    id: "msg-09",
    conversationId: "conv-04",
    auteurId: "agt-06",
    auteurNom: "Hélène Nzeng",
    texte: "Merci à tous pour la synthèse trimestrielle.",
    date: "11:20",
    jour: "18 déc. 2026",
    statut: "lu",
  },
  {
    id: "msg-10",
    conversationId: "conv-05",
    auteurId: "agt-04",
    auteurNom: "Sylvie Obiang",
    texte: "Bien reçu le modèle PDF pour l'inspection.",
    date: "14:05",
    jour: "17 déc. 2026",
    statut: "lu",
  },
  {
    id: "msg-11",
    conversationId: "conv-06",
    auteurId: "agt-07",
    auteurNom: "Fabrice Ondo",
    texte: "On fait le point lundi matin sur le dossier PME-PMI.",
    date: "09:40",
    jour: "15 déc. 2026",
    statut: "lu",
  },
];

const DOSSIERS_ACCES_MOCK: DossierAcces[] = [
  {
    id: "aex-01",
    numero: "AEX-0001",
    conversationId: "conv-03",
    conversationNom: "DEM-0043 · Nadine Moussavou",
    motif: "Enquête interne",
    referenceAutorisation: "DIR-DGC/2026/084",
    justification:
      "Vérification exceptionnelle suite à un signalement formel de contradiction sur l'attribution de droits d'accès au dossier Statistiques Export.",
    demandeur: "Nadine Moussavou",
    validateur: "Hélène Nzeng",
    statut: "Approuvé",
    dateCreation: "20 déc. 2026 · 10:00",
    dateExpiration: "22 déc. 2026 · 10:00",
  },
  {
    id: "aex-02",
    numero: "AEX-0002",
    conversationId: "conv-01",
    conversationNom: "Célestin Mboumba",
    motif: "Litige grave",
    referenceAutorisation: "DIR-DGC/2026/091",
    justification:
      "Demande de consultation encadrée dans le cadre d'un désaccord administratif documenté nécessitant la revue des échanges professionnels.",
    demandeur: "Nadine Moussavou",
    statut: "En attente",
    dateCreation: "21 déc. 2026 · 08:30",
  },
];

export function getConversations(): Conversation[] {
  return CONVERSATIONS_MOCK;
}

export function getMessages(conversationId: string): Message[] {
  return MESSAGES_MOCK.filter((m) => m.conversationId === conversationId);
}

export function getParticipants(conversationId: string): string[] {
  return (
    CONVERSATIONS_MOCK.find((c) => c.id === conversationId)?.participants ?? []
  );
}

export function rechercherMessages(texte: string): Message[] {
  const q = texte.trim().toLowerCase();
  if (!q) return [];
  return MESSAGES_MOCK.filter((m) => m.texte.toLowerCase().includes(q));
}

export function getNonLusTotal(): number {
  return CONVERSATIONS_MOCK.reduce((total, c) => total + c.nonLus, 0);
}

export function getDossiersAcces(): DossierAcces[] {
  return DOSSIERS_ACCES_MOCK;
}
