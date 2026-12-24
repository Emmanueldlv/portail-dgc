"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  CalendarDays,
  ClipboardList,
  FileCheck2,
  FolderOpen,
  Home,
  LogOut,
  MessageSquare,
  Newspaper,
  ScrollText,
  Settings,
  ShieldAlert,
  Users,
} from "lucide-react";
import { getNonLusTotal } from "@/lib/data/messagerie";
import { cn } from "@/lib/utils";

interface NavItem {
  label: string;
  href: string | null;
  icon: typeof Home;
  section: "principal" | "administration";
}

const ELEMENTS_NAVIGATION: NavItem[] = [
  { label: "Accueil", href: "/", icon: Home, section: "principal" },
  { label: "Actualités", href: "/actualites", icon: Newspaper, section: "principal" },
  { label: "Documents", href: "/documents", icon: FolderOpen, section: "principal" },
  { label: "Annuaire", href: "/annuaire", icon: Users, section: "principal" },
  {
    label: "Veille technologique",
    href: "/veille",
    icon: BookOpen,
    section: "principal",
  },
  {
    label: "Demandes internes",
    href: "/demandes",
    icon: ClipboardList,
    section: "principal",
  },
  {
    label: "Messagerie",
    href: "/messagerie",
    icon: MessageSquare,
    section: "principal",
  },
  {
    label: "Agenda & réunions",
    href: "/agenda",
    icon: CalendarDays,
    section: "principal",
  },
  {
    label: "Validation documents",
    href: "/validation",
    icon: FileCheck2,
    section: "principal",
  },
  {
    label: "Administration",
    href: "/admin",
    icon: Settings,
    section: "administration",
  },
  {
    label: "Accès exceptionnels",
    href: "/admin/acces-exceptionnels",
    icon: ShieldAlert,
    section: "administration",
  },
  {
    label: "Journal des actions",
    href: "/journal",
    icon: ScrollText,
    section: "administration",
  },
];

export function PortalSidebar({
  onNavigate,
}: {
  onNavigate?: () => void;
}) {
  const pathname = usePathname();
  const principaux = ELEMENTS_NAVIGATION.filter(
    (item) => item.section === "principal"
  );
  const administration = ELEMENTS_NAVIGATION.filter(
    (item) => item.section === "administration"
  );

  function renderItem(item: NavItem) {
    const Icone = item.icon;

    if (item.href) {
      const estActif =
        item.href === "/"
          ? pathname === "/"
          : pathname.startsWith(item.href);

      return (
        <Link
          key={item.label}
          href={item.href}
          onClick={onNavigate}
          aria-current={estActif ? "page" : undefined}
          className={cn(
            "flex items-center justify-between gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
            estActif
              ? "bg-[#F0FDFA] text-[#0F766E]"
              : "text-[#475569] hover:bg-[#F5F6F8] hover:text-[#0F172A]"
          )}
        >
          <span className="flex min-w-0 items-center gap-3">
            <Icone className="size-4 shrink-0" aria-hidden="true" />
            <span className="truncate">{item.label}</span>
          </span>
          {item.href === "/messagerie" && getNonLusTotal() > 0 && (
            <span className="inline-flex min-w-5 shrink-0 items-center justify-center rounded-full bg-[#3341C2] px-1.5 py-0.5 text-[10px] font-semibold text-white">
              {getNonLusTotal()}
            </span>
          )}
        </Link>
      );
    }

    return (
      <span
        key={item.label}
        aria-disabled="true"
        title="Module prévu dans la phase suivante"
        className="flex cursor-not-allowed items-center justify-between gap-2 rounded-lg px-3 py-2 text-sm font-medium text-[#475569]/75"
      >
        <span className="flex min-w-0 items-center gap-3">
          <Icone className="size-4 shrink-0 text-[#8492A6]" aria-hidden="true" />
          <span className="truncate">{item.label}</span>
        </span>
        <span className="shrink-0 rounded bg-[#F5F6F8] px-1.5 py-0.5 text-[10px] font-medium text-[#8492A6]">
          À venir
        </span>
      </span>
    );
  }

  return (
    <div className="flex h-full flex-col bg-white">
      <div className="flex h-16 items-center gap-3 border-b border-[#DFE3E8] px-4">
        <div className="shrink-0 overflow-hidden rounded-full border border-[#DFE3E8] bg-white p-0.5">
          <Image
            src="/images/logo-dgc.jpg"
            alt="Logo officiel DGC"
            width={36}
            height={36}
            className="size-9 object-contain"
            priority
          />
        </div>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-[#0F172A]">
            Portail DGC
          </p>
          <p className="truncate text-[11px] text-[#8492A6]">
            Direction Générale du Commerce
          </p>
        </div>
      </div>

      <nav
        aria-label="Navigation principale"
        className="flex-1 space-y-6 overflow-y-auto px-3 py-4"
      >
        <div className="space-y-1">
          <p className="px-3 pb-1 text-[11px] font-semibold tracking-wider text-[#8492A6] uppercase">
            Espace collaboratif
          </p>
          {principaux.map(renderItem)}
        </div>

        <div className="space-y-1 border-t border-[#DFE3E8] pt-4">
          <p className="px-3 pb-1 text-[11px] font-semibold tracking-wider text-[#8492A6] uppercase">
            Gestion SI
          </p>
          {administration.map(renderItem)}
        </div>
      </nav>

      <div className="border-t border-[#DFE3E8] p-3">
        <Link
          href="/connexion"
          onClick={onNavigate}
          className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-[#475569] transition-colors hover:bg-[#F5F6F8] hover:text-[#0F172A]"
        >
          <LogOut className="size-4 shrink-0 text-[#8492A6]" aria-hidden="true" />
          <span>Page de connexion</span>
        </Link>
      </div>
    </div>
  );
}
