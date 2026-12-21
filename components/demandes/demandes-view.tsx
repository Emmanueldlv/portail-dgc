"use client";

import { useMemo, useState, type FormEvent } from "react";
import {
  ArrowRight,
  ClipboardList,
  Info,
  Plus,
  Search,
} from "lucide-react";
import type {
  DemandeInterne,
  RoleUtilisateur,
  StatutDemande,
  UtilisateurCourant,
} from "@/types/portal";
import { RequestStatusBadge } from "@/components/dashboard/status-badges";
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
  CATEGORIES_DEMANDE,
  nouvelleDemandeSchema,
  PRIORITES_DEMANDE,
} from "@/lib/validations/portal";

const ORDRE_STATUTS: StatutDemande[] = [
  "Nouvelle",
  "Prise en charge",
  "En cours",
  "Terminée",
];

const ROLES_SIMULES: RoleUtilisateur[] = [
  "Agent",
  "Responsable de service",
  "Administrateur SI",
];

export function DemandesView({
  initialDemandes,
  utilisateur,
}: {
  initialDemandes: DemandeInterne[];
  utilisateur: UtilisateurCourant;
}) {
  const [demandes, setDemandes] = useState<DemandeInterne[]>(initialDemandes);
  const [roleSimule, setRoleSimule] = useState<RoleUtilisateur>(
    utilisateur.role
  );
  const [recherche, setRecherche] = useState("");
  const [filtreStatut, setFiltreStatut] = useState<"Tous" | StatutDemande>(
    "Tous"
  );
  const [demandeActiveId, setDemandeActiveId] = useState<string>(
    initialDemandes[0]?.id ?? ""
  );
  const [modaleOuverte, setModaleOuverte] = useState(false);

  const [objet, setObjet] = useState("");
  const [categorie, setCategorie] = useState<string>(CATEGORIES_DEMANDE[0]);
  const [priorite, setPriorite] = useState<"Normale" | "Haute" | "Urgente">(
    "Normale"
  );
  const [description, setDescription] = useState("");
  const [erreur, setErreur] = useState<string | null>(null);

  const estAdminSI = roleSimule === "Administrateur SI";

  const demandesFiltrees = useMemo(() => {
    const q = recherche.trim().toLowerCase();
    return demandes.filter((d) => {
      if (filtreStatut !== "Tous" && d.statut !== filtreStatut) return false;
      if (!q) return true;
      return (
        d.numero.toLowerCase().includes(q) ||
        d.objet.toLowerCase().includes(q) ||
        d.demandeur.toLowerCase().includes(q)
      );
    });
  }, [demandes, recherche, filtreStatut]);

  const demandeActive =
    demandes.find((d) => d.id === demandeActiveId) ?? demandesFiltrees[0] ?? null;

  function getProchainStatut(statut: StatutDemande): StatutDemande | null {
    const idx = ORDRE_STATUTS.indexOf(statut);
    if (idx === -1 || idx === ORDRE_STATUTS.length - 1) return null;
    return ORDRE_STATUTS[idx + 1];
  }

  function avancerStatut(demande: DemandeInterne) {
    const suivant = getProchainStatut(demande.statut);
    if (!suivant) return;
    setDemandes((prev) =>
      prev.map((d) =>
        d.id === demande.id
          ? {
              ...d,
              statut: suivant,
              chronologie: [
                ...d.chronologie,
                {
                  id: `chr-${Date.now()}`,
                  date: "À l'instant",
                  auteur: "Service SI (Administrateur SI)",
                  message: `Statut avancé à « ${suivant} ». Notification envoyée au demandeur.`,
                  statut: suivant,
                },
              ],
            }
          : d
      )
    );
  }

  function handleCreerDemande(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const parsed = nouvelleDemandeSchema.safeParse({
      objet,
      categorie,
      priorite,
      description,
    });
    if (!parsed.success) {
      setErreur(parsed.error.issues[0]?.message ?? "Formulaire invalide.");
      return;
    }

    const num = 44 + demandes.length - initialDemandes.length;
    const numero = `DEM-${String(num).padStart(4, "0")}`;
    const nouvelle: DemandeInterne = {
      id: `dem-${Date.now()}`,
      numero,
      objet: parsed.data.objet,
      description: parsed.data.description,
      categorie: parsed.data.categorie,
      priorite: parsed.data.priorite,
      statut: "Nouvelle",
      demandeur: utilisateur.nomComplet,
      service: utilisateur.service,
      dateCreation: "À l'instant",
      chronologie: [
        {
          id: `chr-${Date.now()}`,
          date: "À l'instant",
          auteur: utilisateur.nomComplet,
          message: "Demande créée et transmise au service informatique.",
          statut: "Nouvelle",
        },
      ],
    };

    setDemandes((prev) => [nouvelle, ...prev]);
    setDemandeActiveId(nouvelle.id);
    setObjet("");
    setDescription("");
    setErreur(null);
    setModaleOuverte(false);
  }

  return (
    <div className="space-y-6">
      <section className="flex flex-col justify-between gap-4 rounded-xl border border-[#DFE3E8] bg-white p-4 shadow-xs sm:flex-row sm:items-center sm:p-6">
        <div className="min-w-0 space-y-1">
          <p className="text-xs font-semibold tracking-wide text-[#0F766E] uppercase">
            Support informatique
          </p>
          <h1 className="break-words text-xl font-semibold tracking-tight text-[#0F172A] sm:text-2xl">
            Demandes internes
          </h1>
          <p className="text-sm text-[#475569]">
            Suivi numéroté et chronologique des sollicitations adressées au
            service SI.
          </p>
        </div>

        <Button
          type="button"
          onClick={() => setModaleOuverte(true)}
          className="h-9 gap-2 rounded-lg bg-[#0F766E] px-4 text-sm font-medium text-white hover:bg-[#0D655E]"
        >
          <Plus className="size-4" aria-hidden="true" />
          <span>Nouvelle demande</span>
        </Button>
      </section>

      <div className="flex flex-col justify-between gap-3 rounded-xl border border-[#DFE3E8] bg-white px-4 py-3 text-xs text-[#475569] sm:flex-row sm:items-center">
        <div className="flex items-start gap-2 sm:items-center">
          <Info
            className="mt-0.5 size-4 shrink-0 text-[#0F766E] sm:mt-0"
            aria-hidden="true"
          />
          <p>
            Seul le rôle <strong>Administrateur SI</strong> peut faire avancer
            le statut d&apos;une demande dans l&apos;ordre (simulation UI).
          </p>
        </div>
        <div className="flex w-full shrink-0 items-center justify-between gap-2 sm:w-auto sm:justify-end">
          <label
            htmlFor="role-dem-simule"
            className="font-medium whitespace-nowrap text-[#0F172A]"
          >
            Rôle simulé :
          </label>
          <select
            id="role-dem-simule"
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

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        <div className="min-w-0 space-y-4 xl:col-span-5">
          <div className="flex flex-col gap-2.5 rounded-xl border border-[#DFE3E8] bg-white p-3.5 shadow-xs sm:flex-row">
            <div className="relative flex-1">
              <Search
                className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-[#8492A6]"
                aria-hidden="true"
              />
              <Input
                type="search"
                aria-label="Rechercher une demande"
                placeholder="Numéro DEM-..., objet..."
                value={recherche}
                onChange={(e) => setRecherche(e.target.value)}
                className="h-9 border-[#DFE3E8] bg-[#F5F6F8] pl-9 text-sm"
              />
            </div>
            <select
              aria-label="Filtrer par statut"
              value={filtreStatut}
              onChange={(e) =>
                setFiltreStatut(e.target.value as "Tous" | StatutDemande)
              }
              className="h-9 rounded-lg border border-[#DFE3E8] bg-white px-2.5 text-sm text-[#0F172A]"
            >
              <option value="Tous">Tous</option>
              {ORDRE_STATUTS.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2.5">
            {demandesFiltrees.length === 0 ? (
              <Card className="rounded-xl border-[#DFE3E8] bg-white p-8 text-center">
                <ClipboardList className="mx-auto mb-2 size-7 text-[#8492A6]" />
                <p className="text-sm font-medium text-[#0F172A]">
                  Aucune demande trouvée
                </p>
              </Card>
            ) : (
              demandesFiltrees.map((demande) => {
                const actif = demandeActive?.id === demande.id;
                return (
                  <button
                    key={demande.id}
                    type="button"
                    onClick={() => setDemandeActiveId(demande.id)}
                    className={`w-full rounded-xl border p-4 text-left shadow-xs transition-colors ${
                      actif
                        ? "border-[#0F766E] bg-[#F0FDFA]/50"
                        : "border-[#DFE3E8] bg-white hover:border-[#0F766E]/40"
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold text-[#0F766E]">
                        {demande.numero}
                      </span>
                      <RequestStatusBadge statut={demande.statut} />
                    </div>
                    <p className="mt-2 break-words text-sm font-medium text-[#0F172A]">
                      {demande.objet}
                    </p>
                    <p className="mt-1 text-xs text-[#8492A6]">
                      {demande.categorie} · {demande.dateCreation}
                    </p>
                  </button>
                );
              })
            )}
          </div>
        </div>

        <div className="min-w-0 xl:col-span-7">
          {demandeActive ? (
            <Card className="rounded-xl border-[#DFE3E8] bg-white shadow-xs">
              <CardHeader className="flex flex-row flex-wrap items-start justify-between gap-3 border-b border-[#DFE3E8] p-5">
                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-semibold text-[#0F766E]">
                      {demandeActive.numero}
                    </span>
                    <RequestStatusBadge statut={demandeActive.statut} />
                    <span className="rounded-full border border-[#DFE3E8] bg-[#F5F6F8] px-2 py-0.5 text-[11px] font-medium text-[#475569]">
                      Priorité : {demandeActive.priorite}
                    </span>
                  </div>
                  <CardTitle className="break-words text-lg font-semibold text-[#0F172A]">
                    {demandeActive.objet}
                  </CardTitle>
                  <p className="text-xs text-[#8492A6]">
                    Par {demandeActive.demandeur} · {demandeActive.service}
                  </p>
                </div>

                {estAdminSI && getProchainStatut(demandeActive.statut) && (
                  <Button
                    type="button"
                    size="sm"
                    onClick={() => avancerStatut(demandeActive)}
                    className="h-9 gap-1.5 bg-[#0F766E] text-white hover:bg-[#0D655E]"
                  >
                    <span>
                      Passer à « {getProchainStatut(demandeActive.statut)} »
                    </span>
                    <ArrowRight className="size-3.5" aria-hidden="true" />
                  </Button>
                )}
              </CardHeader>

              <CardContent className="space-y-6 p-5">
                <div className="space-y-1.5">
                  <h2 className="text-xs font-semibold tracking-wide text-[#475569] uppercase">
                    Description
                  </h2>
                  <p className="break-words text-sm leading-relaxed text-[#0F172A]">
                    {demandeActive.description}
                  </p>
                </div>

                <div className="space-y-3 border-t border-[#DFE3E8] pt-5">
                  <h2 className="text-xs font-semibold tracking-wide text-[#475569] uppercase">
                    Chronologie de traitement
                  </h2>
                  <ol className="space-y-3 border-l-2 border-[#DFE3E8] pl-4">
                    {demandeActive.chronologie.map((etape) => (
                      <li key={etape.id} className="relative space-y-1">
                        <span className="absolute top-1.5 -left-[21px] size-2.5 rounded-full border-2 border-white bg-[#0F766E]" />
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-xs font-semibold text-[#0F172A]">
                            {etape.auteur}
                          </span>
                          {etape.statut && (
                            <RequestStatusBadge statut={etape.statut} />
                          )}
                          <span className="text-[11px] text-[#8492A6]">
                            {etape.date}
                          </span>
                        </div>
                        <p className="break-words text-xs leading-relaxed text-[#475569]">
                          {etape.message}
                        </p>
                      </li>
                    ))}
                  </ol>
                </div>
              </CardContent>
            </Card>
          ) : null}
        </div>
      </div>

      <Dialog open={modaleOuverte} onOpenChange={setModaleOuverte}>
        <DialogContent className="border-[#DFE3E8] bg-white sm:max-w-lg">
          <DialogHeader>
            <DialogTitle className="text-[#0F172A]">
              Nouvelle demande interne
            </DialogTitle>
            <DialogDescription className="text-[#475569]">
              Un numéro automatique DEM-XXXX sera attribué à votre demande.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleCreerDemande} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="dem-objet">Objet</Label>
              <Input
                id="dem-objet"
                placeholder="Ex. Problème d'accès à la messagerie"
                value={objet}
                onChange={(e) => setObjet(e.target.value)}
                className="border-[#DFE3E8]"
              />
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="dem-cat">Catégorie</Label>
                <select
                  id="dem-cat"
                  value={categorie}
                  onChange={(e) => setCategorie(e.target.value)}
                  className="h-9 w-full rounded-lg border border-[#DFE3E8] bg-white px-2.5 text-sm"
                >
                  {CATEGORIES_DEMANDE.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="dem-prio">Priorité</Label>
                <select
                  id="dem-prio"
                  value={priorite}
                  onChange={(e) =>
                    setPriorite(
                      e.target.value as "Normale" | "Haute" | "Urgente"
                    )
                  }
                  className="h-9 w-full rounded-lg border border-[#DFE3E8] bg-white px-2.5 text-sm"
                >
                  {PRIORITES_DEMANDE.map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="dem-desc">Description</Label>
              <Textarea
                id="dem-desc"
                rows={4}
                placeholder="Précisez votre besoin ou le problème rencontré..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="border-[#DFE3E8]"
              />
            </div>

            {erreur && (
              <p role="alert" className="text-xs text-red-600">
                {erreur}
              </p>
            )}

            <DialogFooter className="gap-2 sm:justify-end">
              <Button
                type="button"
                variant="outline"
                onClick={() => setModaleOuverte(false)}
                className="border-[#DFE3E8]"
              >
                Annuler
              </Button>
              <Button
                type="submit"
                className="bg-[#0F766E] text-white hover:bg-[#0D655E]"
              >
                Envoyer la demande
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
