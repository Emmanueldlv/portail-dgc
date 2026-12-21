import { z } from "zod";

export const CATEGORIES_ACTUALITE = [
  "Note de service",
  "Information SI",
  "Procédure",
  "Événement",
] as const;

export const NIVEAUX_ACCES = ["Tous", "Service", "Restreint"] as const;

export const actualiteSchema = z.object({
  titre: z
    .string()
    .trim()
    .min(6, "Le titre doit contenir au moins 6 caractères.")
    .max(160, "Le titre ne peut pas dépasser 160 caractères."),
  resume: z
    .string()
    .trim()
    .min(15, "Le résumé doit contenir au moins 15 caractères.")
    .max(320, "Le résumé ne peut pas dépasser 320 caractères."),
  categorie: z.enum(CATEGORIES_ACTUALITE, {
    message: "Veuillez sélectionner une catégorie valide.",
  }),
  acces: z.enum(NIVEAUX_ACCES, {
    message: "Veuillez sélectionner un niveau d'accès.",
  }),
  serviceCible: z.string().trim().optional(),
  imageCouverture: z
    .string()
    .trim()
    .min(1, "Veuillez choisir ou importer une image de couverture."),
  contenu: z
    .string()
    .trim()
    .min(20, "Le contenu doit contenir au moins 20 caractères.")
    .max(8000, "Le contenu est trop long (8 000 caractères maximum)."),
  epinglee: z.boolean(),
  tags: z.string().trim().optional(),
});

export type ActualiteFormValues = z.infer<typeof actualiteSchema>;

export const commentaireSchema = z.object({
  contenu: z
    .string()
    .trim()
    .min(3, "Le commentaire doit contenir au moins 3 caractères.")
    .max(600, "Le commentaire ne peut pas dépasser 600 caractères."),
});

export type CommentaireFormValues = z.infer<typeof commentaireSchema>;
