"use client";

import { useMemo, useState, type ChangeEvent, type FormEvent } from "react";
import {
  CheckCircle2,
  Download,
  Eye,
  FileCheck2,
  FilePlus2,
  History,
  Info,
  RotateCcw,
  Send,
  Trash2,
  XCircle,
} from "lucide-react";
import type {
  DocumentValidation,
  FormatDocument,
  RoleUtilisateur,
  StatutValidationDocument,
  UtilisateurCourant,
  VersionDocumentValidation,
} from "@/types/portal";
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
  formaterTaille,
} from "@/lib/validations/documents";
import {
  CATEGORIES_VALIDATION,
  depotValidationSchema,
  refusValidationSchema,
} from "@/lib/validations/phase3";

const STYLE_STATUT: Record<StatutValidationDocument, string> = {
  Brouillon: "border-slate-200 bg-slate-100 text-[#475569]",
  "En attente de validation": "border-amber-200 bg-amber-50 text-amber-800",
  "Validé / Publié": "border-[#99F6E4] bg-[#F0FDFA] text-[#0F766E]",
  Refusé: "border-red-200 bg-red-50 text-red-700",
};

const STATUTS_FILTRE: ("Tous" | StatutValidationDocument)[] = [
  "Tous",
  "Brouillon",
  "En attente de validation",
  "Validé / Publié",
  "Refusé",
];

const ROLES_SIMULES: RoleUtilisateur[] = [
  "Agent",
  "Responsable de service",
  "Direction",
];

