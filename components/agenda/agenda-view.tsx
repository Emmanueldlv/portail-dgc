"use client";

import { useMemo, useState, type FormEvent } from "react";
import {
  BellRing,
  CalendarDays,
  CalendarPlus,
  Check,
  Clock,
  Copy,
  Download,
  ExternalLink,
  Mail,
  MapPin,
  Pencil,
  RotateCcw,
  Users,
} from "lucide-react";
import type {
  AgentAnnuaire,
  DelaiRappel,
  ReponseParticipation,
  Reunion,
  StatutReunion,
  UtilisateurCourant,
} from "@/types/portal";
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
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { DELAIS_RAPPEL, reunionSchema } from "@/lib/validations/phase3";

const STYLE_STATUT_REUNION: Record<StatutReunion, string> = {
  "À venir": "border-[#99F6E4] bg-[#F0FDFA] text-[#0F766E]",
  "En cours": "border-sky-200 bg-sky-50 text-sky-800",
  Terminée: "border-slate-200 bg-slate-100 text-[#475569]",
  Annulée: "border-red-200 bg-red-50 text-red-700",
};

const STATUTS_REUNION: ("Tous" | StatutReunion)[] = [
  "Tous",
  "À venir",
  "En cours",
  "Terminée",
  "Annulée",
];

