"use client";

import { CheckCircle2, Eye, XCircle } from "lucide-react";
import type {
  DossierAcces,
  RoleUtilisateur,
  StatutDossierAcces,
} from "@/types/portal";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const STYLE_STATUT: Record<StatutDossierAcces, string> = {
  "En attente": "border-amber-200 bg-amber-50 text-amber-800",
  Approuvé: "border-[#99F6E4] bg-[#F0FDFA] text-[#0F766E]",
  Refusé: "border-red-200 bg-red-50 text-red-700",
  Expiré: "border-slate-200 bg-slate-100 text-[#475569]",
};

export function TableauAcces({
  dossiers,
  roleSimule,
  nomUtilisateur,
  onApprouver,
  onRefuser,
  onOuvrirLectureSeule,
}: {
  dossiers: DossierAcces[];
  roleSimule: RoleUtilisateur;
  nomUtilisateur: string;
  onApprouver: (id: string) => void;
  onRefuser: (id: string) => void;
  onOuvrirLectureSeule: (dossier: DossierAcces) => void;
}) {
  const estDirection = roleSimule === "Direction";
  const estAdmin = roleSimule === "Administrateur SI";

  return (
    <div className="overflow-x-auto rounded-xl border border-[#DFE3E8] bg-white shadow-xs">
      <Table>
        <TableHeader>
          <TableRow className="border-[#DFE3E8] bg-[#F5F6F8]/70">
            <TableHead className="text-xs font-semibold text-[#0F172A]">
              Numéro
            </TableHead>
            <TableHead className="text-xs font-semibold text-[#0F172A]">
              Conversation visée
            </TableHead>
            <TableHead className="text-xs font-semibold text-[#0F172A]">
              Motif &amp; Réf. écrite
            </TableHead>
            <TableHead className="text-xs font-semibold text-[#0F172A]">
              Demandeur / Validateur
            </TableHead>
            <TableHead className="text-xs font-semibold text-[#0F172A]">
              Statut
            </TableHead>
            <TableHead className="text-xs font-semibold text-[#0F172A]">
              Expiration
            </TableHead>
            <TableHead className="text-right text-xs font-semibold text-[#0F172A]">
              Actions
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {dossiers.map((dossier) => {
            const estDemandeur = dossier.demandeur === nomUtilisateur;
            return (
              <TableRow key={dossier.id} className="border-[#DFE3E8]">
                <TableCell className="font-mono text-xs font-semibold text-[#3341C2]">
                  {dossier.numero}
                </TableCell>
                <TableCell className="text-xs font-medium text-[#0F172A]">
                  {dossier.conversationNom}
                </TableCell>
                <TableCell className="space-y-0.5 text-xs">
                  <p className="font-medium text-[#0F172A]">{dossier.motif}</p>
                  <p className="text-[#8492A6]">
                    Réf : {dossier.referenceAutorisation}
                  </p>
                </TableCell>
                <TableCell className="space-y-0.5 text-xs text-[#475569]">
                  <p>Demandeur : {dossier.demandeur}</p>
                  <p>Validateur : {dossier.validateur ?? "—"}</p>
                </TableCell>
                <TableCell>
                  <span
                    className={`inline-flex rounded-full border px-2 py-0.5 text-[11px] font-medium whitespace-nowrap ${STYLE_STATUT[dossier.statut]}`}
                  >
                    {dossier.statut}
                  </span>
                </TableCell>
                <TableCell className="text-xs text-[#475569]">
                  {dossier.dateExpiration ?? "—"}
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex flex-wrap items-center justify-end gap-1.5">
                    {dossier.statut === "En attente" && estDirection && (
                      <>
                        {estDemandeur ? (
                          <Button
                            type="button"
                            size="xs"
                            variant="outline"
                            disabled
                            title="Validation par une autre personne requise"
                            className="h-7 text-[11px]"
                          >
                            Validation par une autre personne requise
                          </Button>
                        ) : (
                          <>
                            <Button
                              type="button"
                              size="xs"
                              onClick={() => onApprouver(dossier.id)}
                              className="h-7 gap-1 bg-[#3341C2] text-white hover:bg-[#2935A1]"
                            >
                              <CheckCircle2 className="size-3" />
                              <span>Approuver</span>
                            </Button>
                            <Button
                              type="button"
                              size="xs"
                              variant="destructive"
                              onClick={() => onRefuser(dossier.id)}
                              className="h-7 gap-1"
                            >
                              <XCircle className="size-3" />
                              <span>Refuser</span>
                            </Button>
                          </>
                        )}
                      </>
                    )}

                    {dossier.statut === "Approuvé" && estAdmin && (
                      <Button
                        type="button"
                        size="xs"
                        variant="outline"
                        onClick={() => onOuvrirLectureSeule(dossier)}
                        className="h-7 gap-1 border-[#3341C2] text-[#3341C2] hover:bg-[#EEF0FF]"
                      >
                        <Eye className="size-3" />
                        <span>Consulter (lecture seule)</span>
                      </Button>
                    )}
                  </div>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}
