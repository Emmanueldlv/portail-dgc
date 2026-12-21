"use client";

import { useMemo, useState, type ChangeEvent, type FormEvent } from "react";
import {
  Check,
  ChevronRight,
  Copy,
  Download,
  FileSpreadsheet,
  FileText,
  Folder,
  FolderOpen,
  FolderPlus,
  Info,
  Lock,
  RotateCcw,
  Search,
  Trash2,
  Upload,
} from "lucide-react";
import type {
  DocumentItem,
  FormatDocument,
  NiveauAcces,
  RoleUtilisateur,
  UtilisateurCourant,
} from "@/types/portal";
import { AccessBadge } from "@/components/dashboard/status-badges";
import { useDocumentsStore } from "@/components/documents/documents-store-provider";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  detecterFormatDepuisNom,
  FORMATS_AUTORISES,
  formaterTaille,
  NIVEAUX_ACCES_DOCUMENT,
  nouveauDossierSchema,
  TAILLE_MAX_OCTETS,
  uploadDocumentSchema,
} from "@/lib/validations/documents";

const ROLES_SIMULES: RoleUtilisateur[] = [
  "Agent",
  "Responsable de service",
  "Administrateur SI",
];

const STYLE_FORMAT: Record<FormatDocument, string> = {
  PDF: "border-red-200 bg-red-50 text-red-700",
  Word: "border-sky-200 bg-sky-50 text-sky-700",
  Excel: "border-emerald-200 bg-emerald-50 text-emerald-700",
};

