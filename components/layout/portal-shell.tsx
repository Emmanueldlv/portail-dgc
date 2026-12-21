"use client";

import { Suspense, useState, type ReactNode } from "react";
import type { NotificationApercu, UtilisateurCourant } from "@/types/portal";
import { PortalSidebar } from "@/components/layout/portal-sidebar";
import { PortalTopbar } from "@/components/layout/portal-topbar";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";

interface PortalShellProps {
  utilisateur: UtilisateurCourant;
  notifications: NotificationApercu[];
  children: ReactNode;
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
        <Suspense fallback={<div className="h-full w-full bg-white" />}>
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
          <Suspense fallback={<div className="h-full w-full bg-white" />}>
            <PortalSidebar onNavigate={() => setMobileMenuOuvert(false)} />
          </Suspense>
        </SheetContent>
      </Sheet>

      <div className="flex min-w-0 flex-1 flex-col lg:pl-64">
        <PortalTopbar
          utilisateur={utilisateur}
          notifications={notifications}
          onOpenMobileMenu={() => setMobileMenuOuvert(true)}
        />
        <main className="mx-auto w-full max-w-7xl flex-1 px-3.5 py-4 sm:px-6 sm:py-6 lg:px-8">
          {children}
        </main>
      </div>
    </div>
  );
}
