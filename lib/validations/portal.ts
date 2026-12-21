import { z } from "zod";

export const CATEGORIES_DEMANDE = [
  "Droits & Accès",
  "Matériel & Poste",
  "Logiciel métier",
  "Réseau & Messagerie",
  "Autre",
] as const;

export const PRIORITES_DEMANDE = ["Normale", "Haute", "Urgente"] as const;

export const nouvelleDemandeSchema = z.object({
  objet: z
    .string()
    .trim()
    .min(5, "L'objet doit contenir au moins 5 caractères.")
    .max(120, "L'objet est trop long."),
  categorie: z.enum(CATEGORIES_DEMANDE),
  priorite: z.enum(PRIORITES_DEMANDE),
  description: z
    .string()
    .trim()
    .min(10, "Veuillez décrire votre besoin en au moins 10 caractères.")
    .max(1000, "Description trop longue."),
});

export type NouvelleDemandeValues = z.infer<typeof nouvelleDemandeSchema>;

export const ROLES_UTILISATEUR = [
  "Agent",
  "Responsable de service",
  "Administrateur SI",
] as const;

export const nouveauCompteSchema = z.object({
  nomComplet: z
    .string()
    .trim()
    .min(3, "Le nom complet doit contenir au moins 3 caractères.")
    .max(80, "Le nom complet est trop long."),
  email: z
    .string()
    .trim()
    .email("Veuillez saisir une adresse e-mail valide."),
  poste: z
    .string()
    .trim()
    .min(2, "Veuillez renseigner le poste.")
    .max(80, "Intitulé de poste trop long."),
  service: z.string().trim().min(2, "Veuillez sélectionner un service."),
  role: z.enum(ROLES_UTILISATEUR),
});

export type NouveauCompteValues = z.infer<typeof nouveauCompteSchema>;
