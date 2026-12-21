"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Archive,
  ArchiveRestore,
  ChevronLeft,
  ChevronRight,
  Info,
  Pencil,
  Pin,
  Plus,
  RotateCcw,
  Search,
  Trash2,
} from "lucide-react";
import type {
  Actualite,
  CategorieActualite,
  RoleUtilisateur,
  StatutActualite,
} from "@/types/portal";
import { useNewsStore } from "@/components/actualites/news-store-provider";
import {
  NewsCategoryBadge,
  NewsStatusBadge,
} from "@/components/actualites/news-status-badge";
import { AccessBadge } from "@/components/dashboard/status-badges";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { CATEGORIES_ACTUALITE } from "@/lib/validations/actualites";

const STATUTS_FILTRE: ("Tous" | StatutActualite)[] = [
  "Tous",
  "Publié",
  "Brouillon",
  "Archivé",
];

const ROLES_SIMULES: RoleUtilisateur[] = [
  "Agent",
  "Responsable de service",
  "Administrateur SI",
];

const ELEMENTS_PAR_PAGE = 6;

export function NewsListView() {
  const {
    actualites,
    roleSimule,
    setRoleSimule,
    peutGererEdition,
    changerStatut,
    supprimerActualite,
  } = useNewsStore();

  const [recherche, setRecherche] = useState("");
  const [categorie, setCategorie] = useState<"Toutes" | CategorieActualite>(
    "Toutes"
  );
  const [statut, setStatut] = useState<"Tous" | StatutActualite>("Tous");
  const [pageCourante, setPageCourante] = useState(1);
  const [chargementSimule, setChargementSimule] = useState(false);
  const [actuASupprimer, setActuASupprimer] = useState<Actualite | null>(null);

  const actualitesVisibles = useMemo(() => {
    const query = recherche.trim().toLowerCase();

    return actualites.filter((item) => {
      // Un Agent ne voit par défaut que les actualités publiées (limitation UI uniquement)
      if (!peutGererEdition && item.statut !== "Publié") {
        return false;
      }

      if (categorie !== "Toutes" && item.categorie !== categorie) {
        return false;
      }

      if (statut !== "Tous" && item.statut !== statut) {
        return false;
      }

      if (!query) return true;

      return (
        item.titre.toLowerCase().includes(query) ||
        item.resume.toLowerCase().includes(query) ||
        item.auteur.toLowerCase().includes(query)
      );
    });
  }, [actualites, peutGererEdition, categorie, statut, recherche]);

  const totalPages = Math.max(
    1,
    Math.ceil(actualitesVisibles.length / ELEMENTS_PAR_PAGE)
  );
  const pageEffectif = Math.min(pageCourante, totalPages);

  const actualitesPaginees = useMemo(() => {
    const debut = (pageEffectif - 1) * ELEMENTS_PAR_PAGE;
    return actualitesVisibles.slice(debut, debut + ELEMENTS_PAR_PAGE);
  }, [actualitesVisibles, pageEffectif]);

  const filtresActifs =
    recherche.trim() !== "" || categorie !== "Toutes" || statut !== "Tous";

  function reinitialiserFiltres() {
    setRecherche("");
    setCategorie("Toutes");
    setStatut("Tous");
    setPageCourante(1);
  }

  function simulerChargement() {
    setChargementSimule(true);
    setTimeout(() => setChargementSimule(false), 450);
  }

  return (
    <div className="space-y-6">
      {/* En-tête du module */}
      <section className="flex flex-col justify-between gap-4 rounded-xl border border-[#DFE3E8] bg-white p-5 shadow-xs sm:flex-row sm:items-center sm:p-6">
        <div className="space-y-1">
          <p className="text-xs font-semibold tracking-wide text-[#0F766E] uppercase">
            Communication interne
          </p>
          <h1 className="text-xl font-semibold tracking-tight text-[#0F172A] sm:text-2xl">
            Actualités &amp; Notes de service
          </h1>
          <p className="text-sm text-[#475569]">
            Consultez les informations officielles, procédures et événements de
            la Direction Générale du Commerce.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {peutGererEdition ? (
            <Link
              href="/actualites/nouvelle"
              className="inline-flex h-9 items-center justify-center gap-2 rounded-lg bg-[#0F766E] px-4 text-sm font-medium text-white transition-colors hover:bg-[#0D655E]"
            >
              <Plus className="size-4" aria-hidden="true" />
              <span>Nouvelle actualité</span>
            </Link>
          ) : (
            <Button
              type="button"
              disabled
              title="Réservé aux Responsables de service et Administrateurs SI"
              className="h-9 gap-2 rounded-lg bg-[#0F766E] px-4 text-sm font-medium text-white"
            >
              <Plus className="size-4" aria-hidden="true" />
              <span>Nouvelle actualité</span>
            </Button>
          )}
        </div>
      </section>

      {/* Bandeau de simulation de rôle UI */}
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
            aucun contrôle serveur actif à ce stade. Le rôle sélectionné adapte
            l&apos;affichage des brouillons, archives et actions éditoriales.
          </p>
        </div>

        <div className="flex w-full shrink-0 items-center justify-between gap-2 sm:w-auto sm:justify-end">
          <label
            htmlFor="role-simule"
            className="font-medium whitespace-nowrap text-[#0F172A]"
          >
            Rôle simulé :
          </label>
          <select
            id="role-simule"
            value={roleSimule}
            onChange={(e) => {
              setRoleSimule(e.target.value as RoleUtilisateur);
              setPageCourante(1);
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

      {/* Barre de recherche et filtres */}
      <section
        aria-label="Recherche et filtres des actualités"
        className="flex flex-col gap-3 rounded-xl border border-[#DFE3E8] bg-white p-3.5 shadow-xs sm:p-4 lg:flex-row lg:items-center lg:justify-between"
      >
        <div className="relative w-full lg:max-w-sm">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-[#8492A6]"
            aria-hidden="true"
          />
          <Input
            type="search"
            aria-label="Rechercher une actualité"
            placeholder="Rechercher par titre, résumé ou auteur..."
            value={recherche}
            onChange={(e) => {
              setRecherche(e.target.value);
              setPageCourante(1);
            }}
            className="h-10 border-[#DFE3E8] bg-[#F5F6F8] pl-9 text-sm text-[#0F172A] placeholder:text-[#8492A6] focus-visible:border-[#0F766E] focus-visible:bg-white sm:h-9"
          />
        </div>

        <div className="grid grid-cols-1 gap-2 sm:flex sm:flex-wrap sm:items-center sm:gap-2.5">
          <select
            aria-label="Filtrer par catégorie"
            value={categorie}
            onChange={(e) => {
              setCategorie(e.target.value as "Toutes" | CategorieActualite);
              setPageCourante(1);
            }}
            className="h-10 w-full rounded-lg border border-[#DFE3E8] bg-white px-3 text-sm text-[#0F172A] focus:border-[#0F766E] focus:outline-none sm:h-9 sm:w-auto"
          >
            <option value="Toutes">Toutes les catégories</option>
            {CATEGORIES_ACTUALITE.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          {peutGererEdition && (
            <select
              aria-label="Filtrer par statut"
              value={statut}
              onChange={(e) => {
                setStatut(e.target.value as "Tous" | StatutActualite);
                setPageCourante(1);
              }}
              className="h-10 w-full rounded-lg border border-[#DFE3E8] bg-white px-3 text-sm text-[#0F172A] focus:border-[#0F766E] focus:outline-none sm:h-9 sm:w-auto"
            >
              {STATUTS_FILTRE.map((st) => (
                <option key={st} value={st}>
                  {st === "Tous" ? "Tous les statuts" : st}
                </option>
              ))}
            </select>
          )}

          {filtresActifs && (
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={reinitialiserFiltres}
              className="h-10 w-full gap-1.5 border-[#DFE3E8] text-[#475569] hover:text-[#0F172A] sm:h-9 sm:w-auto"
            >
              <RotateCcw className="size-3.5" aria-hidden="true" />
              <span>Réinitialiser</span>
            </Button>
          )}

          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={simulerChargement}
            className="h-9 text-xs text-[#8492A6] hover:text-[#0F172A]"
          >
            Actualiser
          </Button>
        </div>
      </section>

      {/* État de chargement (Skeleton) */}
      {chargementSimule ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-xl border border-[#DFE3E8] bg-white"
            >
              <Skeleton className="aspect-video w-full rounded-none" />
              <div className="space-y-3 p-4">
                <div className="flex gap-2">
                  <Skeleton className="h-5 w-24 rounded-full" />
                  <Skeleton className="h-5 w-16 rounded-full" />
                </div>
                <Skeleton className="h-5 w-full" />
                <Skeleton className="h-4 w-5/6" />
                <Skeleton className="h-3 w-1/2" />
              </div>
            </div>
          ))}
        </div>
      ) : actualitesPaginees.length === 0 ? (
        /* État vide */
        <Card className="rounded-xl border-[#DFE3E8] bg-white shadow-xs">
          <CardContent className="flex flex-col items-center justify-center px-6 py-14 text-center">
            <div className="mb-3 flex size-11 items-center justify-center rounded-full bg-[#F5F6F8] text-[#8492A6]">
              <Search className="size-5" aria-hidden="true" />
            </div>
            <h2 className="text-base font-semibold text-[#0F172A]">
              Aucune actualité ne correspond à votre recherche
            </h2>
            <p className="mt-1 max-w-md text-sm text-[#475569]">
              Modifiez vos critères de recherche ou réinitialisez les filtres
              pour afficher l&apos;ensemble des publications disponibles.
            </p>
            {filtresActifs && (
              <Button
                type="button"
                variant="outline"
                onClick={reinitialiserFiltres}
                className="mt-4 gap-2 border-[#DFE3E8]"
              >
                <RotateCcw className="size-4" aria-hidden="true" />
                <span>Réinitialiser les filtres</span>
              </Button>
            )}
          </CardContent>
        </Card>
      ) : (
        /* Grille des actualités */
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-3">
          {actualitesPaginees.map((actu) => (
            <Card
              key={actu.id}
              className="flex flex-col overflow-hidden rounded-xl border-[#DFE3E8] bg-white shadow-xs transition-colors hover:border-[#0F766E]/40"
            >
              <Link
                href={`/actualites/${actu.slug}`}
                className="block aspect-video w-full overflow-hidden border-b border-[#DFE3E8] bg-[#F5F6F8]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={actu.imageCouverture}
                  alt={actu.titre}
                  className="h-full w-full object-cover"
                />
              </Link>

              <CardContent className="flex min-w-0 flex-1 flex-col justify-between gap-4 p-4">
                <div className="min-w-0 space-y-2.5">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <NewsCategoryBadge categorie={actu.categorie} />
                    <NewsStatusBadge statut={actu.statut} />
                    <AccessBadge acces={actu.acces} />
                    {actu.epinglee && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#0F766E]">
                        <Pin className="size-3" aria-hidden="true" />
                        Épinglée
                      </span>
                    )}
                  </div>

                  <Link
                    href={`/actualites/${actu.slug}`}
                    className="block break-words text-sm font-semibold leading-snug text-[#0F172A] transition-colors hover:text-[#0F766E]"
                  >
                    {actu.titre}
                  </Link>

                  <p className="break-words text-xs leading-relaxed text-[#475569]">
                    {actu.resume}
                  </p>
                </div>

                <div className="space-y-3 border-t border-[#DFE3E8] pt-3">
                  <div className="flex items-center justify-between gap-2 text-[11px] text-[#8492A6]">
                    <span className="truncate">{actu.auteur}</span>
                    <time className="shrink-0">{actu.datePublication}</time>
                  </div>

                  {peutGererEdition && (
                    <div className="flex flex-wrap items-center justify-between gap-1.5">
                      <Link
                        href={`/actualites/${actu.slug}/edition`}
                        className="inline-flex h-7 items-center gap-1 rounded-md border border-[#DFE3E8] bg-white px-2.5 text-xs font-medium text-[#0F172A] transition-colors hover:bg-[#F5F6F8]"
                      >
                        <Pencil className="size-3" aria-hidden="true" />
                        <span>Modifier</span>
                      </Link>

                      <div className="flex items-center gap-1.5">
                        {actu.statut !== "Archivé" ? (
                          <Button
                            type="button"
                            variant="outline"
                            size="xs"
                            onClick={() => changerStatut(actu.id, "Archivé")}
                            className="h-7 gap-1 border-[#DFE3E8] px-2 text-xs text-[#475569]"
                          >
                            <Archive className="size-3" aria-hidden="true" />
                            <span>Archiver</span>
                          </Button>
                        ) : (
                          <Button
                            type="button"
                            variant="outline"
                            size="xs"
                            onClick={() => changerStatut(actu.id, "Publié")}
                            className="h-7 gap-1 border-[#DFE3E8] px-2 text-xs text-[#0F766E]"
                          >
                            <ArchiveRestore
                              className="size-3"
                              aria-hidden="true"
                            />
                            <span>Restaurer</span>
                          </Button>
                        )}

                        <Button
                          type="button"
                          variant="destructive"
                          size="xs"
                          onClick={() => setActuASupprimer(actu)}
                          aria-label={`Supprimer ${actu.titre}`}
                          className="h-7 px-2"
                        >
                          <Trash2 className="size-3" aria-hidden="true" />
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Pagination */}
      {actualitesVisibles.length > ELEMENTS_PAR_PAGE && (
        <div className="flex flex-col items-center justify-between gap-3 rounded-xl border border-[#DFE3E8] bg-white px-4 py-3 sm:flex-row">
          <p className="text-xs text-[#475569]">
            Page <span className="font-medium text-[#0F172A]">{pageEffectif}</span>{" "}
            sur <span className="font-medium text-[#0F172A]">{totalPages}</span>{" "}
            · {actualitesVisibles.length} publication
            {actualitesVisibles.length > 1 ? "s" : ""}
          </p>

          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={pageEffectif <= 1}
              onClick={() => setPageCourante((p) => Math.max(1, p - 1))}
              className="gap-1 border-[#DFE3E8]"
            >
              <ChevronLeft className="size-4" aria-hidden="true" />
              <span>Précédent</span>
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={pageEffectif >= totalPages}
              onClick={() =>
                setPageCourante((p) => Math.min(totalPages, p + 1))
              }
              className="gap-1 border-[#DFE3E8]"
            >
              <span>Suivant</span>
              <ChevronRight className="size-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      )}

      {/* Modale de confirmation de suppression */}
      <Dialog
        open={Boolean(actuASupprimer)}
        onOpenChange={(open) => {
          if (!open) setActuASupprimer(null);
        }}
      >
        <DialogContent className="border-[#DFE3E8] bg-white sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-[#0F172A]">
              Supprimer cette actualité ?
            </DialogTitle>
            <DialogDescription className="text-[#475569]">
              Cette action retire l&apos;actualité « {actuASupprimer?.titre} »
              de la session en cours (données fictives).
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="gap-2 sm:justify-end">
            <Button
              type="button"
              variant="outline"
              onClick={() => setActuASupprimer(null)}
              className="border-[#DFE3E8]"
            >
              Annuler
            </Button>
            <Button
              type="button"
              variant="destructive"
              onClick={() => {
                if (actuASupprimer) {
                  supprimerActualite(actuASupprimer.id);
                  setActuASupprimer(null);
                }
              }}
            >
              Supprimer définitivement
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
