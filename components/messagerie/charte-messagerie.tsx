"use client";

import { ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export function CharteMessagerie({
  open,
  onAccepter,
}: {
  open: boolean;
  onAccepter: () => void;
}) {
  return (
    <Dialog open={open} onOpenChange={() => undefined}>
      <DialogContent
        showCloseButton={false}
        className="border-[#DFE3E8] bg-white sm:max-w-lg"
      >
        <DialogHeader>
          <div className="mb-2 flex size-10 items-center justify-center rounded-full bg-[#EEF0FF] text-[#3341C2]">
            <ShieldCheck className="size-5" aria-hidden="true" />
          </div>
          <DialogTitle className="text-[#0F172A]">
            Charte d&apos;utilisation de la messagerie
          </DialogTitle>
          <DialogDescription className="text-[#475569]">
            Règles d&apos;usage professionnel et de confidentialité du Portail
            DGC.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-3 text-xs leading-relaxed text-[#475569]">
          <p>
            <strong className="text-[#0F172A]">Usage professionnel :</strong>{" "}
            cette messagerie est réservée aux échanges entre les comptes actifs
            de la Direction Générale du Commerce.
          </p>
          <p>
            <strong className="text-[#0F172A]">
              Éléments enregistrés &amp; conservation :
            </strong>{" "}
            seuls les événements techniques (message envoyé, groupe créé, accès
            exceptionnel) figurent dans le journal. Les messages sont conservés{" "}
            <strong>12 mois</strong>.
          </p>
          <div className="rounded-lg border border-[#C7CCF6] bg-[#EEF0FF] p-3 text-[#0F172A]">
            Vos messages sont privés. Ils ne peuvent être consultés qu&apos;en
            cas de litige grave, avec l&apos;accord écrit de la Direction, pour
            une durée limitée, et chaque consultation est enregistrée et vous
            est signalée.
          </div>
        </div>

        <DialogFooter>
          <Button
            type="button"
            onClick={onAccepter}
            className="w-full bg-[#3341C2] text-white hover:bg-[#2935A1] sm:w-auto"
          >
            J&apos;ai compris
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