function formaterDateFr(dateIso: string): string {
  const [y, m, d] = dateIso.split("-").map(Number);
  if (!y || !m || !d) return dateIso;
  return new Date(y, m - 1, d).toLocaleDateString("fr-FR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function telechargerIcs(reunion: Reunion) {
  const dtStart = `${reunion.dateIso.replace(/-/g, "")}T${reunion.heureDebut.replace(":", "")}00`;
  const dtEnd = `${reunion.dateIso.replace(/-/g, "")}T${reunion.heureFin.replace(":", "")}00`;
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Portail DGC//Agenda//FR",
    "BEGIN:VEVENT",
    `UID:${reunion.id}@portail-dgc.local`,
    `DTSTART:${dtStart}`,
    `DTEND:${dtEnd}`,
    `SUMMARY:${reunion.titre}`,
    `LOCATION:${reunion.lieu}`,
    `DESCRIPTION:${reunion.ordreDuJour.replace(/\n/g, " ")}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${reunion.id}.ics`;
  link.click();
  URL.revokeObjectURL(url);
}

export function AgendaView({
  initialReunions,
  services,
  agents,
  utilisateur,
}: {
  initialReunions: Reunion[];
  services: string[];
  agents: AgentAnnuaire[];
  utilisateur: UtilisateurCourant;
}) {
  const [reunions, setReunions] = useState<Reunion[]>(initialReunions);
  const [filtreService, setFiltreService] = useState("Tous");
  const [filtreStatut, setFiltreStatut] = useState<"Tous" | StatutReunion>(
    "Tous"
  );
  const [rappelCopieId, setRappelCopieId] = useState<string | null>(null);

  const [modaleOuverte, setModaleOuverte] = useState(false);
  const [reunionEdition, setReunionEdition] = useState<Reunion | null>(null);

  const [titre, setTitre] = useState("");
  const [service, setService] = useState(services[0] ?? utilisateur.service);
  const [dateIso, setDateIso] = useState("2026-12-29");
  const [heureDebut, setHeureDebut] = useState("10:00");
  const [heureFin, setHeureFin] = useState("11:30");
  const [lieu, setLieu] = useState("");
  const [lienExterne, setLienExterne] = useState("");
  const [ordreDuJour, setOrdreDuJour] = useState("");
  const [rappelDelai, setRappelDelai] = useState<DelaiRappel>("1 h");
  const [participantsIds, setParticipantsIds] = useState<string[]>([
    agents[0]?.id ?? "",
  ]);
  const [erreur, setErreur] = useState<string | null>(null);

  const reunionsProches = useMemo(
    () =>
      reunions.filter((r) => r.statut === "À venir" || r.statut === "En cours"),
    [reunions]
  );

  const reunionsFiltrees = useMemo(() => {
    return reunions
      .filter((r) => {
        if (filtreService !== "Tous" && r.service !== filtreService) return false;
        if (filtreStatut !== "Tous" && r.statut !== filtreStatut) return false;
        return true;
      })
      .sort((a, b) =>
        `${a.dateIso} ${a.heureDebut}`.localeCompare(
          `${b.dateIso} ${b.heureDebut}`
        )
      );
  }, [reunions, filtreService, filtreStatut]);

  const filtresActifs = filtreService !== "Tous" || filtreStatut !== "Tous";

  function ouvrirCreation() {
    setReunionEdition(null);
    setTitre("");
    setService(services[0] ?? utilisateur.service);
    setDateIso("2026-12-29");
    setHeureDebut("10:00");
    setHeureFin("11:30");
    setLieu("Salle de conférence — 3e étage");
    setLienExterne("");
    setOrdreDuJour("");
    setRappelDelai("1 h");
    setParticipantsIds(agents[0] ? [agents[0].id] : []);
    setErreur(null);
    setModaleOuverte(true);
  }

  function ouvrirEdition(reunion: Reunion) {
    setReunionEdition(reunion);
    setTitre(reunion.titre);
    setService(reunion.service);
    setDateIso(reunion.dateIso);
    setHeureDebut(reunion.heureDebut);
    setHeureFin(reunion.heureFin);
    setLieu(reunion.lieu);
    setLienExterne(reunion.lienExterne ?? "");
    setOrdreDuJour(reunion.ordreDuJour);
    setRappelDelai(reunion.rappelDelai);
    setParticipantsIds(reunion.participants.map((p) => p.agentId));
    setErreur(null);
    setModaleOuverte(true);
  }

  function toggleParticipant(id: string) {
    setParticipantsIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const parsed = reunionSchema.safeParse({
      titre,
      service,
      dateIso,
      heureDebut,
      heureFin,
      lieu,
      lienExterne: lienExterne || undefined,
      ordreDuJour,
      rappelDelai,
      participantsIds,
    });

    if (!parsed.success) {
      setErreur(parsed.error.issues[0]?.message ?? "Formulaire invalide.");
      return;
    }

    const participantsSelectionnes = agents
      .filter((a) => parsed.data.participantsIds.includes(a.id))
      .map((a) => ({
        agentId: a.id,
        nomComplet: a.nomComplet,
        service: a.service,
        reponse: "En attente" as ReponseParticipation,
      }));

    if (reunionEdition) {
      setReunions((prev) =>
        prev.map((r) =>
          r.id === reunionEdition.id
            ? {
                ...r,
                ...parsed.data,
                participants: participantsSelectionnes,
              }
            : r
        )
      );
    } else {
      const nouvelle: Reunion = {
        id: `reu-${Date.now()}`,
        ...parsed.data,
        rappelEmailPrevu: true,
        statut: "À venir",
        organisateur: utilisateur.nomComplet,
        participants: participantsSelectionnes,
      };
      setReunions((prev) => [nouvelle, ...prev]);
    }

    setModaleOuverte(false);
    setErreur(null);
  }

  function changerMaReponse(reunionId: string, reponse: ReponseParticipation) {
    setReunions((prev) =>
      prev.map((r) => {
        if (r.id !== reunionId) return r;
        const existant = r.participants.find(
          (p) => p.nomComplet === utilisateur.nomComplet
        );
        if (existant) {
          return {
            ...r,
            participants: r.participants.map((p) =>
              p.nomComplet === utilisateur.nomComplet ? { ...p, reponse } : p
            ),
          };
        }
        return {
          ...r,
          participants: [
            ...r.participants,
            {
              agentId: utilisateur.id,
              nomComplet: utilisateur.nomComplet,
              service: utilisateur.service,
              reponse,
            },
          ],
        };
      })
    );
  }

  function copierRappel(reunion: Reunion) {
    const texte = `Rappel DGC : ${reunion.titre} — ${formaterDateFr(
      reunion.dateIso
    )} (${reunion.heureDebut}–${reunion.heureFin}) · ${reunion.lieu}.`;
    navigator.clipboard?.writeText(texte).catch(() => undefined);
    setRappelCopieId(reunion.id);
    setTimeout(() => setRappelCopieId(null), 1800);
  }

  return (
    <div className="space-y-6">
      <section className="flex flex-col justify-between gap-4 rounded-xl border border-[#DFE3E8] bg-white p-4 shadow-xs sm:flex-row sm:items-center sm:p-6">
        <div className="min-w-0 space-y-1">
          <p className="text-xs font-semibold tracking-wide text-[#0F766E] uppercase">
            Coordination interne
          </p>
          <h1 className="break-words text-xl font-semibold tracking-tight text-[#0F172A] sm:text-2xl">
            Agenda et réunions partagés
          </h1>
          <p className="text-sm text-[#475569]">
            Planification des réunions par service, rappels internes et export
            calendrier (.ics).
          </p>
        </div>

        <Button
          type="button"
          onClick={ouvrirCreation}
          className="h-9 gap-2 rounded-lg bg-[#0F766E] px-4 text-sm font-medium text-white hover:bg-[#0D655E]"
        >
          <CalendarPlus className="size-4" aria-hidden="true" />
          <span>Nouvelle réunion</span>
        </Button>
      </section>

      {/* Bannière d'alerte interne */}
      {reunionsProches.length > 0 && (
        <div className="flex flex-col justify-between gap-3 rounded-xl border border-[#99F6E4] bg-[#F0FDFA] p-4 text-xs text-[#0F172A] sm:flex-row sm:items-center">
          <div className="flex items-start gap-2.5">
            <BellRing
              className="mt-0.5 size-4 shrink-0 text-[#0F766E]"
              aria-hidden="true"
            />
            <div className="space-y-0.5">
              <p className="font-semibold">
                {reunionsProches.length} réunion
                {reunionsProches.length > 1 ? "s" : ""} proche
                {reunionsProches.length > 1 ? "s" : ""} avec alerte interne
              </p>
              <p className="text-[#475569]">
                Prochaine : <strong>{reunionsProches[0].titre}</strong> (
                {formaterDateFr(reunionsProches[0].dateIso)} à{" "}
                {reunionsProches[0].heureDebut} · rappel{" "}
                {reunionsProches[0].rappelDelai} avant).
              </p>
            </div>
          </div>

          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#DFE3E8] bg-white px-3 py-1 text-[11px] font-medium text-[#475569]">
            <Mail className="size-3.5 text-[#0F766E]" aria-hidden="true" />
            <span>Rappel e-mail prévu (backend à venir)</span>
          </span>
        </div>
      )}

      {/* Filtres */}
      <section className="flex flex-col gap-3 rounded-xl border border-[#DFE3E8] bg-white p-3.5 shadow-xs sm:flex-row sm:flex-wrap sm:items-center sm:p-4">
        <select
          aria-label="Filtrer par service"
          value={filtreService}
          onChange={(e) => setFiltreService(e.target.value)}
          className="h-10 w-full rounded-lg border border-[#DFE3E8] bg-white px-3 text-sm text-[#0F172A] sm:h-9 sm:w-auto"
        >
          <option value="Tous">Tous les services</option>
          {services.map((srv) => (
            <option key={srv} value={srv}>
              {srv}
            </option>
          ))}
        </select>

        <select
          aria-label="Filtrer par statut"
          value={filtreStatut}
          onChange={(e) =>
            setFiltreStatut(e.target.value as "Tous" | StatutReunion)
          }
          className="h-10 w-full rounded-lg border border-[#DFE3E8] bg-white px-3 text-sm text-[#0F172A] sm:h-9 sm:w-auto"
        >
          {STATUTS_REUNION.map((st) => (
            <option key={st} value={st}>
              {st === "Tous" ? "Tous les statuts" : st}
            </option>
          ))}
        </select>

        {filtresActifs && (
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => {
              setFiltreService("Tous");
              setFiltreStatut("Tous");
            }}
            className="h-10 w-full gap-1.5 border-[#DFE3E8] text-[#475569] sm:h-9 sm:w-auto"
          >
            <RotateCcw className="size-3.5" aria-hidden="true" />
            <span>Réinitialiser</span>
          </Button>
        )}
      </section>

      {/* Liste chronologique des réunions */}
      {reunionsFiltrees.length === 0 ? (
        <Card className="rounded-xl border-[#DFE3E8] bg-white shadow-xs">
          <CardContent className="flex flex-col items-center justify-center px-6 py-12 text-center">
            <CalendarDays
              className="mb-3 size-8 text-[#8492A6]"
              aria-hidden="true"
            />
            <p className="text-sm font-semibold text-[#0F172A]">
              Aucune réunion trouvée
            </p>
            <p className="mt-1 text-xs text-[#475569]">
              Ajustez vos filtres ou planifiez une nouvelle réunion.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {reunionsFiltrees.map((reunion) => {
            const maParticipation =
              reunion.participants.find(
                (p) => p.nomComplet === utilisateur.nomComplet
              )?.reponse ?? "En attente";

            return (
              <Card
                key={reunion.id}
                className="rounded-xl border-[#DFE3E8] bg-white shadow-xs"
              >
                <CardContent className="space-y-4 p-4 sm:p-5">
                  <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                    <div className="min-w-0 space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`inline-flex rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${STYLE_STATUT_REUNION[reunion.statut]}`}
                        >
                          {reunion.statut}
                        </span>
                        <span className="rounded-full border border-[#DFE3E8] bg-[#F5F6F8] px-2.5 py-0.5 text-[11px] font-medium text-[#475569]">
                          Rappel : {reunion.rappelDelai}
                        </span>
                        <span className="text-xs text-[#8492A6]">
                          {reunion.service}
                        </span>
                      </div>

                      <h2 className="break-words text-base font-semibold text-[#0F172A]">
                        {reunion.titre}
                      </h2>

                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#475569]">
                        <span className="inline-flex items-center gap-1.5">
                          <CalendarDays className="size-3.5 text-[#0F766E]" />
                          {formaterDateFr(reunion.dateIso)}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Clock className="size-3.5 text-[#0F766E]" />
                          {reunion.heureDebut} – {reunion.heureFin}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="size-3.5 text-[#8492A6]" />
                          {reunion.lieu}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-wrap shrink-0 items-center gap-1.5">
                      <Button
                        type="button"
                        variant="outline"
                        size="xs"
                        onClick={() => ouvrirEdition(reunion)}
                        className="h-8 gap-1 border-[#DFE3E8] px-2.5 text-xs text-[#0F172A]"
                      >
                        <Pencil className="size-3" />
                        <span>Modifier</span>
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        size="xs"
                        onClick={() => copierRappel(reunion)}
                        className="h-8 gap-1 border-[#DFE3E8] px-2.5 text-xs text-[#475569]"
                      >
                        {rappelCopieId === reunion.id ? (
                          <Check className="size-3 text-[#0F766E]" />
                        ) : (
                          <Copy className="size-3" />
                        )}
                        <span>
                          {rappelCopieId === reunion.id ? "Copié" : "Rappel"}
                        </span>
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        size="xs"
                        onClick={() => telechargerIcs(reunion)}
                        className="h-8 gap-1 border-[#DFE3E8] px-2.5 text-xs text-[#0F766E]"
                      >
                        <Download className="size-3" />
                        <span>.ics</span>
                      </Button>
                    </div>
                  </div>

                  <p className="break-words text-xs leading-relaxed text-[#475569]">
                    {reunion.ordreDuJour}
                  </p>

                  {reunion.lienExterne && (
                    <a
                      href={reunion.lienExterne}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0F766E] hover:underline"
                    >
                      <ExternalLink className="size-3.5" />
                      <span>Rejoindre le lien externe</span>
                    </a>
                  )}

                  <div className="flex flex-col justify-between gap-3 border-t border-[#DFE3E8] pt-3 sm:flex-row sm:items-center">
                    <div className="flex flex-wrap items-center gap-1.5 text-xs text-[#475569]">
                      <Users className="size-3.5 text-[#8492A6]" />
                      <span>
                        {reunion.participants.length} participant
                        {reunion.participants.length > 1 ? "s" : ""} · Ma
                        réponse :
                      </span>
                      <span className="font-semibold text-[#0F172A]">
                        {maParticipation}
                      </span>
                    </div>

                    {reunion.statut !== "Terminée" &&
                      reunion.statut !== "Annulée" && (
                        <div className="flex flex-wrap items-center gap-1.5">
                          {(
                            [
                              "Confirmé",
                              "En attente",
                              "Décliné",
                            ] as ReponseParticipation[]
                          ).map((rep) => (
                            <button
                              key={rep}
                              type="button"
                              onClick={() => changerMaReponse(reunion.id, rep)}
                              className={`rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                                maParticipation === rep
                                  ? "border-[#0F766E] bg-[#0F766E] text-white"
                                  : "border-[#DFE3E8] bg-white text-[#475569] hover:border-[#0F766E]/50"
                              }`}
                            >
                              {rep}
                            </button>
                          ))}
                        </div>
                      )}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      {/* Modale création / édition */}
      <Dialog open={modaleOuverte} onOpenChange={setModaleOuverte}>
        <DialogContent className="max-h-[90vh] overflow-y-auto border-[#DFE3E8] bg-white sm:max-w-lg">
          <DialogHeader>
            <DialogTitle className="text-[#0F172A]">
              {reunionEdition ? "Modifier la réunion" : "Planifier une réunion"}
            </DialogTitle>
            <DialogDescription className="text-[#475569]">
              Rappel interne activé automatiquement. Envoi e-mail prévu lors du
              branchement backend.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="reu-titre">Titre</Label>
              <Input
                id="reu-titre"
                value={titre}
                onChange={(e) => setTitre(e.target.value)}
                className="border-[#DFE3E8]"
              />
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="reu-service">Service</Label>
                <select
                  id="reu-service"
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
              <div className="space-y-1.5">
                <Label htmlFor="reu-rappel">Délai de rappel</Label>
                <select
                  id="reu-rappel"
                  value={rappelDelai}
                  onChange={(e) =>
                    setRappelDelai(e.target.value as DelaiRappel)
                  }
                  className="h-9 w-full rounded-lg border border-[#DFE3E8] bg-white px-2.5 text-sm"
                >
                  {DELAIS_RAPPEL.map((d) => (
                    <option key={d} value={d}>
                      {d} avant
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="space-y-1.5">
                <Label htmlFor="reu-date">Date</Label>
                <Input
                  id="reu-date"
                  type="date"
                  value={dateIso}
                  onChange={(e) => setDateIso(e.target.value)}
                  className="border-[#DFE3E8]"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="reu-debut">Début</Label>
                <Input
                  id="reu-debut"
                  type="time"
                  value={heureDebut}
                  onChange={(e) => setHeureDebut(e.target.value)}
                  className="border-[#DFE3E8]"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="reu-fin">Fin</Label>
                <Input
                  id="reu-fin"
                  type="time"
                  value={heureFin}
                  onChange={(e) => setHeureFin(e.target.value)}
                  className="border-[#DFE3E8]"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="reu-lieu">Lieu / Salle</Label>
              <Input
                id="reu-lieu"
                value={lieu}
                onChange={(e) => setLieu(e.target.value)}
                className="border-[#DFE3E8]"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="reu-lien">Lien externe (optionnel)</Label>
              <Input
                id="reu-lien"
                placeholder="https://..."
                value={lienExterne}
                onChange={(e) => setLienExterne(e.target.value)}
                className="border-[#DFE3E8]"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="reu-ordre">Ordre du jour</Label>
              <Textarea
                id="reu-ordre"
                rows={3}
                value={ordreDuJour}
                onChange={(e) => setOrdreDuJour(e.target.value)}
                className="border-[#DFE3E8]"
              />
            </div>

            <div className="space-y-1.5">
              <Label>Participants</Label>
              <div className="max-h-36 space-y-1 overflow-y-auto rounded-lg border border-[#DFE3E8] p-2">
                {agents.map((agent) => {
                  const sel = participantsIds.includes(agent.id);
                  return (
                    <button
                      key={agent.id}
                      type="button"
                      onClick={() => toggleParticipant(agent.id)}
                      className={`flex w-full items-center justify-between rounded px-2.5 py-1.5 text-left text-xs ${
                        sel
                          ? "bg-[#F0FDFA] text-[#0F766E] font-medium"
                          : "hover:bg-[#F5F6F8] text-[#475569]"
                      }`}
                    >
                      <span>{agent.nomComplet}</span>
                      <span>{sel ? "Sélectionné" : ""}</span>
                    </button>
                  );
                })}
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
                {reunionEdition ? "Enregistrer" : "Créer la réunion"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