export function ValidationView({
  initialDocuments,
  services,
  utilisateur,
}: {
  initialDocuments: DocumentValidation[];
  services: string[];
  utilisateur: UtilisateurCourant;
}) {
  const [documents, setDocuments] =
    useState<DocumentValidation[]>(initialDocuments);
  const [roleSimule, setRoleSimule] = useState<RoleUtilisateur>(
    utilisateur.role
  );
  const [filtreStatut, setFiltreStatut] = useState<
    "Tous" | StatutValidationDocument
  >("Tous");
  const [docActifId, setDocActifId] = useState<string>(
    initialDocuments[0]?.id ?? ""
  );

  // Modale dépôt
  const [modaleDepot, setModaleDepot] = useState(false);
  const [titre, setTitre] = useState("");
  const [nomFichier, setNomFichier] = useState("");
  const [categorie, setCategorie] = useState<string>(CATEGORIES_VALIDATION[0]);
  const [service, setService] = useState(services[0] ?? utilisateur.service);
  const [format, setFormat] = useState<FormatDocument>("PDF");
  const [taille, setTaille] = useState("1,0 Mo");
  const [description, setDescription] = useState("");
  const [erreurDepot, setErreurDepot] = useState<string | null>(null);

  // Modale refus (commentaire obligatoire)
  const [modaleRefus, setModaleRefus] = useState(false);
  const [motifRefus, setMotifRefus] = useState("");
  const [erreurRefus, setErreurRefus] = useState<string | null>(null);

  // Historique des versions (consultation lecture seule)
  const [ongletActif, setOngletActif] = useState<"historique" | "versions">(
    "historique"
  );
  const [versionConsultee, setVersionConsultee] =
    useState<VersionDocumentValidation | null>(null);

  const estValidateur =
    roleSimule === "Responsable de service" || roleSimule === "Direction";

  const documentsFiltres = useMemo(() => {
    if (filtreStatut === "Tous") return documents;
    return documents.filter((d) => d.statut === filtreStatut);
  }, [documents, filtreStatut]);

  const docActif =
    documents.find((d) => d.id === docActifId) ?? documentsFiltres[0] ?? null;

  function handleSelectionFichier(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const detected = detecterFormatDepuisNom(file.name);
    if (!detected) {
      setErreurDepot("Format non autorisé. Utilisez PDF, Word ou Excel.");
      return;
    }
    setErreurDepot(null);
    setNomFichier(file.name);
    setFormat(detected);
    setTaille(formaterTaille(file.size));
  }

  function handleDepot(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const parsed = depotValidationSchema.safeParse({
      titre,
      nomFichier,
      categorie,
      service,
      format,
      taille,
      description,
    });
    if (!parsed.success) {
      setErreurDepot(parsed.error.issues[0]?.message ?? "Formulaire invalide.");
      return;
    }

    const nouveau: DocumentValidation = {
      id: `val-${Date.now()}`,
      ...parsed.data,
      statut: "Brouillon",
      deposant: utilisateur.nomComplet,
      dateDepot: "À l'instant",
      historique: [
        {
          id: `act-${Date.now()}`,
          auteur: utilisateur.nomComplet,
          role: roleSimule,
          date: "À l'instant",
          decision: "Création",
          commentaire: "Document déposé en brouillon.",
        },
      ],
      versions: [
        {
          id: `ver-${Date.now()}`,
          numero: "v1",
          nomFichier: parsed.data.nomFichier,
          date: "À l'instant",
          auteur: utilisateur.nomComplet,
          statut: "Brouillon",
          taille: parsed.data.taille,
          note: "Version initiale déposée.",
        },
      ],
    };

    setDocuments((prev) => [nouveau, ...prev]);
    setDocActifId(nouveau.id);
    setTitre("");
    setNomFichier("");
    setDescription("");
    setErreurDepot(null);
    setModaleDepot(false);
  }

  function soumettrePourValidation(doc: DocumentValidation) {
    setDocuments((prev) =>
      prev.map((d) =>
        d.id === doc.id
          ? {
              ...d,
              statut: "En attente de validation",
              historique: [
                ...d.historique,
                {
                  id: `act-${Date.now()}`,
                  auteur: utilisateur.nomComplet,
                  role: roleSimule,
                  date: "À l'instant",
                  decision: "Soumission",
                  commentaire: "Soumis au circuit de validation.",
                },
              ],
            }
          : d
      )
    );
  }

  function approuverDocument(doc: DocumentValidation) {
    setDocuments((prev) =>
      prev.map((d) =>
        d.id === doc.id
          ? {
              ...d,
              statut: "Validé / Publié",
              historique: [
                ...d.historique,
                {
                  id: `act-${Date.now()}`,
                  auteur: utilisateur.nomComplet,
                  role: roleSimule,
                  date: "À l'instant",
                  decision: "Approbation",
                  commentaire: "Document validé et publié sur le portail.",
                },
              ],
            }
          : d
      )
    );
  }

  function confirmerRefus(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!docActif) return;

    const parsed = refusValidationSchema.safeParse({ commentaire: motifRefus });
    if (!parsed.success) {
      setErreurRefus(
        parsed.error.issues[0]?.message ?? "Commentaire obligatoire."
      );
      return;
    }

    setDocuments((prev) =>
      prev.map((d) =>
        d.id === docActif.id
          ? {
              ...d,
              statut: "Refusé",
              historique: [
                ...d.historique,
                {
                  id: `act-${Date.now()}`,
                  auteur: utilisateur.nomComplet,
                  role: roleSimule,
                  date: "À l'instant",
                  decision: "Refus",
                  commentaire: parsed.data.commentaire,
                },
              ],
            }
          : d
      )
    );

    setMotifRefus("");
    setErreurRefus(null);
    setModaleRefus(false);
  }

  function restaurerVersionOfficielle(
    doc: DocumentValidation,
    version: VersionDocumentValidation
  ) {
    setDocuments((prev) =>
      prev.map((d) => {
        if (d.id !== doc.id) return d;
        return {
          ...d,
          nomFichier: version.nomFichier,
          taille: version.taille,
          statut: "Validé / Publié",
          versions: d.versions.map((v) => ({
            ...v,
            statut: v.id === version.id ? "Version officielle" : "Archive",
          })),
          historique: [
            ...d.historique,
            {
              id: `act-${Date.now()}`,
              auteur: utilisateur.nomComplet,
              role: roleSimule,
              date: "À l'instant",
              decision: "Approbation",
              commentaire: `Version ${version.numero} restaurée comme version officielle (simulation UI).`,
            },
          ],
        };
      })
    );
  }

  function supprimerArchive(
    doc: DocumentValidation,
    version: VersionDocumentValidation
  ) {
    setDocuments((prev) =>
      prev.map((d) =>
        d.id === doc.id
          ? {
              ...d,
              versions: d.versions.filter((v) => v.id !== version.id),
            }
          : d
      )
    );
  }

  return (
    <div className="space-y-6">
      <section className="flex flex-col justify-between gap-4 rounded-xl border border-[#DFE3E8] bg-white p-4 shadow-xs sm:flex-row sm:items-center sm:p-6">
        <div className="min-w-0 space-y-1">
          <p className="text-xs font-semibold tracking-wide text-[#0F766E] uppercase">
            Contrôle qualité documentaire
          </p>
          <h1 className="break-words text-xl font-semibold tracking-tight text-[#0F172A] sm:text-2xl">
            Circuit de validation
          </h1>
          <p className="text-sm text-[#475569]">
            Soumission, revue hiérarchique et publication officielle avec
            historique des décisions.
          </p>
        </div>

        <Button
          type="button"
          onClick={() => setModaleDepot(true)}
          className="h-9 gap-2 rounded-lg bg-[#0F766E] px-4 text-sm font-medium text-white hover:bg-[#0D655E]"
        >
          <FilePlus2 className="size-4" aria-hidden="true" />
          <span>Déposer un document</span>
        </Button>
      </section>

      <div className="flex flex-col justify-between gap-3 rounded-xl border border-[#DFE3E8] bg-white px-4 py-3 text-xs text-[#475569] sm:flex-row sm:items-center">
        <div className="flex items-start gap-2 sm:items-center">
          <Info
            className="mt-0.5 size-4 shrink-0 text-[#0F766E] sm:mt-0"
            aria-hidden="true"
          />
          <p>
            Permissions UI simulées : les rôles{" "}
            <strong>Responsable de service</strong> et{" "}
            <strong>Direction</strong> peuvent approuver ou refuser (commentaire
            obligatoire).
          </p>
        </div>

        <div className="flex w-full shrink-0 items-center justify-between gap-2 sm:w-auto sm:justify-end">
          <label
            htmlFor="role-val-simule"
            className="font-medium whitespace-nowrap text-[#0F172A]"
          >
            Rôle simulé :
          </label>
          <select
            id="role-val-simule"
            value={roleSimule}
            onChange={(e) => setRoleSimule(e.target.value as RoleUtilisateur)}
            className="h-9 flex-1 rounded-lg border border-[#DFE3E8] bg-[#F5F6F8] px-2.5 text-xs font-medium text-[#0F172A] sm:h-8 sm:flex-none"
          >
            {ROLES_SIMULES.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Filtres par statut */}
      <div className="flex flex-wrap items-center gap-2">
        {STATUTS_FILTRE.map((st) => (
          <button
            key={st}
            type="button"
            onClick={() => setFiltreStatut(st)}
            className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
              filtreStatut === st
                ? "border-[#0F766E] bg-[#0F766E] text-white"
                : "border-[#DFE3E8] bg-white text-[#475569] hover:border-[#0F766E]/50"
            }`}
          >
            {st}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        <div className="min-w-0 space-y-2.5 xl:col-span-5">
          {documentsFiltres.length === 0 ? (
            <Card className="rounded-xl border-[#DFE3E8] bg-white p-8 text-center">
              <FileCheck2 className="mx-auto mb-2 size-7 text-[#8492A6]" />
              <p className="text-sm font-medium text-[#0F172A]">
                Aucun document dans ce statut
              </p>
            </Card>
          ) : (
            documentsFiltres.map((doc) => {
              const actif = docActif?.id === doc.id;
              return (
                <button
                  key={doc.id}
                  type="button"
                  onClick={() => setDocActifId(doc.id)}
                  className={`w-full rounded-xl border p-4 text-left shadow-xs transition-colors ${
                    actif
                      ? "border-[#0F766E] bg-[#F0FDFA]/50"
                      : "border-[#DFE3E8] bg-white hover:border-[#0F766E]/40"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] font-medium text-[#8492A6]">
                      {doc.categorie}
                    </span>
                    <span
                      className={`inline-flex rounded-full border px-2 py-0.5 text-[11px] font-medium ${STYLE_STATUT[doc.statut]}`}
                    >
                      {doc.statut}
                    </span>
                  </div>
                  <p className="mt-2 break-words text-sm font-semibold text-[#0F172A]">
                    {doc.titre}
                  </p>
                  <p className="mt-1 break-words text-xs text-[#8492A6]">
                    {doc.deposant} · {doc.format} ({doc.taille}) ·{" "}
                    {doc.dateDepot}
                  </p>
                </button>
              );
            })
          )}
        </div>

        <div className="min-w-0 xl:col-span-7">
          {docActif && (
            <Card className="rounded-xl border-[#DFE3E8] bg-white shadow-xs">
              <CardHeader className="flex flex-col justify-between gap-3 border-b border-[#DFE3E8] p-5 sm:flex-row sm:items-start">
                <div className="min-w-0 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`inline-flex rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${STYLE_STATUT[docActif.statut]}`}
                    >
                      {docActif.statut}
                    </span>
                    <span className="rounded-full border border-[#DFE3E8] bg-[#F5F6F8] px-2.5 py-0.5 text-[11px] font-medium text-[#475569]">
                      {docActif.format} · {docActif.taille}
                    </span>
                  </div>
                  <CardTitle className="break-words text-lg font-semibold text-[#0F172A]">
                    {docActif.titre}
                  </CardTitle>
                  <p className="break-words text-xs text-[#8492A6]">
                    Fichier : {docActif.nomFichier} · Déposé par{" "}
                    {docActif.deposant} ({docActif.service})
                  </p>
                </div>

                <div className="flex flex-wrap shrink-0 items-center gap-2">
                  {(docActif.statut === "Brouillon" ||
                    docActif.statut === "Refusé") && (
                    <Button
                      type="button"
                      size="sm"
                      onClick={() => soumettrePourValidation(docActif)}
                      className="h-9 gap-1.5 bg-[#0F766E] text-white hover:bg-[#0D655E]"
                    >
                      <Send className="size-3.5" />
                      <span>Soumettre</span>
                    </Button>
                  )}

                  {docActif.statut === "En attente de validation" &&
                    estValidateur && (
                      <>
                        <Button
                          type="button"
                          size="sm"
                          onClick={() => approuverDocument(docActif)}
                          className="h-9 gap-1.5 bg-[#0F766E] text-white hover:bg-[#0D655E]"
                        >
                          <CheckCircle2 className="size-3.5" />
                          <span>Approuver</span>
                        </Button>
                        <Button
                          type="button"
                          size="sm"
                          variant="destructive"
                          onClick={() => {
                            setMotifRefus("");
                            setErreurRefus(null);
                            setModaleRefus(true);
                          }}
                          className="h-9 gap-1.5"
                        >
                          <XCircle className="size-3.5" />
                          <span>Refuser</span>
                        </Button>
                      </>
                    )}
                </div>
              </CardHeader>

              <CardContent className="space-y-6 p-5">
                <div className="space-y-1.5">
                  <h2 className="text-xs font-semibold tracking-wide text-[#475569] uppercase">
                    Description
                  </h2>
                  <p className="break-words text-sm leading-relaxed text-[#0F172A]">
                    {docActif.description}
                  </p>
                </div>

                <div className="space-y-4 border-t border-[#DFE3E8] pt-5">
                  <div className="flex flex-wrap items-center gap-2 border-b border-[#DFE3E8] pb-3">
                    <button
                      type="button"
                      onClick={() => setOngletActif("historique")}
                      className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                        ongletActif === "historique"
                          ? "bg-[#F0FDFA] text-[#0F766E]"
                          : "text-[#475569] hover:bg-[#F5F6F8]"
                      }`}
                    >
                      Historique des décisions ({docActif.historique.length})
                    </button>
                    <button
                      type="button"
                      onClick={() => setOngletActif("versions")}
                      className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                        ongletActif === "versions"
                          ? "bg-[#F0FDFA] text-[#0F766E]"
                          : "text-[#475569] hover:bg-[#F5F6F8]"
                      }`}
                    >
                      <History className="size-3.5" aria-hidden="true" />
                      <span>
                        Historique des versions ({docActif.versions.length})
                      </span>
                    </button>
                  </div>

                  {ongletActif === "historique" ? (
                    <ol className="space-y-3 border-l-2 border-[#DFE3E8] pl-4">
                      {docActif.historique.map((action) => (
                        <li key={action.id} className="relative space-y-1">
                          <span className="absolute top-1.5 -left-[21px] size-2.5 rounded-full border-2 border-white bg-[#0F766E]" />
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-xs font-semibold text-[#0F172A]">
                              {action.auteur}
                            </span>
                            <span className="rounded-full border border-[#DFE3E8] bg-[#F5F6F8] px-2 py-0.5 text-[10px] font-medium text-[#475569]">
                              {action.decision}
                            </span>
                            <span className="text-[11px] text-[#8492A6]">
                              {action.date}
                            </span>
                          </div>
                          <p className="break-words text-xs leading-relaxed text-[#475569]">
                            {action.commentaire}
                          </p>
                        </li>
                      ))}
                    </ol>
                  ) : (
                    <div className="space-y-3">
                      <p className="text-xs text-[#8492A6]">
                        Consultation en lecture seule accessible à tous les
                        agents autorisés sur ce document. La restauration et la
                        suppression d&apos;archive sont réservées à l&apos;UI
                        Responsable / Direction.
                      </p>

                      {docActif.versions.length === 0 ? (
                        <p className="text-xs text-[#8492A6]">
                          Aucune version enregistrée.
                        </p>
                      ) : (
                        <div className="space-y-2.5">
                          {docActif.versions.map((ver) => (
                            <div
                              key={ver.id}
                              className="flex flex-col justify-between gap-3 rounded-lg border border-[#DFE3E8] bg-[#F5F6F8]/60 p-3.5 sm:flex-row sm:items-center"
                            >
                              <div className="min-w-0 space-y-1">
                                <div className="flex flex-wrap items-center gap-2">
                                  <span className="rounded bg-white px-2 py-0.5 font-mono text-xs font-semibold text-[#0F766E] border border-[#DFE3E8]">
                                    {ver.numero}
                                  </span>
                                  <span
                                    className={`inline-flex rounded-full border px-2 py-0.5 text-[10px] font-medium ${
                                      ver.statut === "Version officielle"
                                        ? "border-[#99F6E4] bg-[#F0FDFA] text-[#0F766E]"
                                        : ver.statut === "Archive"
                                          ? "border-slate-200 bg-slate-100 text-[#475569]"
                                          : "border-amber-200 bg-amber-50 text-amber-800"
                                    }`}
                                  >
                                    {ver.statut}
                                  </span>
                                  <span className="text-[11px] text-[#8492A6]">
                                    {ver.date}
                                  </span>
                                </div>
                                <p className="break-words text-xs font-medium text-[#0F172A]">
                                  {ver.nomFichier} · {ver.taille}
                                </p>
                                <p className="break-words text-[11px] text-[#475569]">
                                  Auteur : {ver.auteur}
                                  {ver.note ? ` — ${ver.note}` : ""}
                                </p>
                              </div>

                              <div className="flex flex-wrap shrink-0 items-center gap-1.5">
                                <Button
                                  type="button"
                                  variant="outline"
                                  size="xs"
                                  onClick={() => setVersionConsultee(ver)}
                                  className="h-7 gap-1 border-[#DFE3E8] bg-white px-2.5 text-xs text-[#0F172A]"
                                >
                                  <Eye className="size-3" />
                                  <span>Consulter</span>
                                </Button>

                                {estValidateur &&
                                  ver.statut !== "Version officielle" && (
                                    <>
                                      <Button
                                        type="button"
                                        variant="outline"
                                        size="xs"
                                        onClick={() =>
                                          restaurerVersionOfficielle(
                                            docActif,
                                            ver
                                          )
                                        }
                                        className="h-7 gap-1 border-[#99F6E4] bg-[#F0FDFA] px-2.5 text-xs text-[#0F766E]"
                                      >
                                        <RotateCcw className="size-3" />
                                        <span>Restaurer</span>
                                      </Button>
                                      <Button
                                        type="button"
                                        variant="destructive"
                                        size="xs"
                                        aria-label={`Supprimer l'archive ${ver.numero}`}
                                        onClick={() =>
                                          supprimerArchive(docActif, ver)
                                        }
                                        className="h-7 px-2"
                                      >
                                        <Trash2 className="size-3" />
                                      </Button>
                                    </>
                                  )}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      {/* Modale dépôt document */}
      <Dialog open={modaleDepot} onOpenChange={setModaleDepot}>
        <DialogContent className="border-[#DFE3E8] bg-white sm:max-w-lg">
          <DialogHeader>
            <DialogTitle className="text-[#0F172A]">
              Déposer un document à valider
            </DialogTitle>
            <DialogDescription className="text-[#475569]">
              Le document sera créé en statut Brouillon avant soumission.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleDepot} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="val-fichier">Pièce jointe (PDF, Word, Excel)</Label>
              <Input
                id="val-fichier"
                type="file"
                accept=".pdf,.doc,.docx,.xls,.xlsx"
                onChange={handleSelectionFichier}
                className="border-[#DFE3E8]"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="val-titre">Titre du document</Label>
              <Input
                id="val-titre"
                value={titre}
                onChange={(e) => setTitre(e.target.value)}
                className="border-[#DFE3E8]"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="val-nom-fichier">Nom du fichier</Label>
              <Input
                id="val-nom-fichier"
                placeholder="Ex. Note_Service_2027.pdf"
                value={nomFichier}
                onChange={(e) => setNomFichier(e.target.value)}
                className="border-[#DFE3E8]"
              />
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="val-cat">Catégorie</Label>
                <select
                  id="val-cat"
                  value={categorie}
                  onChange={(e) => setCategorie(e.target.value)}
                  className="h-9 w-full rounded-lg border border-[#DFE3E8] bg-white px-2.5 text-sm"
                >
                  {CATEGORIES_VALIDATION.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="val-service">Service</Label>
                <select
                  id="val-service"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="h-9 w-full rounded-lg border border-[#DFE3E8] bg-white px-2.5 text-sm"
                >
                  {services.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="val-desc">Description</Label>
              <Textarea
                id="val-desc"
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="border-[#DFE3E8]"
              />
            </div>

            {erreurDepot && (
              <p role="alert" className="text-xs text-red-600">
                {erreurDepot}
              </p>
            )}

            <DialogFooter className="gap-2 sm:justify-end">
              <Button
                type="button"
                variant="outline"
                onClick={() => setModaleDepot(false)}
                className="border-[#DFE3E8]"
              >
                Annuler
              </Button>
              <Button
                type="submit"
                className="bg-[#0F766E] text-white hover:bg-[#0D655E]"
              >
                Enregistrer le brouillon
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Modale refus avec commentaire obligatoire */}
      <Dialog open={modaleRefus} onOpenChange={setModaleRefus}>
        <DialogContent className="border-[#DFE3E8] bg-white sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-[#0F172A]">
              Refuser le document
            </DialogTitle>
            <DialogDescription className="text-[#475569]">
              Un commentaire motivé est obligatoire pour notifier l&apos;agent
              déposant.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={confirmerRefus} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="val-motif-refus">
                Motif du refus (10 caractères minimum)
              </Label>
              <Textarea
                id="val-motif-refus"
                rows={4}
                placeholder="Précisez les corrections attendues..."
                value={motifRefus}
                onChange={(e) => setMotifRefus(e.target.value)}
                className="border-[#DFE3E8]"
              />
            </div>

            {erreurRefus && (
              <p role="alert" className="text-xs text-red-600">
                {erreurRefus}
              </p>
            )}

            <DialogFooter className="gap-2 sm:justify-end">
              <Button
                type="button"
                variant="outline"
                onClick={() => setModaleRefus(false)}
                className="border-[#DFE3E8]"
              >
                Annuler
              </Button>
              <Button type="submit" variant="destructive">
                Confirmer le refus
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Modale consultation d'une version en lecture seule */}
      <Dialog
        open={Boolean(versionConsultee)}
        onOpenChange={(open) => {
          if (!open) setVersionConsultee(null);
        }}
      >
        <DialogContent className="border-[#DFE3E8] bg-white sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-[#0F172A]">
              Consultation lecture seule — {versionConsultee?.numero}
            </DialogTitle>
            <DialogDescription className="text-[#475569]">
              Aperçu des métadonnées de la version archivée (téléchargement
              simulé).
            </DialogDescription>
          </DialogHeader>

          {versionConsultee && (
            <div className="space-y-2 rounded-lg border border-[#DFE3E8] bg-[#F5F6F8] p-3.5 text-xs text-[#475569]">
              <p>
                <strong className="text-[#0F172A]">Fichier :</strong>{" "}
                {versionConsultee.nomFichier}
              </p>
              <p>
                <strong className="text-[#0F172A]">Statut :</strong>{" "}
                {versionConsultee.statut}
              </p>
              <p>
                <strong className="text-[#0F172A]">Auteur :</strong>{" "}
                {versionConsultee.auteur}
              </p>
              <p>
                <strong className="text-[#0F172A]">Date :</strong>{" "}
                {versionConsultee.date}
              </p>
              <p>
                <strong className="text-[#0F172A]">Taille :</strong>{" "}
                {versionConsultee.taille}
              </p>
              {versionConsultee.note && (
                <p>
                  <strong className="text-[#0F172A]">Note :</strong>{" "}
                  {versionConsultee.note}
                </p>
              )}
            </div>
          )}

          <DialogFooter className="gap-2 sm:justify-end">
            <Button
              type="button"
              variant="outline"
              onClick={() => setVersionConsultee(null)}
              className="border-[#DFE3E8]"
            >
              Fermer
            </Button>
            <Button
              type="button"
              onClick={() => setVersionConsultee(null)}
              className="gap-1.5 bg-[#0F766E] text-white hover:bg-[#0D655E]"
            >
              <Download className="size-3.5" />
              <span>Télécharger (simulé)</span>
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
