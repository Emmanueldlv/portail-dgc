"use client";

import { useRef, useState, type ChangeEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Bold,
  CheckCircle2,
  Code,
  Eye,
  FileEdit,
  Heading2,
  List,
  Lock,
  Save,
  Upload,
} from "lucide-react";
import type {
  Actualite,
  CategorieActualite,
  NiveauAcces,
  StatutActualite,
  UtilisateurCourant,
} from "@/types/portal";
import { ArticleContent } from "@/components/actualites/article-content";
import {
  NewsCategoryBadge,
  NewsStatusBadge,
} from "@/components/actualites/news-status-badge";
import { useNewsStore } from "@/components/actualites/news-store-provider";
import { AccessBadge } from "@/components/dashboard/status-badges";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { COUVERTURES_DISPONIBLES } from "@/lib/data/actualites";
import {
  actualiteSchema,
  CATEGORIES_ACTUALITE,
  NIVEAUX_ACCES,
  type ActualiteFormValues,
} from "@/lib/validations/actualites";

interface NewsEditorFormProps {
  mode: "creation" | "edition";
  slugEdition?: string;
  utilisateur: UtilisateurCourant;
}

export function NewsEditorForm({
  mode,
  slugEdition,
  utilisateur,
}: NewsEditorFormProps) {
  const router = useRouter();
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const {
    actualites,
    peutGererEdition,
    creerActualite,
    modifierActualite,
  } = useNewsStore();

  const actuExistante: Actualite | undefined =
    mode === "edition" && slugEdition
      ? actualites.find((item) => item.slug === slugEdition)
      : undefined;

  const [values, setValues] = useState<ActualiteFormValues>(() => ({
    titre: actuExistante?.titre ?? "",
    resume: actuExistante?.resume ?? "",
    categorie: actuExistante?.categorie ?? "Note de service",
    acces: actuExistante?.acces ?? "Tous",
    serviceCible: actuExistante?.serviceCible ?? utilisateur.service,
    imageCouverture:
      actuExistante?.imageCouverture ?? COUVERTURES_DISPONIBLES[0].url,
    contenu: actuExistante?.contenu ?? "",
    epinglee: actuExistante?.epinglee ?? false,
    tags: actuExistante?.tags.join(", ") ?? "",
  }));

  const [erreurs, setErreurs] = useState<
    Partial<Record<keyof ActualiteFormValues, string>>
  >({});
  const [modeApercu, setModeApercu] = useState(false);

  if (mode === "edition" && !actuExistante) {
    return (
      <Card className="rounded-xl border-[#DFE3E8] bg-white shadow-xs">
        <CardContent className="flex flex-col items-center justify-center px-6 py-14 text-center">
          <h1 className="text-lg font-semibold text-[#0F172A]">
            Actualité introuvable
          </h1>
          <p className="mt-1 text-sm text-[#475569]">
            Impossible de charger cette publication pour édition.
          </p>
          <Link
            href="/actualites"
            className="mt-4 inline-flex h-9 items-center gap-2 rounded-lg bg-[#0F766E] px-4 text-sm font-medium text-white hover:bg-[#0D655E]"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            <span>Retour aux actualités</span>
          </Link>
        </CardContent>
      </Card>
    );
  }

  if (!peutGererEdition) {
    return (
      <Card className="rounded-xl border-[#DFE3E8] bg-white shadow-xs">
        <CardContent className="flex flex-col items-center justify-center px-6 py-14 text-center">
          <div className="mb-3 flex size-11 items-center justify-center rounded-full bg-amber-50 text-amber-700">
            <Lock className="size-5" aria-hidden="true" />
          </div>
          <h1 className="text-lg font-semibold text-[#0F172A]">
            Accès réservé à l&apos;équipe éditoriale
          </h1>
          <p className="mt-1 max-w-md text-sm text-[#475569]">
            La création et la modification des actualités sont réservées aux
            Responsables de service et Administrateurs SI (limitation UI
            simulée).
          </p>
          <Link
            href="/actualites"
            className="mt-4 inline-flex h-9 items-center gap-2 rounded-lg bg-[#0F766E] px-4 text-sm font-medium text-white hover:bg-[#0D655E]"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            <span>Retour aux actualités</span>
          </Link>
        </CardContent>
      </Card>
    );
  }

  function insererFormat(prefix: string, suffix = "") {
    const el = textareaRef.current;
    if (!el) return;
    const start = el.selectionStart;
    const end = el.selectionEnd;
    const selection = values.contenu.slice(start, end) || "texte";
    const nextContent =
      values.contenu.slice(0, start) +
      prefix +
      selection +
      suffix +
      values.contenu.slice(end);
    setValues((prev) => ({ ...prev, contenu: nextContent }));
  }

  function handleUploadImage(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setErreurs((prev) => ({
        ...prev,
        imageCouverture: "Veuillez sélectionner un fichier image valide.",
      }));
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setValues((prev) => ({
          ...prev,
          imageCouverture: reader.result as string,
        }));
        setErreurs((prev) => ({ ...prev, imageCouverture: undefined }));
      }
    };
    reader.readAsDataURL(file);
  }

  function soumettre(statutCible: StatutActualite) {
    const parsed = actualiteSchema.safeParse(values);
    if (!parsed.success) {
      const nextErrors: Partial<Record<keyof ActualiteFormValues, string>> = {};
      for (const issue of parsed.error.issues) {
        const field = issue.path[0] as keyof ActualiteFormValues | undefined;
        if (field && !nextErrors[field]) {
          nextErrors[field] = issue.message;
        }
      }
      setErreurs(nextErrors);
      setModeApercu(false);
      return;
    }

    setErreurs({});

    if (mode === "creation") {
      const creee = creerActualite(
        parsed.data,
        statutCible,
        utilisateur.nomComplet
      );
      router.push(`/actualites/${creee.slug}`);
      return;
    }

    if (actuExistante) {
      modifierActualite(actuExistante.id, parsed.data, statutCible);
      router.push(`/actualites/${actuExistante.slug}`);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href={
            actuExistante ? `/actualites/${actuExistante.slug}` : "/actualites"
          }
          className="inline-flex items-center gap-2 text-sm font-medium text-[#475569] transition-colors hover:text-[#0F172A]"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          <span>
            {actuExistante ? "Retour à l'article" : "Retour aux actualités"}
          </span>
        </Link>

        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => setModeApercu((prev) => !prev)}
          className="h-9 gap-2 border-[#DFE3E8] bg-white text-[#0F172A]"
        >
          {modeApercu ? (
            <>
              <FileEdit className="size-4" aria-hidden="true" />
              <span>Revenir à l&apos;éditeur</span>
            </>
          ) : (
            <>
              <Eye className="size-4" aria-hidden="true" />
              <span>Prévisualiser</span>
            </>
          )}
        </Button>
      </div>

      {modeApercu ? (
        /* Mode prévisualisation fidèle au rendu détail */
        <article className="overflow-hidden rounded-xl border border-[#DFE3E8] bg-white shadow-xs">
          <div className="border-b border-[#DFE3E8] bg-[#F0FDFA] px-5 py-2.5 text-xs font-medium text-[#0F766E]">
            Aperçu de la publication (non encore enregistrée)
          </div>
          <div className="aspect-video w-full overflow-hidden border-b border-[#DFE3E8] bg-[#F5F6F8]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={values.imageCouverture}
              alt={values.titre || "Aperçu couverture"}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="space-y-5 p-5 sm:p-7">
            <div className="flex flex-wrap items-center gap-2">
              <NewsCategoryBadge categorie={values.categorie} />
              <NewsStatusBadge
                statut={actuExistante?.statut ?? "Brouillon"}
              />
              <AccessBadge acces={values.acces} />
            </div>
            <h1 className="text-xl font-semibold text-[#0F172A] sm:text-2xl">
              {values.titre || "Titre de l'actualité"}
            </h1>
            <p className="text-sm text-[#475569]">
              {values.resume || "Résumé de la publication..."}
            </p>
            <div className="border-t border-[#DFE3E8] pt-4">
              <ArticleContent
                contenu={
                  values.contenu || "Le contenu structuré apparaîtra ici."
                }
              />
            </div>
          </div>
        </article>
      ) : (
        <Card className="rounded-xl border-[#DFE3E8] bg-white shadow-xs">
          <CardHeader className="border-b border-[#DFE3E8] px-5 py-4 sm:px-6">
            <CardTitle className="text-lg font-semibold text-[#0F172A]">
              {mode === "creation"
                ? "Rédiger une nouvelle actualité"
                : "Modifier l'actualité"}
            </CardTitle>
          </CardHeader>

          <CardContent className="space-y-5 p-5 sm:p-6">
            <div className="space-y-2">
              <Label htmlFor="titre-actu" className="text-sm font-medium">
                Titre de la publication
              </Label>
              <Input
                id="titre-actu"
                placeholder="Ex. Note de service n° 019/MC/DGC — ..."
                value={values.titre}
                onChange={(e) =>
                  setValues((prev) => ({ ...prev, titre: e.target.value }))
                }
                className="h-10 border-[#DFE3E8]"
              />
              {erreurs.titre && (
                <p className="text-xs text-red-600">{erreurs.titre}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="resume-actu" className="text-sm font-medium">
                Résumé court
              </Label>
              <Textarea
                id="resume-actu"
                rows={2}
                placeholder="Synthèse affichée sur la carte et en tête d'article..."
                value={values.resume}
                onChange={(e) =>
                  setValues((prev) => ({ ...prev, resume: e.target.value }))
                }
                className="border-[#DFE3E8]"
              />
              {erreurs.resume && (
                <p className="text-xs text-red-600">{erreurs.resume}</p>
              )}
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <div className="space-y-2">
                <Label htmlFor="categorie-actu" className="text-sm font-medium">
                  Catégorie
                </Label>
                <select
                  id="categorie-actu"
                  value={values.categorie}
                  onChange={(e) =>
                    setValues((prev) => ({
                      ...prev,
                      categorie: e.target.value as CategorieActualite,
                    }))
                  }
                  className="h-10 w-full rounded-lg border border-[#DFE3E8] bg-white px-3 text-sm text-[#0F172A] focus:border-[#0F766E] focus:outline-none"
                >
                  {CATEGORIES_ACTUALITE.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="acces-actu" className="text-sm font-medium">
                  Visibilité
                </Label>
                <select
                  id="acces-actu"
                  value={values.acces}
                  onChange={(e) =>
                    setValues((prev) => ({
                      ...prev,
                      acces: e.target.value as NiveauAcces,
                    }))
                  }
                  className="h-10 w-full rounded-lg border border-[#DFE3E8] bg-white px-3 text-sm text-[#0F172A] focus:border-[#0F766E] focus:outline-none"
                >
                  {NIVEAUX_ACCES.map((acc) => (
                    <option key={acc} value={acc}>
                      {acc}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="tags-actu" className="text-sm font-medium">
                  Mots-clés (séparés par virgule)
                </Label>
                <Input
                  id="tags-actu"
                  placeholder="procédure, rapport, si"
                  value={values.tags ?? ""}
                  onChange={(e) =>
                    setValues((prev) => ({ ...prev, tags: e.target.value }))
                  }
                  className="h-10 border-[#DFE3E8]"
                />
              </div>
            </div>

            {/* Image de couverture */}
            <div className="space-y-3 rounded-xl border border-[#DFE3E8] bg-[#F5F6F8]/60 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Label className="text-sm font-medium text-[#0F172A]">
                  Image de couverture
                </Label>
                <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#DFE3E8] bg-white px-3 py-1.5 text-xs font-medium text-[#0F172A] hover:bg-[#F5F6F8]">
                  <Upload className="size-3.5" aria-hidden="true" />
                  <span>Importer une image</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleUploadImage}
                    className="sr-only"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
                <div className="aspect-video min-w-0 overflow-hidden rounded-lg border border-[#DFE3E8] bg-white lg:col-span-5">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={values.imageCouverture}
                    alt="Aperçu de la couverture"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="min-w-0 space-y-2 lg:col-span-7">
                  <p className="text-xs text-[#475569]">
                    Ou choisissez un visuel institutionnel DGC :
                  </p>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {COUVERTURES_DISPONIBLES.map((cov) => (
                      <button
                        key={cov.url}
                        type="button"
                        onClick={() =>
                          setValues((prev) => ({
                            ...prev,
                            imageCouverture: cov.url,
                          }))
                        }
                        className={`rounded-lg border px-3 py-2 text-left text-xs font-medium transition-colors ${
                          values.imageCouverture === cov.url
                            ? "border-[#0F766E] bg-[#F0FDFA] text-[#0F766E]"
                            : "border-[#DFE3E8] bg-white text-[#475569] hover:text-[#0F172A]"
                        }`}
                      >
                        {cov.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              {erreurs.imageCouverture && (
                <p className="text-xs text-red-600">
                  {erreurs.imageCouverture}
                </p>
              )}
            </div>

            {/* Éditeur structuré */}
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Label htmlFor="contenu-actu" className="text-sm font-medium">
                  Contenu structuré (sans HTML brut)
                </Label>
                <div className="flex flex-wrap items-center gap-1 rounded-lg border border-[#DFE3E8] bg-[#F5F6F8] p-1">
                  <Button
                    type="button"
                    variant="ghost"
                    size="xs"
                    onClick={() => insererFormat("## ")}
                    title="Titre de section"
                    className="h-7 gap-1 px-2 text-xs text-[#475569]"
                  >
                    <Heading2 className="size-3.5" aria-hidden="true" />
                    <span className="hidden sm:inline">Titre</span>
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="xs"
                    onClick={() => insererFormat("**", "**")}
                    title="Gras"
                    className="h-7 gap-1 px-2 text-xs text-[#475569]"
                  >
                    <Bold className="size-3.5" aria-hidden="true" />
                    <span className="hidden sm:inline">Gras</span>
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="xs"
                    onClick={() => insererFormat("- ")}
                    title="Liste à puces"
                    className="h-7 gap-1 px-2 text-xs text-[#475569]"
                  >
                    <List className="size-3.5" aria-hidden="true" />
                    <span className="hidden sm:inline">Liste</span>
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="xs"
                    onClick={() => insererFormat("`", "`")}
                    title="Référence / Code"
                    className="h-7 gap-1 px-2 text-xs text-[#475569]"
                  >
                    <Code className="size-3.5" aria-hidden="true" />
                    <span className="hidden sm:inline">Réf</span>
                  </Button>
                </div>
              </div>

              <Textarea
                ref={textareaRef}
                id="contenu-actu"
                rows={8}
                placeholder="Utilisez ## pour un titre de section, **gras** pour mettre en évidence, - pour une liste..."
                value={values.contenu}
                onChange={(e) =>
                  setValues((prev) => ({ ...prev, contenu: e.target.value }))
                }
                className="border-[#DFE3E8] font-sans text-sm leading-relaxed"
              />
              {erreurs.contenu && (
                <p className="text-xs text-red-600">{erreurs.contenu}</p>
              )}
            </div>

            <label className="flex cursor-pointer items-center gap-2.5 text-sm text-[#475569] select-none">
              <input
                type="checkbox"
                checked={values.epinglee}
                onChange={(e) =>
                  setValues((prev) => ({ ...prev, epinglee: e.target.checked }))
                }
                className="size-4 rounded border-[#DFE3E8] accent-[#0F766E]"
              />
              <span>Épingler cette actualité en haut du portail</span>
            </label>

            <div className="flex flex-col-reverse justify-end gap-2.5 border-t border-[#DFE3E8] pt-5 sm:flex-row">
              <Button
                type="button"
                variant="outline"
                onClick={() => soumettre("Brouillon")}
                className="h-10 gap-2 border-[#DFE3E8] text-[#0F172A]"
              >
                <Save className="size-4" aria-hidden="true" />
                <span>Enregistrer en brouillon</span>
              </Button>

              <Button
                type="button"
                onClick={() => soumettre("Publié")}
                className="h-10 gap-2 bg-[#0F766E] text-white hover:bg-[#0D655E]"
              >
                <CheckCircle2 className="size-4" aria-hidden="true" />
                <span>
                  {mode === "creation"
                    ? "Publier l'actualité"
                    : "Publier les modifications"}
                </span>
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
