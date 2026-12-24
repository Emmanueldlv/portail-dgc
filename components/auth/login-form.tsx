"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, Eye, EyeOff, Loader2, Lock, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function LoginForm() {
  const router = useRouter();
  const [identifiant, setIdentifiant] = useState("");
  const [motDePasse, setMotDePasse] = useState("");
  const [afficherMotDePasse, setAfficherMotDePasse] = useState(false);
  const [memoriserSession, setMemoriserSession] = useState(false);
  const [erreur, setErreur] = useState<string | null>(null);
  const [enConnexion, setEnConnexion] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    setEnConnexion(false);
    setIdentifiant("");
    setMotDePasse("");
    setAfficherMotDePasse(false);

    function handlePageShow() {
      setEnConnexion(false);
      setIdentifiant("");
      setMotDePasse("");
      setAfficherMotDePasse(false);
    }

    window.addEventListener("pageshow", handlePageShow);
    return () => {
      window.removeEventListener("pageshow", handlePageShow);
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!identifiant.trim() || !motDePasse.trim()) {
      setErreur(
        "Veuillez renseigner votre identifiant professionnel et votre mot de passe."
      );
      return;
    }

    setErreur(null);
    setEnConnexion(true);

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }

    timerRef.current = window.setTimeout(() => {
      setIdentifiant("");
      setMotDePasse("");
      setAfficherMotDePasse(false);
      setEnConnexion(false);
      router.push("/");
    }, prefersReduced ? 0 : 420);
  }

  return (
    <form onSubmit={handleSubmit} noValidate autoComplete="off" className="space-y-5">
      {erreur && (
        <div
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700"
        >
          {erreur}
        </div>
      )}

      <div className="space-y-2">
        <Label htmlFor="identifiant" className="text-sm font-medium text-[#0F172A]">
          Identifiant ou adresse e-mail professionnelle
        </Label>
        <Input
          id="identifiant"
          name="identifiant"
          type="email"
          autoComplete="username"
          placeholder="prenom.nom@commerce.gouv.ga"
          value={identifiant}
          onChange={(e) => setIdentifiant(e.target.value)}
          className="h-11 border-[#DFE3E8] bg-white text-[#0F172A] placeholder:text-[#8492A6] focus-visible:border-[#0F766E] focus-visible:ring-[#0F766E]/20"
        />
      </div>

      <div className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
          <Label htmlFor="mot-de-passe" className="text-sm font-medium text-[#0F172A]">
            Mot de passe
          </Label>
          <span className="text-xs text-[#8492A6]">
            Premier accès : changement requis
          </span>
        </div>
        <div className="relative">
          <Input
            id="mot-de-passe"
            name="motDePasse"
            type={afficherMotDePasse ? "text" : "password"}
            autoComplete="current-password"
            placeholder="Saisissez votre mot de passe"
            value={motDePasse}
            onChange={(e) => setMotDePasse(e.target.value)}
            className="h-11 border-[#DFE3E8] bg-white pr-11 text-[#0F172A] placeholder:text-[#8492A6] focus-visible:border-[#0F766E] focus-visible:ring-[#0F766E]/20"
          />
          <button
            type="button"
            onClick={() => setAfficherMotDePasse((prev) => !prev)}
            aria-label={
              afficherMotDePasse
                ? "Masquer le mot de passe"
                : "Afficher le mot de passe"
            }
            className="absolute inset-y-0 right-0 flex w-10 items-center justify-center text-[#475569] transition-colors hover:text-[#0F172A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E]"
          >
            {afficherMotDePasse ? (
              <EyeOff className="size-4" aria-hidden="true" />
            ) : (
              <Eye className="size-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <div className="flex items-center justify-between gap-3">
        <label
          htmlFor="memoriser-session"
          className="flex cursor-pointer items-center gap-2.5 text-sm text-[#475569] select-none"
        >
          <input
            id="memoriser-session"
            type="checkbox"
            checked={memoriserSession}
            onChange={(e) => setMemoriserSession(e.target.checked)}
            className="size-4 rounded border-[#DFE3E8] accent-[#0F766E] focus-visible:ring-2 focus-visible:ring-[#0F766E]"
          />
          <span>Maintenir ma session sur ce poste</span>
        </label>
      </div>

      <Button
        type="submit"
        disabled={enConnexion}
        className="h-11 w-full gap-2 rounded-lg bg-[#0F766E] text-sm font-medium text-white transition-colors hover:bg-[#0D655E] disabled:opacity-90"
      >
        {enConnexion ? (
          <>
            <Loader2 className="size-4 animate-spin" aria-hidden="true" />
            <span>Ouverture de l&apos;espace...</span>
          </>
        ) : (
          <>
            <CheckCircle2 className="size-4 opacity-90" aria-hidden="true" />
            <span>Se connecter</span>
          </>
        )}
      </Button>

      <div className="rounded-lg border border-[#DFE3E8] bg-[#F5F6F8] p-3.5 text-xs leading-relaxed text-[#475569]">
        <div className="flex items-start gap-2.5">
          <ShieldCheck
            className="mt-0.5 size-4 shrink-0 text-[#0F766E]"
            aria-hidden="true"
          />
          <div className="space-y-1">
            <p className="font-medium text-[#0F172A]">
              Accès strictement réservé aux agents de la DGC
            </p>
            <p>
              Aucune inscription libre n&apos;est possible. Les comptes sont
              créés et gérés par l&apos;Administrateur SI. Par mesure de
              sécurité, l&apos;accès est bloqué après 5 tentatives infructueuses.
            </p>
          </div>
        </div>
      </div>

      <p className="flex items-center justify-center gap-1.5 text-center text-xs text-[#8492A6]">
        <Lock className="size-3.5" aria-hidden="true" />
        <span>Environnement interne — Service SI, Études et Statistique</span>
      </p>
    </form>
  );
}
