"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  Archive,
  ArchiveRestore,
  ArrowLeft,
  CheckCircle2,
  Eye,
  MessageSquare,
  Pencil,
  Pin,
  Send,
  Star,
  ThumbsUp,
} from "lucide-react";
import type { ReactionType, UtilisateurCourant } from "@/types/portal";
import { ArticleContent } from "@/components/actualites/article-content";
import {
  NewsCategoryBadge,
  NewsStatusBadge,
} from "@/components/actualites/news-status-badge";
import { useNewsStore } from "@/components/actualites/news-store-provider";
import { AccessBadge } from "@/components/dashboard/status-badges";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { commentaireSchema } from "@/lib/validations/actualites";

const CONFIG_REACTIONS: {
  type: ReactionType;
  label: string;
  icone: typeof ThumbsUp;
}[] = [
  { type: "utile", label: "Utile", icone: ThumbsUp },
  { type: "important", label: "Important", icone: Star },
  { type: "lu", label: "Lu et noté", icone: Eye },
];

export function NewsDetailView({
  slug,
  utilisateur,
}: {
  slug: string;
  utilisateur: UtilisateurCourant;
}) {
  const {
    actualites,
    peutGererEdition,
    changerStatut,
    basculerReaction,
    ajouterCommentaire,
  } = useNewsStore();

  const [commentaireTexte, setCommentaireTexte] = useState("");
  const [erreurCommentaire, setErreurCommentaire] = useState<string | null>(
    null
  );

  const actu = actualites.find((item) => item.slug === slug);

  if (!actu) {
    return (
      <Card className="rounded-xl border-[#DFE3E8] bg-white shadow-xs">
        <CardContent className="flex flex-col items-center justify-center px-6 py-14 text-center">
          <h1 className="text-lg font-semibold text-[#0F172A]">
            Actualité introuvable
          </h1>
          <p className="mt-1 text-sm text-[#475569]">
            Cette publication a peut-être été supprimée ou son lien est
            invalide.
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

  const similaires = actualites
    .filter((item) => item.id !== actu.id && item.statut === "Publié")
    .map((item) => {
      const tagsCommuns = item.tags.filter((t) => actu.tags.includes(t)).length;
      const memeCat = item.categorie === actu.categorie ? 2 : 0;
      return { item, score: memeCat + tagsCommuns };
    })
    .filter((e) => e.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map((e) => e.item);

  function handleAjoutCommentaire(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const parsed = commentaireSchema.safeParse({ contenu: commentaireTexte });
    if (!parsed.success) {
      setErreurCommentaire(
        parsed.error.issues[0]?.message ?? "Commentaire invalide."
      );
      return;
    }
    if (!actu) return;

    ajouterCommentaire(actu.id, parsed.data.contenu, utilisateur);
    setCommentaireTexte("");
    setErreurCommentaire(null);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/actualites"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#475569] transition-colors hover:text-[#0F172A]"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          <span>Retour aux actualités</span>
        </Link>

        {peutGererEdition && (
          <div className="flex flex-wrap items-center gap-2">
            <Link
              href={`/actualites/${actu.slug}/edition`}
              className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-[#DFE3E8] bg-white px-3 text-xs font-medium text-[#0F172A] hover:bg-[#F5F6F8]"
            >
              <Pencil className="size-3.5" aria-hidden="true" />
              <span>Modifier</span>
            </Link>

            {actu.statut === "Brouillon" && (
              <Button
                type="button"
                size="sm"
                onClick={() => changerStatut(actu.id, "Publié")}
                className="h-8 gap-1.5 rounded-lg bg-[#0F766E] px-3 text-xs text-white hover:bg-[#0D655E]"
              >
                <CheckCircle2 className="size-3.5" aria-hidden="true" />
                <span>Publier</span>
              </Button>
            )}

            {actu.statut !== "Archivé" ? (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => changerStatut(actu.id, "Archivé")}
                className="h-8 gap-1.5 border-[#DFE3E8] text-xs text-[#475569]"
              >
                <Archive className="size-3.5" aria-hidden="true" />
                <span>Archiver</span>
              </Button>
            ) : (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => changerStatut(actu.id, "Publié")}
                className="h-8 gap-1.5 border-[#DFE3E8] text-xs text-[#0F766E]"
              >
                <ArchiveRestore className="size-3.5" aria-hidden="true" />
                <span>Restaurer</span>
              </Button>
            )}
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        <div className="min-w-0 space-y-6 xl:col-span-8">
          <article className="overflow-hidden rounded-xl border border-[#DFE3E8] bg-white shadow-xs">
            <div className="aspect-video w-full overflow-hidden border-b border-[#DFE3E8] bg-[#F5F6F8]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={actu.imageCouverture}
                alt={actu.titre}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="space-y-5 p-5 sm:p-7">
              <div className="flex flex-wrap items-center gap-2">
                <NewsCategoryBadge categorie={actu.categorie} />
                <NewsStatusBadge statut={actu.statut} />
                <AccessBadge acces={actu.acces} />
                {actu.epinglee && (
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-[#0F766E]">
                    <Pin className="size-3.5" aria-hidden="true" />
                    Épinglée
                  </span>
                )}
              </div>

              <div className="space-y-2">
                <h1 className="break-words text-xl font-semibold leading-tight tracking-tight text-[#0F172A] sm:text-2xl">
                  {actu.titre}
                </h1>
                <p className="break-words text-sm leading-relaxed text-[#475569]">
                  {actu.resume}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-y border-[#DFE3E8] py-3 text-xs text-[#475569]">
                <span>
                  Publié par{" "}
                  <strong className="font-medium text-[#0F172A]">
                    {actu.auteur}
                  </strong>
                  {actu.serviceCible ? ` · ${actu.serviceCible}` : ""}
                </span>
                <time className="text-[#8492A6]">{actu.datePublication}</time>
              </div>

              <ArticleContent contenu={actu.contenu} />

              {actu.tags.length > 0 && (
                <div className="flex flex-wrap items-center gap-1.5 pt-2">
                  {actu.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-[#DFE3E8] bg-[#F5F6F8] px-2 py-0.5 text-[11px] text-[#475569]"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              )}

              {/* Réactions */}
              <div className="flex flex-wrap items-center gap-2 border-t border-[#DFE3E8] pt-4">
                <span className="mr-1 text-xs font-medium text-[#475569]">
                  Réactions :
                </span>
                {CONFIG_REACTIONS.map((reaction) => {
                  const Icone = reaction.icone;
                  return (
                    <Button
                      key={reaction.type}
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => basculerReaction(actu.id, reaction.type)}
                      className="h-8 gap-1.5 rounded-full border-[#DFE3E8] bg-white px-3 text-xs text-[#0F172A] hover:border-[#0F766E] hover:bg-[#F0FDFA] hover:text-[#0F766E]"
                    >
                      <Icone className="size-3.5" aria-hidden="true" />
                      <span>{reaction.label}</span>
                      <span className="rounded-full bg-[#F5F6F8] px-1.5 py-0.5 text-[11px] font-semibold text-[#0F766E]">
                        {actu.reactions[reaction.type]}
                      </span>
                    </Button>
                  );
                })}
              </div>
            </div>
          </article>

          {/* Fil de commentaires */}
          <Card className="rounded-xl border-[#DFE3E8] bg-white shadow-xs">
            <CardHeader className="flex flex-row items-center justify-between border-b border-[#DFE3E8] px-5 py-4">
              <div className="flex items-center gap-2">
                <MessageSquare
                  className="size-4 text-[#0F766E]"
                  aria-hidden="true"
                />
                <CardTitle className="text-base font-semibold text-[#0F172A]">
                  Commentaires ({actu.commentaires.length})
                </CardTitle>
              </div>
            </CardHeader>

            <CardContent className="space-y-5 p-5">
              {actu.commentaires.length === 0 ? (
                <p className="text-sm text-[#8492A6]">
                  Aucun commentaire pour le moment. Soyez le premier à réagir.
                </p>
              ) : (
                <div className="space-y-4">
                  {actu.commentaires.map((com) => (
                    <div
                      key={com.id}
                      className="flex items-start gap-3 rounded-lg border border-[#DFE3E8] bg-[#F5F6F8]/60 p-3.5"
                    >
                      <Avatar className="size-8 shrink-0 border border-[#DFE3E8]">
                        <AvatarFallback className="bg-[#F0FDFA] text-[11px] font-semibold text-[#0F766E]">
                          {com.auteur
                            .split(" ")
                            .map((n) => n[0])
                            .join("")
                            .slice(0, 2)
                            .toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <div className="min-w-0 flex-1 space-y-1">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-semibold text-[#0F172A]">
                              {com.auteur}
                            </span>
                            <span className="rounded-full border border-[#DFE3E8] bg-white px-2 py-0.5 text-[10px] font-medium text-[#475569]">
                              {com.role}
                            </span>
                          </div>
                          <time className="text-[11px] text-[#8492A6]">
                            {com.date}
                          </time>
                        </div>
                        <p className="text-xs leading-relaxed text-[#475569]">
                          {com.contenu}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <form
                onSubmit={handleAjoutCommentaire}
                noValidate
                className="space-y-3 border-t border-[#DFE3E8] pt-4"
              >
                <label
                  htmlFor="nouveau-commentaire"
                  className="block text-xs font-medium text-[#0F172A]"
                >
                  Ajouter un commentaire
                </label>
                <Textarea
                  id="nouveau-commentaire"
                  rows={3}
                  placeholder="Rédigez une remarque ou une question à l'attention du service..."
                  value={commentaireTexte}
                  onChange={(e) => setCommentaireTexte(e.target.value)}
                  className="border-[#DFE3E8] bg-white text-sm text-[#0F172A] placeholder:text-[#8492A6] focus-visible:border-[#0F766E]"
                />
                {erreurCommentaire && (
                  <p role="alert" className="text-xs text-red-600">
                    {erreurCommentaire}
                  </p>
                )}
                <div className="flex justify-end">
                  <Button
                    type="submit"
                    className="h-9 gap-2 rounded-lg bg-[#0F766E] px-4 text-xs font-medium text-white hover:bg-[#0D655E]"
                  >
                    <Send className="size-3.5" aria-hidden="true" />
                    <span>Publier le commentaire</span>
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Colonne latérale : Actualités similaires */}
        <aside className="min-w-0 space-y-4 xl:col-span-4">
          <Card className="rounded-xl border-[#DFE3E8] bg-white shadow-xs">
            <CardHeader className="border-b border-[#DFE3E8] px-5 py-4">
              <CardTitle className="text-base font-semibold text-[#0F172A]">
                Actualités similaires
              </CardTitle>
            </CardHeader>
            <CardContent className="divide-y divide-[#DFE3E8] p-0">
              {similaires.length === 0 ? (
                <p className="px-5 py-4 text-xs text-[#8492A6]">
                  Aucune actualité similaire disponible.
                </p>
              ) : (
                similaires.map((sim) => (
                  <Link
                    key={sim.id}
                    href={`/actualites/${sim.slug}`}
                    className="block space-y-2 px-5 py-4 transition-colors hover:bg-[#F5F6F8]"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <NewsCategoryBadge categorie={sim.categorie} />
                      <time className="text-[11px] text-[#8492A6]">
                        {sim.datePublication}
                      </time>
                    </div>
                    <p className="text-sm font-medium leading-snug text-[#0F172A]">
                      {sim.titre}
                    </p>
                    <p className="line-clamp-2 text-xs text-[#475569]">
                      {sim.resume}
                    </p>
                  </Link>
                ))
              )}
            </CardContent>
          </Card>
        </aside>
      </div>
    </div>
  );
}
