"use client";

import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from "react";
import type {
  Actualite,
  CommentaireActualite,
  ReactionType,
  RoleUtilisateur,
  StatutActualite,
  UtilisateurCourant,
} from "@/types/portal";
import type { ActualiteFormValues } from "@/lib/validations/actualites";

interface NewsStoreContextValue {
  actualites: Actualite[];
  roleSimule: RoleUtilisateur;
  setRoleSimule: (role: RoleUtilisateur) => void;
  peutGererEdition: boolean;
  creerActualite: (
    values: ActualiteFormValues,
    statut: StatutActualite,
    auteur: string
  ) => Actualite;
  modifierActualite: (
    id: string,
    values: ActualiteFormValues,
    statut: StatutActualite
  ) => Actualite | null;
  changerStatut: (id: string, statut: StatutActualite) => void;
  supprimerActualite: (id: string) => void;
  basculerReaction: (id: string, reaction: ReactionType) => void;
  ajouterCommentaire: (
    id: string,
    contenu: string,
    utilisateur: UtilisateurCourant
  ) => void;
}

const NewsStoreContext = createContext<NewsStoreContextValue | null>(null);

function genererSlug(titre: string): string {
  const base = titre
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
  return `${base || "actualite"}-${Date.now().toString().slice(-4)}`;
}

function parserTags(raw?: string): string[] {
  if (!raw) return [];
  return raw
    .split(",")
    .map((t) => t.trim().toLowerCase())
    .filter(Boolean)
    .slice(0, 6);
}

export function NewsStoreProvider({
  initialActualites,
  initialRole,
  children,
}: {
  initialActualites: Actualite[];
  initialRole: RoleUtilisateur;
  children: ReactNode;
}) {
  const [actualites, setActualites] = useState<Actualite[]>(initialActualites);
  const [roleSimule, setRoleSimule] = useState<RoleUtilisateur>(initialRole);
  const [reactionsActives, setReactionsActives] = useState<
    Record<string, boolean>
  >({});

  const peutGererEdition =
    roleSimule === "Responsable de service" ||
    roleSimule === "Administrateur SI";

  function creerActualite(
    values: ActualiteFormValues,
    statut: StatutActualite,
    auteur: string
  ): Actualite {
    const nouvelle: Actualite = {
      id: `act-${Date.now()}`,
      slug: genererSlug(values.titre),
      titre: values.titre,
      resume: values.resume,
      contenu: values.contenu,
      categorie: values.categorie,
      statut,
      acces: values.acces,
      serviceCible:
        values.acces === "Service"
          ? values.serviceCible || "Service concerné"
          : undefined,
      imageCouverture: values.imageCouverture,
      auteur,
      datePublication: "Aujourd'hui",
      epinglee: values.epinglee,
      tags: parserTags(values.tags),
      reactions: { utile: 0, important: 0, lu: 1 },
      commentaires: [],
    };
    setActualites((prev) => [nouvelle, ...prev]);
    return nouvelle;
  }

  function modifierActualite(
    id: string,
    values: ActualiteFormValues,
    statut: StatutActualite
  ): Actualite | null {
    let modifiee: Actualite | null = null;
    setActualites((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        modifiee = {
          ...item,
          titre: values.titre,
          resume: values.resume,
          contenu: values.contenu,
          categorie: values.categorie,
          statut,
          acces: values.acces,
          serviceCible:
            values.acces === "Service"
              ? values.serviceCible || "Service concerné"
              : undefined,
          imageCouverture: values.imageCouverture,
          epinglee: values.epinglee,
          tags: parserTags(values.tags),
        };
        return modifiee;
      })
    );
    return modifiee;
  }

  function changerStatut(id: string, statut: StatutActualite) {
    setActualites((prev) =>
      prev.map((item) => (item.id === id ? { ...item, statut } : item))
    );
  }

  function supprimerActualite(id: string) {
    setActualites((prev) => prev.filter((item) => item.id !== id));
  }

  function basculerReaction(id: string, reaction: ReactionType) {
    const key = `${id}:${reaction}`;
    const dejaActive = Boolean(reactionsActives[key]);
    setReactionsActives((prev) => ({ ...prev, [key]: !dejaActive }));
    setActualites((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const delta = dejaActive ? -1 : 1;
        return {
          ...item,
          reactions: {
            ...item.reactions,
            [reaction]: Math.max(0, item.reactions[reaction] + delta),
          },
        };
      })
    );
  }

  function ajouterCommentaire(
    id: string,
    contenu: string,
    utilisateur: UtilisateurCourant
  ) {
    const nouveau: CommentaireActualite = {
      id: `com-${Date.now()}`,
      auteur: utilisateur.nomComplet,
      role: roleSimule,
      date: "À l'instant",
      contenu,
    };
    setActualites((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, commentaires: [...item.commentaires, nouveau] }
          : item
      )
    );
  }

  return (
    <NewsStoreContext.Provider
      value={{
        actualites,
        roleSimule,
        setRoleSimule,
        peutGererEdition,
        creerActualite,
        modifierActualite,
        changerStatut,
        supprimerActualite,
        basculerReaction,
        ajouterCommentaire,
      }}
    >
      {children}
    </NewsStoreContext.Provider>
  );
}

export function useNewsStore(): NewsStoreContextValue {
  const ctx = useContext(NewsStoreContext);
  if (!ctx) {
    throw new Error(
      "useNewsStore doit être utilisé à l'intérieur de NewsStoreProvider."
    );
  }
  return ctx;
}
