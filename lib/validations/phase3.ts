import { z } from "zod";
import { FORMATS_AUTORISES } from "@/lib/validations/documents";

export const DELAIS_RAPPEL = ["15 min", "1 h", "24 h"] as const;

export const reunionSchema = z.object({
  titre: z
    .string()
    .trim()
    .min(5, "Le titre doit contenir au moins 5 caractères.")
    .max(120, "Le titre ne peut pas dépasser 120 caractères."),
  service: z.string().trim().min(2, "Veuillez sélectionner un service."),
  dateIso: z
    .string()
    .trim()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Veuillez choisir une date valide."),
  heureDebut: z
    .string()
    .trim()
    .regex(/^\d{2}:\d{2}$/, "Heure de début invalide."),
  heureFin: z
    .string()
    .trim()
    .regex(/^\d{2}:\d{2}$/, "Heure de fin invalide."),
  lieu: z
    .string()
    .trim()
    .min(3, "Veuillez indiquer un lieu ou une salle."),
  lienExterne: z
    .string()
    .trim()
    .optional()
    .refine(
      (val) => !val || val.startsWith("https://") || val.startsWith("http://"),
      "Le lien externe doit commencer par https:// ou http://"
    ),
  ordreDuJour: z
    .string()
    .trim()
    .min(10, "L'ordre du jour doit contenir au moins 10 caractères.")
    .max(800, "L'ordre du jour est trop long."),
  rappelDelai: z.enum(DELAIS_RAPPEL),
  participantsIds: z
    .array(z.string())
    .min(1, "Veuillez sélectionner au moins un participant."),
});

export type ReunionFormValues = z.infer<typeof reunionSchema>;

export const CATEGORIES_VALIDATION = [
  "Note de service",
  "Rapport d'activité",
  "Procédure",
  "Circulaire",
  "Étude statistique",
] as const;

export const depotValidationSchema = z.object({
  titre: z
    .string()
    .trim()
    .min(5, "Le titre doit contenir au moins 5 caractères.")
    .max(120, "Le titre est trop long."),
  nomFichier: z
    .string()
    .trim()
    .min(3, "Veuillez indiquer un nom de fichier."),
  categorie: z.enum(CATEGORIES_VALIDATION),
  service: z.string().trim().min(2, "Veuillez sélectionner un service."),
  format: z.enum(FORMATS_AUTORISES),
  taille: z.string().trim().min(2, "Taille invalide."),
  description: z
    .string()
    .trim()
    .min(10, "La description doit contenir au moins 10 caractères.")
    .max(500, "Description trop longue."),
});

export type DepotValidationValues = z.infer<typeof depotValidationSchema>;

export const refusValidationSchema = z.object({
  commentaire: z
    .string()
    .trim()
    .min(
      10,
      "Un commentaire motivé (10 caractères minimum) est obligatoire pour refuser."
    )
    .max(600, "Le commentaire est trop long."),
});
