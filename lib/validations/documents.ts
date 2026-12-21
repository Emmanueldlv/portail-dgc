import { z } from "zod";

export const TAILLE_MAX_OCTETS = 10 * 1024 * 1024; // 10 Mo

export const FORMATS_AUTORISES = ["PDF", "Word", "Excel"] as const;

export const NIVEAUX_ACCES_DOCUMENT = ["Tous", "Service", "Restreint"] as const;

export function detecterFormatDepuisNom(
  nomFichier: string
): "PDF" | "Word" | "Excel" | null {
  const lower = nomFichier.toLowerCase();
  if (lower.endsWith(".pdf")) return "PDF";
  if (lower.endsWith(".doc") || lower.endsWith(".docx")) return "Word";
  if (lower.endsWith(".xls") || lower.endsWith(".xlsx")) return "Excel";
  return null;
}

export function formaterTaille(octets: number): string {
  if (octets < 1024) return `${octets} o`;
  if (octets < 1024 * 1024) return `${Math.round(octets / 1024)} Ko`;
  return `${(octets / (1024 * 1024)).toFixed(1).replace(".", ",")} Mo`;
}

export const uploadDocumentSchema = z.object({
  nom: z
    .string()
    .trim()
    .min(3, "Le nom du document doit contenir au moins 3 caractères.")
    .max(140, "Le nom du document est trop long."),
  dossierId: z.string().trim().min(1, "Veuillez choisir un dossier."),
  acces: z.enum(NIVEAUX_ACCES_DOCUMENT, {
    message: "Veuillez sélectionner un niveau d'accès.",
  }),
  format: z.enum(FORMATS_AUTORISES, {
    message: "Format non autorisé. Utilisez PDF, Word ou Excel.",
  }),
  tailleOctets: z
    .number()
    .positive("Le fichier semble vide.")
    .max(
      TAILLE_MAX_OCTETS,
      "Le fichier dépasse la limite autorisée de 10 Mo."
    ),
  description: z.string().trim().max(260, "Description trop longue.").optional(),
});

export type UploadDocumentValues = z.infer<typeof uploadDocumentSchema>;

export const nouveauDossierSchema = z.object({
  nom: z
    .string()
    .trim()
    .min(2, "Le nom du dossier doit contenir au moins 2 caractères.")
    .max(60, "Le nom du dossier est trop long."),
  parentId: z.string().nullable(),
  acces: z.enum(NIVEAUX_ACCES_DOCUMENT),
});

export type NouveauDossierValues = z.infer<typeof nouveauDossierSchema>;
