"use client";

import { Suspense, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  FolderOpen,
  Home,
  Menu,
  MessageSquare,
  Newspaper,
} from "lucide-react";
import type { NotificationApercu, UtilisateurCourant } from "@/types/portal";
import { PortalSidebar } from "@/components/layout/portal-sidebar";
import { PortalTopbar } from "@/components/layout/portal-topbar";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const LIENS_MOBILES = [
  { href: "/", label: "Accueil", icon: Home },
  { href: "/actualites", label: "Actualités", icon: Newspaper },
  { href: "/documents", label: "Documents", icon: FolderOpen },
  { href: "/messagerie", label: "Messages", icon: MessageSquare },
];

interface PortalShellProps {
  utilisateur: UtilisateurCourant;
  notifications: NotificationApercu[];
  children: ReactNode;
}

function MobileBottomNav({ onOpenMore }: { onOpenMore: () => void }) {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Navigation mobile"
      className="safe-pb fixed inset-x-0 bottom-0 z-30 border-t border-[#DFE3E8] bg-white/95 backdrop-blur-sm lg:hidden"
    >
      <div className="grid grid-cols-5">
        {LIENS_MOBILES.map((item) => {
          const Icone = item.icon;
          const actif =
            item.href === "/"
              ? pathname === "/"
              : pathname.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={actif ? "page" : undefined}
              className={cn(
                "flex min-h-[56px] flex-col items-center justify-center gap-1 px-1 text-[10px] font-medium transition-colors",
                actif ? "text-[#0F766E]" : "text-[#475569]"
              )}
            >
              <Icone className="size-4.5" aria-hidden="true" />
              <span className="truncate">{item.label}</span>
            </Link>
          );
        })}

        <button
          type="button"
          onClick={onOpenMore}
          aria-label="Plus de modules"
          className="flex min-h-[56px] flex-col items-center justify-center gap-1 px-1 text-[10px] font-medium text-[#475569]"
        >
          <Menu className="size-4.5" aria-hidden="true" />
          <span>Plus</span>
        </button>
      </div>
    </nav>
  );
}

export function PortalShell({
  utilisateur,
  notifications,
  children,
}: PortalShellProps) {
  const [mobileMenuOuvert, setMobileMenuOuvert] = useState(false);

  return (
    <div className="flex min-h-screen bg-[#F5F6F8]">
      {/* Barre latérale fixe sur ordinateur */}
      <aside className="hidden w-64 shrink-0 border-r border-[#DFE3E8] bg-white lg:fixed lg:inset-y-0 lg:block">
        <Suspense fallback={null}>
          <PortalSidebar />
        </Suspense>
      </aside>

      {/* Tiroir mobile / tablette */}
      <Sheet open={mobileMenuOuvert} onOpenChange={setMobileMenuOuvert}>
        <SheetContent
          side="left"
          className="w-[85vw] max-w-72 border-[#DFE3E8] bg-white p-0"
        >
          <SheetTitle className="sr-only">Menu de navigation</SheetTitle>
          <Suspense fallback={null}>
            <PortalSidebar onNavigate={() => setMobileMenuOuvert(false)} />
          </Suspense>
        </SheetContent>
      </Sheet>

      <div className="flex min-w-0 flex-1 flex-col lg:pl-64">
        <PortalTopbar
          utilisateur={utilisateur}
          notifications={notifications}
        />
        <main className="mx-auto w-full max-w-7xl flex-1 px-3.5 py-4 pb-24 sm:px-6 sm:py-6 sm:pb-24 lg:px-8 lg:pb-8">
          {children}
        </main>
      </div>

      {/* Navigation inférieure tactile sur mobile/tablette */}
      <Suspense fallback={null}>
        <MobileBottomNav onOpenMore={() => setMobileMenuOuvert(true)} />
      </Suspense>
    </div>
  );
}
