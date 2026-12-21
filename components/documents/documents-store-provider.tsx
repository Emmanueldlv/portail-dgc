"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import type {
  DocumentItem,
  DossierDocument,
  NiveauAcces,
  RoleUtilisateur,
  UtilisateurCourant,
} from "@/types/portal";
import {
  formaterTaille,
  type NouveauDossierValues,
  type UploadDocumentValues,
} from "@/lib/validations/documents";

interface DocumentsStoreValue {
  dossiers: DossierDocument[];
  documents: DocumentItem[];
  roleSimule: RoleUtilisateur;
  setRoleSimule: (role: RoleUtilisateur) => void;
  peutGererService: boolean;
  peutVoirRestreint: boolean;
  ajouterDocument: (
    values: UploadDocumentValues,
    utilisateur: UtilisateurCourant
  ) => DocumentItem;
  creerDossier: (
    values: NouveauDossierValues,
    utilisateur: UtilisateurCourant
  ) => DossierDocument;
  supprimerDocument: (id: string) => void;
  changerAccesDocument: (id: string, acces: NiveauAcces) => void;
}

const DocumentsStoreContext = createContext<DocumentsStoreValue | null>(null);

export function DocumentsStoreProvider({
  initialDossiers,
  initialDocuments,
  initialRole,
  children,
}: {
  initialDossiers: DossierDocument[];
  initialDocuments: DocumentItem[];
  initialRole: RoleUtilisateur;
  children: ReactNode;
}) {
  const [dossiers, setDossiers] = useState<DossierDocument[]>(initialDossiers);
  const [documents, setDocuments] = useState<DocumentItem[]>(initialDocuments);
  const [roleSimule, setRoleSimule] = useState<RoleUtilisateur>(initialRole);

  const peutGererService =
    roleSimule === "Responsable de service" ||
    roleSimule === "Administrateur SI";
  const peutVoirRestreint = roleSimule === "Administrateur SI";

  function ajouterDocument(
    values: UploadDocumentValues,
    utilisateur: UtilisateurCourant
  ): DocumentItem {
    const nouveau: DocumentItem = {
      id: `doc-${Date.now()}`,
      nom: values.nom,
      dossierId: values.dossierId,
      format: values.format,
      taille: formaterTaille(values.tailleOctets),
      tailleOctets: values.tailleOctets,
      acces: values.acces,
      service: utilisateur.service,
      ajoutePar: utilisateur.nomComplet,
      dateAjout: "À l'instant",
      description: values.description || undefined,
    };
    setDocuments((prev) => [nouveau, ...prev]);
    return nouveau;
  }

  function creerDossier(
    values: NouveauDossierValues,
    utilisateur: UtilisateurCourant
  ): DossierDocument {
    const nouveau: DossierDocument = {
      id: `dos-${Date.now()}`,
      nom: values.nom,
      parentId: values.parentId,
      acces: values.acces,
      service: values.acces === "Service" ? utilisateur.service : undefined,
    };
    setDossiers((prev) => [...prev, nouveau]);
    return nouveau;
  }

  function supprimerDocument(id: string) {
    setDocuments((prev) => prev.filter((item) => item.id !== id));
  }

  function changerAccesDocument(id: string, acces: NiveauAcces) {
    setDocuments((prev) =>
      prev.map((item) => (item.id === id ? { ...item, acces } : item))
    );
  }

  return (
    <DocumentsStoreContext.Provider
      value={{
        dossiers,
        documents,
        roleSimule,
        setRoleSimule,
        peutGererService,
        peutVoirRestreint,
        ajouterDocument,
        creerDossier,
        supprimerDocument,
        changerAccesDocument,
      }}
    >
      {children}
    </DocumentsStoreContext.Provider>
  );
}

export function useDocumentsStore(): DocumentsStoreValue {
  const ctx = useContext(DocumentsStoreContext);
  if (!ctx) {
    throw new Error(
      "useDocumentsStore doit être utilisé dans DocumentsStoreProvider."
    );
  }
  return ctx;
}
