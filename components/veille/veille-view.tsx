"use client";

import { useMemo, useState } from "react";
import { BookOpen, Clock, ExternalLink, RotateCcw, Search, Tag } from "lucide-react";
import type { ArticleVeille } from "@/types/portal";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export function VeilleView({
  articles,
  tags,
}: {
  articles: ArticleVeille[];
  tags: string[];
}) {
  const [recherche, setRecherche] = useState("");
  const [tagActif, setTagActif] = useState<string>("Tous");

  const articlesFiltres = useMemo(() => {
    const q = recherche.trim().toLowerCase();
    return articles.filter((article) => {
      if (tagActif !== "Tous" && !article.tags.includes(tagActif)) {
        return false;
      }
      if (!q) return true;
      return (
        article.titre.toLowerCase().includes(q) ||
        article.resume.toLowerCase().includes(q) ||
        article.source.toLowerCase().includes(q) ||
        article.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [articles, recherche, tagActif]);

  const filtresActifs = recherche.trim() !== "" || tagActif !== "Tous";

  function reinitialiser() {
    setRecherche("");
    setTagActif("Tous");
  }

  return (
    <div className="space-y-6">
      <section className="flex flex-col justify-between gap-4 rounded-xl border border-[#DFE3E8] bg-white p-4 shadow-xs sm:flex-row sm:items-center sm:p-6">
        <div className="min-w-0 space-y-1">
          <p className="text-xs font-semibold tracking-wide text-[#0F766E] uppercase">
            Culture numérique &amp; SI
          </p>
          <h1 className="break-words text-xl font-semibold tracking-tight text-[#0F172A] sm:text-2xl">
            Veille technologique
          </h1>
          <p className="text-sm text-[#475569]">
            Sélection d&apos;articles et de bonnes pratiques filtrables par
            thématiques.
          </p>
        </div>

        <div className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[#DFE3E8] bg-[#F5F6F8] px-3 py-1.5 text-xs font-medium text-[#0F172A]">
          <BookOpen className="size-3.5 text-[#0F766E]" aria-hidden="true" />
          <span>
            {articlesFiltres.length} article
            {articlesFiltres.length > 1 ? "s" : ""}
          </span>
        </div>
      </section>

      <section
        aria-label="Recherche et filtres par tags"
        className="space-y-3 rounded-xl border border-[#DFE3E8] bg-white p-3.5 shadow-xs sm:p-4"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-sm">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-[#8492A6]"
              aria-hidden="true"
            />
            <Input
              type="search"
              aria-label="Rechercher un article de veille"
              placeholder="Rechercher un sujet, une source ou un tag..."
              value={recherche}
              onChange={(e) => setRecherche(e.target.value)}
              className="h-10 border-[#DFE3E8] bg-[#F5F6F8] pl-9 text-sm text-[#0F172A] placeholder:text-[#8492A6] focus-visible:border-[#0F766E] focus-visible:bg-white sm:h-9"
            />
          </div>

          {filtresActifs && (
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={reinitialiser}
              className="h-9 gap-1.5 border-[#DFE3E8] text-[#475569]"
            >
              <RotateCcw className="size-3.5" aria-hidden="true" />
              <span>Réinitialiser</span>
            </Button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <span className="mr-1 inline-flex items-center gap-1 text-xs font-medium text-[#8492A6]">
            <Tag className="size-3.5" aria-hidden="true" />
            Tags :
          </span>
          <button
            type="button"
            onClick={() => setTagActif("Tous")}
            className={`rounded-full border px-2.5 py-1 text-xs font-medium transition-colors ${
              tagActif === "Tous"
                ? "border-[#0F766E] bg-[#0F766E] text-white"
                : "border-[#DFE3E8] bg-white text-[#475569] hover:border-[#0F766E]/50 hover:text-[#0F172A]"
            }`}
          >
            Tous
          </button>
          {tags.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => setTagActif(tag)}
              className={`rounded-full border px-2.5 py-1 text-xs font-medium transition-colors ${
                tagActif === tag
                  ? "border-[#0F766E] bg-[#F0FDFA] text-[#0F766E]"
                  : "border-[#DFE3E8] bg-white text-[#475569] hover:border-[#0F766E]/50 hover:text-[#0F172A]"
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      </section>

      {articlesFiltres.length === 0 ? (
        <Card className="rounded-xl border-[#DFE3E8] bg-white shadow-xs">
          <CardContent className="flex flex-col items-center justify-center px-6 py-12 text-center">
            <BookOpen
              className="mb-3 size-8 text-[#8492A6]"
              aria-hidden="true"
            />
            <p className="text-sm font-semibold text-[#0F172A]">
              Aucun article de veille trouvé
            </p>
            <p className="mt-1 text-xs text-[#475569]">
              Essayez un autre mot-clé ou sélectionnez un autre tag.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {articlesFiltres.map((article) => (
            <Card
              key={article.id}
              className="flex min-w-0 flex-col rounded-xl border-[#DFE3E8] bg-white shadow-xs transition-colors hover:border-[#0F766E]/40"
            >
              <CardContent className="flex flex-1 flex-col justify-between gap-4 p-5">
                <div className="min-w-0 space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#8492A6]">
                    <span className="font-medium text-[#0F766E]">
                      {article.source}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="size-3" aria-hidden="true" />
                      {article.tempsLecture}
                    </span>
                  </div>

                  <h2 className="break-words text-sm font-semibold leading-snug text-[#0F172A]">
                    {article.titre}
                  </h2>

                  <p className="break-words text-xs leading-relaxed text-[#475569]">
                    {article.resume}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {article.tags.map((tag) => (
                      <button
                        key={tag}
                        type="button"
                        onClick={() => setTagActif(tag)}
                        className="rounded-md border border-[#DFE3E8] bg-[#F5F6F8] px-2 py-0.5 text-[11px] font-medium text-[#475569] transition-colors hover:border-[#0F766E] hover:text-[#0F766E]"
                      >
                        #{tag}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#DFE3E8] pt-3 text-[11px] text-[#8492A6]">
                  <span className="break-words">
                    {article.ajoutePar} · {article.datePublication}
                  </span>
                  <a
                    href={article.urlSource}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-[#0F766E] hover:underline"
                  >
                    <span>Consulter</span>
                    <ExternalLink className="size-3" aria-hidden="true" />
                  </a>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