export function DocumentsView({
  utilisateur,
}: {
  utilisateur: UtilisateurCourant;
}) {
  const {
    dossiers,
    documents,
    roleSimule,
    setRoleSimule,
    peutGererService,
    peutVoirRestreint,
    ajouterDocument,
    creerDossier,
    supprimerDocument,
  } = useDocumentsStore();

  const [dossierActifId, setDossierActifId] = useState<string | null>(null);
  const [recherche, setRecherche] = useState("");
  const [filtreFormat, setFiltreFormat] = useState<"Tous" | FormatDocument>(
    "Tous"
  );
  const [filtreAcces, setFiltreAcces] = useState<"Tous" | NiveauAcces>("Tous");

  const [modaleUploadOuverte, setModaleUploadOuverte] = useState(false);
  const [modaleDossierOuverte, setModaleDossierOuverte] = useState(false);
  const [docATelecharger, setDocATelecharger] = useState<DocumentItem | null>(
    null
  );
  const [lienCopie, setLienCopie] = useState(false);
  const [docASupprimer, setDocASupprimer] = useState<DocumentItem | null>(null);

  // État du formulaire de téléversement
  const [uploadNom, setUploadNom] = useState("");
  const [uploadDossierId, setUploadDossierId] = useState(
    dossiers[0]?.id ?? "dos-notes"
  );
  const [uploadAcces, setUploadAcces] = useState<NiveauAcces>("Service");
  const [uploadFormat, setUploadFormat] = useState<FormatDocument>("PDF");
  const [uploadTailleOctets, setUploadTailleOctets] = useState<number>(0);
  const [uploadDescription, setUploadDescription] = useState("");
  const [erreurUpload, setErreurUpload] = useState<string | null>(null);

  // État du formulaire de nouveau dossier
  const [nomNouveauDossier, setNomNouveauDossier] = useState("");
  const [accesNouveauDossier, setAccesNouveauDossier] =
    useState<NiveauAcces>("Service");
  const [erreurDossier, setErreurDossier] = useState<string | null>(null);

  const dossiersVisibles = useMemo(
    () =>
      dossiers.filter((dos) =>
        dos.acces === "Restreint" ? peutVoirRestreint : true
      ),
    [dossiers, peutVoirRestreint]
  );

  const dossiersRacines = useMemo(
    () => dossiersVisibles.filter((d) => d.parentId === null),
    [dossiersVisibles]
  );

  function getSousDossiers(parentId: string) {
    return dossiersVisibles.filter((d) => d.parentId === parentId);
  }

  function getNomDossier(dossierId: string) {
    return dossiers.find((d) => d.id === dossierId)?.nom ?? "Dossier";
  }

  function getIdsDescendants(id: string): string[] {
    const enfants = dossiers.filter((d) => d.parentId === id);
    return [id, ...enfants.flatMap((e) => getIdsDescendants(e.id))];
  }

  const documentsFiltres = useMemo(() => {
    const q = recherche.trim().toLowerCase();
    const idsAutorises = dossierActifId
      ? new Set(getIdsDescendants(dossierActifId))
      : null;

    return documents.filter((doc) => {
      if (doc.acces === "Restreint" && !peutVoirRestreint) return false;
      if (idsAutorises && !idsAutorises.has(doc.dossierId)) return false;
      if (filtreFormat !== "Tous" && doc.format !== filtreFormat) return false;
      if (filtreAcces !== "Tous" && doc.acces !== filtreAcces) return false;

      if (!q) return true;
      return (
        doc.nom.toLowerCase().includes(q) ||
        doc.ajoutePar.toLowerCase().includes(q) ||
        (doc.description?.toLowerCase().includes(q) ?? false)
      );
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    documents,
    dossiers,
    dossierActifId,
    recherche,
    filtreFormat,
    filtreAcces,
    peutVoirRestreint,
  ]);

  const dossierActif = dossierActifId
    ? dossiersVisibles.find((d) => d.id === dossierActifId) ?? null
    : null;

  const filtresActifs =
    recherche.trim() !== "" ||
    filtreFormat !== "Tous" ||
    filtreAcces !== "Tous" ||
    dossierActifId !== null;

  function reinitialiserFiltres() {
    setRecherche("");
    setFiltreFormat("Tous");
    setFiltreAcces("Tous");
    setDossierActifId(null);
  }

  function handleSelectionFichier(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    const format = detecterFormatDepuisNom(file.name);
    if (!format) {
      setErreurUpload(
        "Format non autorisé. Seuls les fichiers PDF, Word (.doc/.docx) et Excel (.xls/.xlsx) sont acceptés."
      );
      setUploadTailleOctets(0);
      return;
    }

    if (file.size > TAILLE_MAX_OCTETS) {
      setErreurUpload(
        `Le fichier pèse ${formaterTaille(file.size)} et dépasse la limite de 10 Mo.`
      );
      setUploadTailleOctets(0);
      return;
    }

    setErreurUpload(null);
    setUploadNom(file.name);
    setUploadFormat(format);
    setUploadTailleOctets(file.size);
  }

  function handleSubmitUpload(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const parsed = uploadDocumentSchema.safeParse({
      nom: uploadNom,
      dossierId: uploadDossierId,
      acces: uploadAcces,
      format: uploadFormat,
      tailleOctets: uploadTailleOctets,
      description: uploadDescription,
    });

    if (!parsed.success) {
      setErreurUpload(
        parsed.error.issues[0]?.message ?? "Formulaire invalide."
      );
      return;
    }

    ajouterDocument(parsed.data, utilisateur);
    setModaleUploadOuverte(false);
    setUploadNom("");
    setUploadDescription("");
    setUploadTailleOctets(0);
    setErreurUpload(null);
  }

  function handleSubmitDossier(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const parsed = nouveauDossierSchema.safeParse({
      nom: nomNouveauDossier,
      parentId: dossierActifId,
      acces: accesNouveauDossier,
    });

    if (!parsed.success) {
      setErreurDossier(
        parsed.error.issues[0]?.message ?? "Nom de dossier invalide."
      );
      return;
    }

    const cree = creerDossier(parsed.data, utilisateur);
    setDossierActifId(cree.id);
    setNomNouveauDossier("");
    setErreurDossier(null);
    setModaleDossierOuverte(false);
  }

  const lienTemporaire = docATelecharger
    ? `https://storage.portail-dgc.local/signed/${docATelecharger.id}?exp=900&token=demo`
    : "";

  function copierLien() {
    if (!lienTemporaire) return;
    navigator.clipboard?.writeText(lienTemporaire).catch(() => undefined);
    setLienCopie(true);
    setTimeout(() => setLienCopie(false), 1800);
  }

  return (
    <div className="space-y-6">
      {/* En-tête */}
      <section className="flex flex-col justify-between gap-4 rounded-xl border border-[#DFE3E8] bg-white p-4 shadow-xs sm:flex-row sm:items-center sm:p-6">
        <div className="min-w-0 space-y-1">
          <p className="text-xs font-semibold tracking-wide text-[#0F766E] uppercase">
            Espace documentaire
          </p>
          <h1 className="break-words text-xl font-semibold tracking-tight text-[#0F172A] sm:text-2xl">
            Documents partagés
          </h1>
          <p className="text-sm text-[#475569]">
            Arborescence centralisée (PDF, Word, Excel — 10 Mo max).
            Téléchargement par lien temporaire.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {peutGererService && (
            <Button
              type="button"
              variant="outline"
              onClick={() => setModaleDossierOuverte(true)}
              className="h-9 gap-2 border-[#DFE3E8] bg-white text-[#0F172A]"
            >
              <FolderPlus className="size-4" aria-hidden="true" />
              <span>Nouveau dossier</span>
            </Button>
          )}
          <Button
            type="button"
            onClick={() => {
              setUploadDossierId(dossierActifId ?? dossiers[0]?.id ?? "");
              setModaleUploadOuverte(true);
            }}
            className="h-9 gap-2 rounded-lg bg-[#0F766E] px-4 text-sm font-medium text-white hover:bg-[#0D655E]"
          >
            <Upload className="size-4" aria-hidden="true" />
            <span>Téléverser un document</span>
          </Button>
        </div>
      </section>

      {/* Bandeau simulation de rôle UI */}
      <div className="flex flex-col justify-between gap-3 rounded-xl border border-[#DFE3E8] bg-white px-4 py-3 text-xs text-[#475569] sm:flex-row sm:items-center">
        <div className="flex items-start gap-2 sm:items-center">
          <Info
            className="mt-0.5 size-4 shrink-0 text-[#0F766E] sm:mt-0"
            aria-hidden="true"
          />
          <p>
            <span className="font-medium text-[#0F172A]">
              Aperçu des permissions UI uniquement :
            </span>{" "}
            les documents <strong>Restreint</strong> et les actions de gestion
            s&apos;adaptent au rôle sélectionné (aucun stockage serveur branché).
          </p>
        </div>

        <div className="flex w-full shrink-0 items-center justify-between gap-2 sm:w-auto sm:justify-end">
          <label
            htmlFor="role-doc-simule"
            className="font-medium whitespace-nowrap text-[#0F172A]"
          >
            Rôle simulé :
          </label>
          <select
            id="role-doc-simule"
            value={roleSimule}
            onChange={(e) => {
              setRoleSimule(e.target.value as RoleUtilisateur);
              setDossierActifId(null);
            }}
            className="h-9 flex-1 rounded-lg border border-[#DFE3E8] bg-[#F5F6F8] px-2.5 text-xs font-medium text-[#0F172A] focus:border-[#0F766E] focus:outline-none sm:h-8 sm:flex-none"
          >
            {ROLES_SIMULES.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Corps principal : arborescence + liste */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Arborescence des dossiers */}
        <Card className="min-w-0 rounded-xl border-[#DFE3E8] bg-white shadow-xs lg:col-span-4 xl:col-span-3">
          <CardHeader className="border-b border-[#DFE3E8] px-4 py-3.5">
            <CardTitle className="text-sm font-semibold text-[#0F172A]">
              Dossiers
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-1 p-2.5">
            <button
              type="button"
              onClick={() => setDossierActifId(null)}
              className={`flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm font-medium transition-colors ${
                dossierActifId === null
                  ? "bg-[#F0FDFA] text-[#0F766E]"
                  : "text-[#475569] hover:bg-[#F5F6F8] hover:text-[#0F172A]"
              }`}
            >
              <FolderOpen className="size-4 shrink-0" aria-hidden="true" />
              <span className="break-words">Tous les documents</span>
            </button>

            {dossiersRacines.map((racine) => {
              const enfants = getSousDossiers(racine.id);
              const actif = dossierActifId === racine.id;
              return (
                <div key={racine.id} className="space-y-0.5">
                  <button
                    type="button"
                    onClick={() => setDossierActifId(racine.id)}
                    className={`flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-sm font-medium transition-colors ${
                      actif
                        ? "bg-[#F0FDFA] text-[#0F766E]"
                        : "text-[#0F172A] hover:bg-[#F5F6F8]"
                    }`}
                  >
                    <span className="flex min-w-0 items-center gap-2">
                      <Folder
                        className="size-4 shrink-0 text-[#0F766E]"
                        aria-hidden="true"
                      />
                      <span className="break-words">{racine.nom}</span>
                    </span>
                    {racine.acces === "Restreint" && (
                      <Lock
                        className="size-3.5 shrink-0 text-amber-700"
                        aria-hidden="true"
                      />
                    )}
                  </button>

                  {enfants.length > 0 && (
                    <div className="ml-4 space-y-0.5 border-l border-[#DFE3E8] pl-2.5">
                      {enfants.map((enfant) => {
                        const enfantActif = dossierActifId === enfant.id;
                        return (
                          <button
                            key={enfant.id}
                            type="button"
                            onClick={() => setDossierActifId(enfant.id)}
                            className={`flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs font-medium transition-colors ${
                              enfantActif
                                ? "bg-[#F0FDFA] text-[#0F766E]"
                                : "text-[#475569] hover:bg-[#F5F6F8] hover:text-[#0F172A]"
                            }`}
                          >
                            <span className="flex min-w-0 items-center gap-1.5">
                              <ChevronRight
                                className="size-3 shrink-0 text-[#8492A6]"
                                aria-hidden="true"
                              />
                              <span className="break-words">{enfant.nom}</span>
                            </span>
                            {enfant.acces === "Restreint" && (
                              <Lock
                                className="size-3 shrink-0 text-amber-700"
                                aria-hidden="true"
                              />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </CardContent>
        </Card>

        {/* Recherche, filtres et liste des documents */}
        <div className="min-w-0 space-y-4 lg:col-span-8 xl:col-span-9">
          <div className="flex flex-col gap-3 rounded-xl border border-[#DFE3E8] bg-white p-3.5 shadow-xs sm:p-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative w-full lg:max-w-sm">
              <Search
                className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-[#8492A6]"
                aria-hidden="true"
              />
              <Input
                type="search"
                aria-label="Rechercher un document"
                placeholder="Rechercher un fichier ou un auteur..."
                value={recherche}
                onChange={(e) => setRecherche(e.target.value)}
                className="h-10 border-[#DFE3E8] bg-[#F5F6F8] pl-9 text-sm text-[#0F172A] placeholder:text-[#8492A6] focus-visible:border-[#0F766E] focus-visible:bg-white sm:h-9"
              />
            </div>

            <div className="grid grid-cols-1 gap-2 sm:flex sm:flex-wrap sm:items-center">
              <select
                aria-label="Filtrer par format"
                value={filtreFormat}
                onChange={(e) =>
                  setFiltreFormat(e.target.value as "Tous" | FormatDocument)
                }
                className="h-10 w-full rounded-lg border border-[#DFE3E8] bg-white px-3 text-sm text-[#0F172A] focus:border-[#0F766E] focus:outline-none sm:h-9 sm:w-auto"
              >
                <option value="Tous">Tous les formats</option>
                {FORMATS_AUTORISES.map((fmt) => (
                  <option key={fmt} value={fmt}>
                    {fmt}
                  </option>
                ))}
              </select>

              <select
                aria-label="Filtrer par niveau d'accès"
                value={filtreAcces}
                onChange={(e) =>
                  setFiltreAcces(e.target.value as "Tous" | NiveauAcces)
                }
                className="h-10 w-full rounded-lg border border-[#DFE3E8] bg-white px-3 text-sm text-[#0F172A] focus:border-[#0F766E] focus:outline-none sm:h-9 sm:w-auto"
              >
                <option value="Tous">Tous les accès</option>
                <option value="Service">Service</option>
                {peutVoirRestreint && (
                  <option value="Restreint">Restreint</option>
                )}
              </select>

              {filtresActifs && (
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={reinitialiserFiltres}
                  className="h-10 w-full gap-1.5 border-[#DFE3E8] text-[#475569] sm:h-9 sm:w-auto"
                >
                  <RotateCcw className="size-3.5" aria-hidden="true" />
                  <span>Réinitialiser</span>
                </Button>
              )}
            </div>
          </div>

          <Card className="min-w-0 rounded-xl border-[#DFE3E8] bg-white shadow-xs">
            <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-2 border-b border-[#DFE3E8] px-4 py-3.5 sm:px-5">
              <div className="min-w-0 space-y-0.5">
                <CardTitle className="break-words text-sm font-semibold text-[#0F172A]">
                  {dossierActif ? dossierActif.nom : "Tous les documents"}
                </CardTitle>
                <p className="text-xs text-[#8492A6]">
                  {documentsFiltres.length} fichier
                  {documentsFiltres.length > 1 ? "s" : ""} affiché
                  {documentsFiltres.length > 1 ? "s" : ""}
                </p>
              </div>
              {dossierActif && <AccessBadge acces={dossierActif.acces} />}
            </CardHeader>

            <CardContent className="divide-y divide-[#DFE3E8] p-0">
              {documentsFiltres.length === 0 ? (
                <div className="flex flex-col items-center justify-center px-6 py-12 text-center">
                  <FolderOpen
                    className="mb-3 size-8 text-[#8492A6]"
                    aria-hidden="true"
                  />
                  <p className="text-sm font-semibold text-[#0F172A]">
                    Aucun document trouvé
                  </p>
                  <p className="mt-1 text-xs text-[#475569]">
                    Ajustez vos filtres ou sélectionnez un autre dossier.
                  </p>
                </div>
              ) : (
                documentsFiltres.map((doc) => {
                  const Icone =
                    doc.format === "Excel" ? FileSpreadsheet : FileText;
                  return (
                    <div
                      key={doc.id}
                      className="flex flex-col justify-between gap-3 px-4 py-4 sm:px-5 md:flex-row md:items-center"
                    >
                      <div className="flex min-w-0 items-start gap-3">
                        <div className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-lg border border-[#DFE3E8] bg-[#F5F6F8] text-[#475569]">
                          <Icone className="size-4" aria-hidden="true" />
                        </div>
                        <div className="min-w-0 space-y-1">
                          <p className="break-words text-sm font-medium text-[#0F172A]">
                            {doc.nom}
                          </p>
                          {doc.description && (
                            <p className="break-words text-xs leading-relaxed text-[#475569]">
                              {doc.description}
                            </p>
                          )}
                          <p className="break-words text-[11px] text-[#8492A6]">
                            {getNomDossier(doc.dossierId)} · {doc.taille} ·{" "}
                            {doc.ajoutePar} · {doc.dateAjout}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap shrink-0 items-center gap-2 pl-12 md:pl-0">
                        <span
                          className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-medium ${STYLE_FORMAT[doc.format]}`}
                        >
                          {doc.format}
                        </span>
                        <AccessBadge acces={doc.acces} />
                        <Button
                          type="button"
                          variant="outline"
                          size="xs"
                          onClick={() => {
                            setDocATelecharger(doc);
                            setLienCopie(false);
                          }}
                          className="h-7 gap-1 border-[#DFE3E8] px-2.5 text-xs text-[#0F766E] hover:bg-[#F0FDFA]"
                        >
                          <Download className="size-3.5" aria-hidden="true" />
                          <span>Télécharger</span>
                        </Button>
                        {peutGererService && (
                          <Button
                            type="button"
                            variant="destructive"
                            size="xs"
                            aria-label={`Supprimer ${doc.nom}`}
                            onClick={() => setDocASupprimer(doc)}
                            className="h-7 px-2"
                          >
                            <Trash2 className="size-3.5" aria-hidden="true" />
                          </Button>
                        )}
                      </div>
                    </div>
                  );
                })
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Modale téléversement */}
      <Dialog open={modaleUploadOuverte} onOpenChange={setModaleUploadOuverte}>
        <DialogContent className="border-[#DFE3E8] bg-white sm:max-w-lg">
          <DialogHeader>
            <DialogTitle className="text-[#0F172A]">
              Téléverser un document
            </DialogTitle>
            <DialogDescription className="text-[#475569]">
              Formats acceptés : PDF, Word ou Excel. Taille maximale : 10 Mo.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmitUpload} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="fichier-upload">Sélectionner un fichier</Label>
              <Input
                id="fichier-upload"
                type="file"
                accept=".pdf,.doc,.docx,.xls,.xlsx"
                onChange={handleSelectionFichier}
                className="border-[#DFE3E8]"
              />
              {uploadTailleOctets > 0 && (
                <p className="text-xs text-[#0F766E]">
                  {uploadFormat} · {formaterTaille(uploadTailleOctets)}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="nom-doc">Nom du document</Label>
              <Input
                id="nom-doc"
                placeholder="Ex. Rapport_Mensuel_DGC.pdf"
                value={uploadNom}
                onChange={(e) => setUploadNom(e.target.value)}
                className="border-[#DFE3E8]"
              />
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="dossier-doc">Dossier cible</Label>
                <select
                  id="dossier-doc"
                  value={uploadDossierId}
                  onChange={(e) => setUploadDossierId(e.target.value)}
                  className="h-9 w-full rounded-lg border border-[#DFE3E8] bg-white px-2.5 text-sm text-[#0F172A]"
                >
                  {dossiersVisibles.map((dos) => (
                    <option key={dos.id} value={dos.id}>
                      {dos.nom}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="acces-doc">Niveau d&apos;accès</Label>
                <select
                  id="acces-doc"
                  value={uploadAcces}
                  onChange={(e) =>
                    setUploadAcces(e.target.value as NiveauAcces)
                  }
                  className="h-9 w-full rounded-lg border border-[#DFE3E8] bg-white px-2.5 text-sm text-[#0F172A]"
                >
                  {NIVEAUX_ACCES_DOCUMENT.filter((a) =>
                    a === "Restreint" ? peutVoirRestreint : true
                  ).map((a) => (
                    <option key={a} value={a}>
                      {a}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="desc-doc">Description (optionnelle)</Label>
              <Textarea
                id="desc-doc"
                rows={2}
                value={uploadDescription}
                onChange={(e) => setUploadDescription(e.target.value)}
                className="border-[#DFE3E8]"
              />
            </div>

            {erreurUpload && (
              <p role="alert" className="text-xs text-red-600">
                {erreurUpload}
              </p>
            )}

            <DialogFooter className="gap-2 sm:justify-end">
              <Button
                type="button"
                variant="outline"
                onClick={() => setModaleUploadOuverte(false)}
                className="border-[#DFE3E8]"
              >
                Annuler
              </Button>
              <Button
                type="submit"
                className="bg-[#0F766E] text-white hover:bg-[#0D655E]"
              >
                Ajouter le document
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Modale nouveau dossier */}
      <Dialog
        open={modaleDossierOuverte}
        onOpenChange={setModaleDossierOuverte}
      >
        <DialogContent className="border-[#DFE3E8] bg-white sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-[#0F172A]">
              Créer un nouveau dossier
            </DialogTitle>
            <DialogDescription className="text-[#475569]">
              {dossierActif
                ? `Sous-dossier de « ${dossierActif.nom} ».`
                : "Dossier racine de l'arborescence."}
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmitDossier} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="nom-dossier">Nom du dossier</Label>
              <Input
                id="nom-dossier"
                value={nomNouveauDossier}
                onChange={(e) => setNomNouveauDossier(e.target.value)}
                placeholder="Ex. Rapports 2027"
                className="border-[#DFE3E8]"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="acces-dossier">Niveau d&apos;accès</Label>
              <select
                id="acces-dossier"
                value={accesNouveauDossier}
                onChange={(e) =>
                  setAccesNouveauDossier(e.target.value as NiveauAcces)
                }
                className="h-9 w-full rounded-lg border border-[#DFE3E8] bg-white px-2.5 text-sm text-[#0F172A]"
              >
                {NIVEAUX_ACCES_DOCUMENT.filter((a) =>
                  a === "Restreint" ? peutVoirRestreint : true
                ).map((a) => (
                  <option key={a} value={a}>
                    {a}
                  </option>
                ))}
              </select>
            </div>
            {erreurDossier && (
              <p role="alert" className="text-xs text-red-600">
                {erreurDossier}
              </p>
            )}
            <DialogFooter className="gap-2 sm:justify-end">
              <Button
                type="button"
                variant="outline"
                onClick={() => setModaleDossierOuverte(false)}
                className="border-[#DFE3E8]"
              >
                Annuler
              </Button>
              <Button
                type="submit"
                className="bg-[#0F766E] text-white hover:bg-[#0D655E]"
              >
                Créer
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Modale téléchargement lien temporaire */}
      <Dialog
        open={Boolean(docATelecharger)}
        onOpenChange={(open) => {
          if (!open) setDocATelecharger(null);
        }}
      >
        <DialogContent className="border-[#DFE3E8] bg-white sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-[#0F172A]">
              Lien de téléchargement temporaire
            </DialogTitle>
            <DialogDescription className="text-[#475569]">
              Simulation d&apos;URL signée valable 15 minutes (le bucket privé
              Supabase Storage sera branché plus tard).
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-3">
            <p className="break-words text-sm font-medium text-[#0F172A]">
              {docATelecharger?.nom}
            </p>
            <div className="flex items-center gap-2 rounded-lg border border-[#DFE3E8] bg-[#F5F6F8] p-2.5">
              <code className="min-w-0 flex-1 break-all font-mono text-[11px] text-[#475569]">
                {lienTemporaire}
              </code>
              <Button
                type="button"
                variant="outline"
                size="icon-sm"
                onClick={copierLien}
                aria-label="Copier le lien temporaire"
                className="shrink-0 border-[#DFE3E8] bg-white"
              >
                {lienCopie ? (
                  <Check className="size-3.5 text-[#0F766E]" />
                ) : (
                  <Copy className="size-3.5 text-[#475569]" />
                )}
              </Button>
            </div>
          </div>
          <DialogFooter>
            <Button
              type="button"
              onClick={() => setDocATelecharger(null)}
              className="bg-[#0F766E] text-white hover:bg-[#0D655E]"
            >
              Fermer
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Modale suppression */}
      <Dialog
        open={Boolean(docASupprimer)}
        onOpenChange={(open) => {
          if (!open) setDocASupprimer(null);
        }}
      >
        <DialogContent className="border-[#DFE3E8] bg-white sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-[#0F172A]">
              Supprimer ce document ?
            </DialogTitle>
            <DialogDescription className="break-words text-[#475569]">
              Le fichier « {docASupprimer?.nom} » sera retiré de la session
              (données fictives).
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="gap-2 sm:justify-end">
            <Button
              type="button"
              variant="outline"
              onClick={() => setDocASupprimer(null)}
              className="border-[#DFE3E8]"
            >
              Annuler
            </Button>
            <Button
              type="button"
              variant="destructive"
              onClick={() => {
                if (docASupprimer) {
                  supprimerDocument(docASupprimer.id);
                  setDocASupprimer(null);
                }
              }}
            >
              Supprimer
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
