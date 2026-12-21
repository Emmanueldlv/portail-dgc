import { FileSpreadsheet, FileText } from "lucide-react";
import type { DocumentApercu, FormatDocument } from "@/types/portal";
import { AccessBadge } from "@/components/dashboard/status-badges";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const STYLE_FORMAT: Record<FormatDocument, string> = {
  PDF: "bg-red-50 text-red-700 border-red-200",
  Word: "bg-sky-50 text-sky-700 border-sky-200",
  Excel: "bg-emerald-50 text-emerald-700 border-emerald-200",
};

export function RecentDocuments({
  documents,
}: {
  documents: DocumentApercu[];
}) {
  return (
    <Card className="rounded-xl border-[#DFE3E8] bg-white shadow-xs">
      <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-2 border-b border-[#DFE3E8] px-4 py-4 sm:px-5">
        <div className="space-y-0.5">
          <CardTitle className="text-base font-semibold text-[#0F172A]">
            Documents récemment ajoutés
          </CardTitle>
          <p className="text-xs text-[#8492A6]">
            Formats autorisés : PDF, Word, Excel (10 Mo max)
          </p>
        </div>
        <span className="rounded-full bg-[#F5F6F8] px-2.5 py-1 text-xs font-medium text-[#475569]">
          {documents.length} récents
        </span>
      </CardHeader>

      <CardContent className="divide-y divide-[#DFE3E8] p-0">
        {documents.map((doc) => {
          const Icone =
            doc.format === "Excel" ? FileSpreadsheet : FileText;
          return (
            <div
              key={doc.id}
              className="flex flex-col justify-between gap-3 px-5 py-3.5 sm:flex-row sm:items-center"
            >
              <div className="flex min-w-0 items-start gap-3">
                <div className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-lg border border-[#DFE3E8] bg-[#F5F6F8] text-[#475569]">
                  <Icone className="size-4" aria-hidden="true" />
                </div>
                <div className="min-w-0 space-y-1">
                  <p className="break-words text-sm font-medium text-[#0F172A]">
                    {doc.nom}
                  </p>
                  <p className="break-words text-xs text-[#475569]">
                    {doc.dossier} · {doc.taille}
                  </p>
                  <p className="text-[11px] text-[#8492A6]">
                    Ajouté par {doc.ajoutePar} · {doc.dateAjout}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap shrink-0 items-center gap-2 pl-12 sm:pl-0">
                <span
                  className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-medium ${STYLE_FORMAT[doc.format]}`}
                >
                  {doc.format}
                </span>
                <AccessBadge acces={doc.acces} />
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
