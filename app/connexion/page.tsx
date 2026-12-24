import type { Metadata } from "next";
import Image from "next/image";
import { Building2, FileText, Headset, Newspaper, Users } from "lucide-react";
import { LoginForm } from "@/components/auth/login-form";
import { LoginSplash } from "@/components/auth/login-splash";

export const metadata: Metadata = {
  title: "Connexion",
  description:
    "Accès sécurisé au portail web collaboratif interne de la Direction Générale du Commerce (Gabon).",
};

const POINTS_CLES = [
  {
    icone: FileText,
    titre: "Documents centralisés",
    description: "Circulaires, notes et dossiers classés par niveau d'accès.",
  },
  {
    icone: Newspaper,
    titre: "Actualités & notes de service",
    description: "Diffusion officielle des communications internes par service.",
  },
  {
    icone: Headset,
    titre: "Suivi des demandes SI",
    description: "Tickets numérotés et traçabilité complète jusqu'à résolution.",
  },
  {
    icone: Users,
    titre: "Annuaire des agents",
    description: "Coordonnées professionnelles et rattachement par direction.",
  },
];

export default function ConnexionPage() {
  return (
    <LoginSplash>
      <div className="flex min-h-screen flex-col justify-between bg-[#F5F6F8] px-3 py-5 sm:px-6 sm:py-8 lg:px-8">
      <main className="mx-auto flex w-full max-w-5xl flex-1 items-center py-2 sm:py-4">
        <div className="grid w-full grid-cols-1 overflow-hidden rounded-xl border border-[#DFE3E8] bg-white shadow-xs lg:grid-cols-12">
          {/* Colonne formulaire : prioritaire sur mobile/tablette, à droite sur desktop */}
          <section
            aria-labelledby="titre-connexion"
            className="order-1 flex min-w-0 flex-col justify-center p-4 sm:p-8 lg:order-2 lg:col-span-6 lg:p-10"
          >
            <div className="mb-6 flex items-center gap-3 lg:hidden">
              <div className="shrink-0 overflow-hidden rounded-full border border-[#DFE3E8] bg-white p-1">
                <Image
                  src="/images/logo-dgc.jpg"
                  alt="Logo officiel de la Direction Générale du Commerce"
                  width={48}
                  height={48}
                  className="size-12 object-contain"
                  priority
                />
              </div>
              <div>
                <p className="text-xs font-semibold tracking-wide text-[#0F766E] uppercase">
                  Direction Générale du Commerce
                </p>
                <p className="text-xs text-[#475569]">
                  Ministère du Commerce, des PME-PMI et de l&apos;Entrepreneuriat
                  des Jeunes
                </p>
              </div>
            </div>

            <div className="mb-7 space-y-2">
              <span className="inline-flex items-center rounded-md border border-[#DFE3E8] bg-[#F5F6F8] px-2.5 py-1 text-xs font-medium text-[#475569]">
                Portail collaboratif interne
              </span>
              <h1
                id="titre-connexion"
                className="text-2xl font-semibold tracking-tight text-[#0F172A] sm:text-[26px]"
              >
                Bienvenue sur votre espace collaboratif
              </h1>
              <p className="text-sm leading-relaxed text-[#475569]">
                Connectez-vous avec vos identifiants professionnels pour accéder
                aux documents, actualités et services internes de la DGC.
              </p>
            </div>

            <LoginForm />
          </section>

          {/* Colonne présentation institutionnelle : à gauche sur desktop, secondaire sur mobile */}
          <aside className="order-2 flex min-w-0 flex-col justify-between border-t border-[#DFE3E8] bg-[#F5F6F8]/70 p-4 sm:p-8 lg:order-1 lg:col-span-6 lg:border-t-0 lg:border-r lg:p-10">
            <div className="space-y-8">
              <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
                <div className="shrink-0 overflow-hidden rounded-full border border-[#DFE3E8] bg-white p-1.5 shadow-xs">
                  <Image
                    src="/images/logo-dgc.jpg"
                    alt="Logo officiel de la Direction Générale du Commerce"
                    width={84}
                    height={84}
                    className="size-[84px] object-contain"
                    priority
                  />
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-semibold tracking-wider text-[#0F766E] uppercase">
                    République Gabonaise
                  </p>
                  <h2 className="text-lg font-semibold leading-snug text-[#0F172A]">
                    Direction Générale du Commerce
                  </h2>
                  <p className="flex items-start gap-1.5 text-xs leading-relaxed text-[#475569]">
                    <Building2
                      className="mt-0.5 size-3.5 shrink-0 text-[#8492A6]"
                      aria-hidden="true"
                    />
                    <span>
                      Ministère du Commerce, des PME-PMI et de
                      l&apos;Entrepreneuriat des Jeunes
                    </span>
                  </p>
                </div>
              </div>

              <div className="space-y-3 border-t border-[#DFE3E8] pt-6">
                <p className="text-xs font-semibold tracking-wide text-[#475569] uppercase">
                  Un espace unique pour vos échanges internes
                </p>
                <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-1">
                  {POINTS_CLES.map((item) => {
                    const Icone = item.icone;
                    return (
                      <div
                        key={item.titre}
                        className="flex items-start gap-3 rounded-lg border border-[#DFE3E8] bg-white p-3.5"
                      >
                        <div className="flex size-8 shrink-0 items-center justify-center rounded-md bg-[#F0FDFA] text-[#0F766E]">
                          <Icone className="size-4" aria-hidden="true" />
                        </div>
                        <div className="space-y-0.5">
                          <p className="text-sm font-medium text-[#0F172A]">
                            {item.titre}
                          </p>
                          <p className="text-xs leading-relaxed text-[#475569]">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="mt-8 border-t border-[#DFE3E8] pt-4 text-xs text-[#8492A6]">
              Besoin d&apos;assistance ou de création de compte ? Contactez le
              service Système d&apos;Information, Études et Statistique.
            </div>
          </aside>
        </div>
      </main>

      <footer className="mx-auto mt-6 w-full max-w-5xl text-center text-xs text-[#8492A6]">
        Direction Générale du Commerce — Libreville, Gabon · Portail web
        collaboratif interne
      </footer>
      </div>
    </LoginSplash>
  );
}
