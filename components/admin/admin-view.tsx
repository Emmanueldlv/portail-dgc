"use client";

import { useState, type FormEvent } from "react";
import {
  Building2,
  Power,
  Search,
  Shield,
  UserPlus,
  Users,
} from "lucide-react";
import type {
  CompteUtilisateur,
  RoleUtilisateur,
  ServiceDGC,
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
import {
  nouveauCompteSchema,
  ROLES_UTILISATEUR,
} from "@/lib/validations/portal";

export function AdminView({
  initialComptes,
  services,
}: {
  initialComptes: CompteUtilisateur[];
  services: ServiceDGC[];
}) {
  const [comptes, setComptes] = useState<CompteUtilisateur[]>(initialComptes);
  const [recherche, setRecherche] = useState("");
  const [modaleOuverte, setModaleOuverte] = useState(false);

  const [nomComplet, setNomComplet] = useState("");
  const [email, setEmail] = useState("");
  const [poste, setPoste] = useState("");
  const [service, setService] = useState(services[0]?.nom ?? "");
  const [role, setRole] = useState<RoleUtilisateur>("Agent");
  const [erreur, setErreur] = useState<string | null>(null);

  const comptesFiltres = comptes.filter((c) => {
    const q = recherche.trim().toLowerCase();
    if (!q) return true;
    return (
      c.nomComplet.toLowerCase().includes(q) ||
      c.email.toLowerCase().includes(q) ||
      c.service.toLowerCase().includes(q)
    );
  });

  function basculerActivation(id: string) {
    setComptes((prev) =>
      prev.map((c) => (c.id === id ? { ...c, actif: !c.actif } : c))
    );
  }

  function handleCreerCompte(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const parsed = nouveauCompteSchema.safeParse({
      nomComplet,
      email,
      poste,
      service,
      role,
    });
    if (!parsed.success) {
      setErreur(parsed.error.issues[0]?.message ?? "Formulaire invalide.");
      return;
    }

    const nouveau: CompteUtilisateur = {
      id: `usr-${Date.now()}`,
      nomComplet: parsed.data.nomComplet,
      email: parsed.data.email,
      poste: parsed.data.poste,
      service: parsed.data.service,
      role: parsed.data.role,
      actif: true,
      dateCreation: "Aujourd'hui",
      derniereConnexion: "Jamais connecté",
    };

    setComptes((prev) => [nouveau, ...prev]);
    setNomComplet("");
    setEmail("");
    setPoste("");
    setErreur(null);
    setModaleOuverte(false);
  }

  return (
    <div className="space-y-6">
      <section className="flex flex-col justify-between gap-4 rounded-xl border border-[#DFE3E8] bg-white p-4 shadow-xs sm:flex-row sm:items-center sm:p-6">
        <div className="min-w-0 space-y-1">
          <p className="text-xs font-semibold tracking-wide text-[#0F766E] uppercase">
            Espace Administrateur SI
          </p>
          <h1 className="break-words text-xl font-semibold tracking-tight text-[#0F172A] sm:text-2xl">
            Administration
          </h1>
          <p className="text-sm text-[#475569]">
            Gestion des comptes utilisateurs et des services. Un compte est
            désactivé, jamais supprimé.
          </p>
        </div>

        <Button
          type="button"
          onClick={() => setModaleOuverte(true)}
          className="h-9 gap-2 rounded-lg bg-[#0F766E] px-4 text-sm font-medium text-white hover:bg-[#0D655E]"
        >
          <UserPlus className="size-4" aria-hidden="true" />
          <span>Créer un compte</span>
        </Button>
      </section>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Card className="rounded-xl border-[#DFE3E8] bg-white shadow-xs">
          <CardContent className="flex items-center justify-between p-5">
            <div>
              <p className="text-xs text-[#475569]">Comptes actifs</p>
              <p className="text-2xl font-semibold text-[#0F172A]">
                {comptes.filter((c) => c.actif).length}
              </p>
            </div>
            <Users className="size-5 text-[#0F766E]" />
          </CardContent>
        </Card>
        <Card className="rounded-xl border-[#DFE3E8] bg-white shadow-xs">
          <CardContent className="flex items-center justify-between p-5">
            <div>
              <p className="text-xs text-[#475569]">Comptes désactivés</p>
              <p className="text-2xl font-semibold text-[#0F172A]">
                {comptes.filter((c) => !c.actif).length}
              </p>
            </div>
            <Shield className="size-5 text-[#8492A6]" />
          </CardContent>
        </Card>
        <Card className="rounded-xl border-[#DFE3E8] bg-white shadow-xs">
          <CardContent className="flex items-center justify-between p-5">
            <div>
              <p className="text-xs text-[#475569]">Services</p>
              <p className="text-2xl font-semibold text-[#0F172A]">
                {services.length}
              </p>
            </div>
            <Building2 className="size-5 text-[#0F766E]" />
          </CardContent>
        </Card>
      </div>

      <Card className="rounded-xl border-[#DFE3E8] bg-white shadow-xs">
        <CardHeader className="flex flex-col gap-3 border-b border-[#DFE3E8] p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
          <CardTitle className="text-base font-semibold text-[#0F172A]">
            Utilisateurs ({comptesFiltres.length})
          </CardTitle>
          <div className="relative w-full sm:max-w-xs">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-[#8492A6]"
              aria-hidden="true"
            />
            <Input
              type="search"
              aria-label="Rechercher un compte"
              placeholder="Nom, e-mail ou service..."
              value={recherche}
              onChange={(e) => setRecherche(e.target.value)}
              className="h-9 border-[#DFE3E8] bg-[#F5F6F8] pl-9 text-sm"
            />
          </div>
        </CardHeader>

        <CardContent className="divide-y divide-[#DFE3E8] p-0">
          {comptesFiltres.map((compte) => (
            <div
              key={compte.id}
              className="flex flex-col justify-between gap-3 px-4 py-4 sm:px-5 lg:flex-row lg:items-center"
            >
              <div className="min-w-0 space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="break-words text-sm font-semibold text-[#0F172A]">
                    {compte.nomComplet}
                  </p>
                  <span
                    className={`rounded-full border px-2 py-0.5 text-[11px] font-medium ${
                      compte.actif
                        ? "border-[#99F6E4] bg-[#F0FDFA] text-[#0F766E]"
                        : "border-slate-200 bg-slate-100 text-[#475569]"
                    }`}
                  >
                    {compte.actif ? "Actif" : "Désactivé"}
                  </span>
                  <span className="rounded-full border border-[#DFE3E8] bg-[#F5F6F8] px-2 py-0.5 text-[11px] text-[#475569]">
                    {compte.role}
                  </span>
                </div>
                <p className="break-all text-xs text-[#0F766E]">{compte.email}</p>
                <p className="break-words text-xs text-[#8492A6]">
                  {compte.poste} · {compte.service} · Dernière connexion :{" "}
                  {compte.derniereConnexion}
                </p>
              </div>

              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => basculerActivation(compte.id)}
                className={`h-8 shrink-0 gap-1.5 border-[#DFE3E8] text-xs ${
                  compte.actif
                    ? "text-red-700 hover:bg-red-50"
                    : "text-[#0F766E] hover:bg-[#F0FDFA]"
                }`}
              >
                <Power className="size-3.5" aria-hidden="true" />
                <span>{compte.actif ? "Désactiver" : "Réactiver"}</span>
              </Button>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card className="rounded-xl border-[#DFE3E8] bg-white shadow-xs">
        <CardHeader className="border-b border-[#DFE3E8] p-4 sm:p-5">
          <CardTitle className="text-base font-semibold text-[#0F172A]">
            Services rattachés
          </CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 gap-3 p-4 sm:grid-cols-2 sm:p-5">
          {services.map((srv) => (
            <div
              key={srv.id}
              className="rounded-lg border border-[#DFE3E8] bg-[#F5F6F8]/60 p-4"
            >
              <div className="flex items-center justify-between gap-2">
                <p className="break-words text-sm font-semibold text-[#0F172A]">
                  {srv.nom}
                </p>
                <span className="shrink-0 rounded bg-white px-2 py-0.5 font-mono text-[11px] font-medium text-[#0F766E] border border-[#DFE3E8]">
                  {srv.sigle}
                </span>
              </div>
              <p className="mt-1 text-xs text-[#475569]">
                Responsable : {srv.responsable} · {srv.effectif} agents
              </p>
            </div>
          ))}
        </CardContent>
      </Card>

      <Dialog open={modaleOuverte} onOpenChange={setModaleOuverte}>
        <DialogContent className="border-[#DFE3E8] bg-white sm:max-w-lg">
          <DialogHeader>
            <DialogTitle className="text-[#0F172A]">
              Créer un compte utilisateur
            </DialogTitle>
            <DialogDescription className="text-[#475569]">
              Aucun enregistrement libre n&apos;est permis. L&apos;agent devra
              changer son mot de passe à sa première connexion.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleCreerCompte} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="adm-nom">Nom complet</Label>
              <Input
                id="adm-nom"
                value={nomComplet}
                onChange={(e) => setNomComplet(e.target.value)}
                className="border-[#DFE3E8]"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="adm-email">Adresse e-mail professionnelle</Label>
              <Input
                id="adm-email"
                type="email"
                placeholder="prenom.nom@commerce.gouv.ga"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="border-[#DFE3E8]"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="adm-poste">Poste</Label>
              <Input
                id="adm-poste"
                value={poste}
                onChange={(e) => setPoste(e.target.value)}
                className="border-[#DFE3E8]"
              />
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="adm-service">Service</Label>
                <select
                  id="adm-service"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="h-9 w-full rounded-lg border border-[#DFE3E8] bg-white px-2.5 text-sm"
                >
                  {services.map((s) => (
                    <option key={s.id} value={s.nom}>
                      {s.nom}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="adm-role">Rôle</Label>
                <select
                  id="adm-role"
                  value={role}
                  onChange={(e) => setRole(e.target.value as RoleUtilisateur)}
                  className="h-9 w-full rounded-lg border border-[#DFE3E8] bg-white px-2.5 text-sm"
                >
                  {ROLES_UTILISATEUR.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
              </div>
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
                Créer le compte
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
