import { z } from "zod";
import {
  FORMATS_AUTORISES,
  TAILLE_MAX_OCTETS,
} from "@/lib/validations/documents";

export const MOTIFS_ACCES_EXCEPTIONNEL = [
  "Litige grave",
  "Enquête interne",
  "Injonction d'une autorité",
] as const;

export const pieceJointeMessageSchema = z.object({
  nom: z.string().trim().min(1, "Nom de fichier invalide."),
  format: z.enum(FORMATS_AUTORISES, {
    message: "Format refusé. Seuls PDF, Word et Excel sont acceptés.",
  }),
  tailleOctets: z
    .number()
    .positive("Le fichier est vide.")
    .max(TAILLE_MAX_OCTETS, "La pièce jointe dépasse la limite de 10 Mo."),
});

export const dossierAccesSchema = z.object({
  conversationId: z
    .string()
    .trim()
    .min(1, "Veuillez sélectionner la conversation visée."),
  motif: z.enum(MOTIFS_ACCES_EXCEPTIONNEL, {
    message: "Veuillez choisir un motif dans la liste.",
  }),
  referenceAutorisation: z
    .string()
    .trim()
    .min(3, "La référence de l'autorisation écrite est obligatoire."),
  autorisationJointe: z.boolean().refine((val) => val === true, {
    message: "Vous devez confirmer que l'autorisation écrite de la Direction est jointe.",
  }),
  justification: z
    .string()
    .trim()
    .min(
      50,
      "Le texte justificatif doit contenir au moins 50 caractères."
    ),
});

export type DossierAccesFormValues = z.infer<typeof dossierAccesSchema>;
