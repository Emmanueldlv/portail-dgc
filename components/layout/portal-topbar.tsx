"use client";

import Link from "next/link";
import { Bell, ChevronDown, LogOut, Menu, Search } from "lucide-react";
import type { NotificationApercu, UtilisateurCourant } from "@/types/portal";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";

interface PortalTopbarProps {
  utilisateur: UtilisateurCourant;
  notifications: NotificationApercu[];
  onOpenMobileMenu: () => void;
}

export function PortalTopbar({
  utilisateur,
  notifications,
  onOpenMobileMenu,
}: PortalTopbarProps) {
  const nonLues = notifications.filter((n) => !n.lue).length;

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-2 border-b border-[#DFE3E8] bg-white px-3 sm:gap-3 sm:px-6">
      <div className="flex min-w-0 flex-1 items-center gap-2 sm:gap-3">
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={onOpenMobileMenu}
          aria-label="Ouvrir le menu de navigation"
          className="size-10 shrink-0 lg:hidden"
        >
          <Menu className="size-5 text-[#0F172A]" />
        </Button>

        <div className="relative min-w-0 flex-1 sm:max-w-md">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-[#8492A6]"
            aria-hidden="true"
          />
          <Input
            type="search"
            aria-label="Rechercher sur le portail"
            placeholder="Rechercher..."
            className="h-9 w-full border-[#DFE3E8] bg-[#F5F6F8] pl-9 text-sm text-[#0F172A] placeholder:text-[#8492A6] focus-visible:border-[#0F766E] focus-visible:bg-white focus-visible:ring-[#0F766E]/20"
          />
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label={`Notifications (${nonLues} non lues)`}
                className="relative size-10 text-[#475569] hover:bg-[#F5F6F8] hover:text-[#0F172A] sm:size-9"
              />
            }
          >
            <Bell className="size-4.5" />
            {nonLues > 0 && (
              <span className="absolute top-2 right-2 flex size-2 rounded-full bg-[#0F766E] sm:top-1.5 sm:right-1.5" />
            )}
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="end"
            className="w-[calc(100vw-1.5rem)] max-w-80 border-[#DFE3E8] bg-white p-0"
          >
            <DropdownMenuGroup>
              <DropdownMenuLabel className="flex items-center justify-between border-b border-[#DFE3E8] px-3.5 py-2.5 text-xs font-semibold text-[#0F172A]">
                <span>Notifications</span>
                <span className="rounded-full bg-[#F0FDFA] px-2 py-0.5 text-[11px] font-medium text-[#0F766E]">
                  {nonLues} nouvelle{nonLues > 1 ? "s" : ""}
                </span>
              </DropdownMenuLabel>
              <div className="divide-y divide-[#DFE3E8]">
                {notifications.map((notif) => (
                  <div
                    key={notif.id}
                    className="space-y-1 px-3.5 py-2.5 text-xs"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-medium text-[#0F172A]">
                        {notif.titre}
                      </p>
                      {!notif.lue && (
                        <span className="mt-1 size-1.5 shrink-0 rounded-full bg-[#0F766E]" />
                      )}
                    </div>
                    <p className="leading-relaxed text-[#475569]">
                      {notif.description}
                    </p>
                    <p className="text-[11px] text-[#8492A6]">
                      {notif.horodatage}
                    </p>
                  </div>
                ))}
              </div>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>

        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button
                type="button"
                variant="ghost"
                className="flex h-9 items-center gap-2.5 rounded-lg px-2 hover:bg-[#F5F6F8]"
              />
            }
          >
            <Avatar className="size-7 border border-[#DFE3E8]">
              <AvatarFallback className="bg-[#F0FDFA] text-xs font-semibold text-[#0F766E]">
                {utilisateur.initiales}
              </AvatarFallback>
            </Avatar>
            <div className="hidden text-left sm:block">
              <p className="text-xs font-medium leading-none text-[#0F172A]">
                {utilisateur.nomComplet}
              </p>
              <p className="mt-0.5 text-[11px] leading-none text-[#8492A6]">
                {utilisateur.role}
              </p>
            </div>
            <ChevronDown
              className="hidden size-3.5 text-[#8492A6] sm:block"
              aria-hidden="true"
            />
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="end"
            className="w-[calc(100vw-1.5rem)] max-w-64 border-[#DFE3E8] bg-white"
          >
            <DropdownMenuGroup>
              <DropdownMenuLabel className="space-y-0.5 px-2.5 py-2">
                <p className="text-sm font-medium text-[#0F172A]">
                  {utilisateur.nomComplet}
                </p>
                <p className="text-xs font-normal text-[#475569]">
                  {utilisateur.poste}
                </p>
                <p className="text-[11px] font-normal text-[#8492A6]">
                  {utilisateur.service}
                </p>
              </DropdownMenuLabel>
            </DropdownMenuGroup>
            <DropdownMenuSeparator className="bg-[#DFE3E8]" />
            <DropdownMenuItem
              render={
                <Link
                  href="/connexion"
                  className="flex w-full items-center gap-2 text-sm text-[#475569]"
                />
              }
            >
              <LogOut className="size-4" aria-hidden="true" />
              <span>Revenir à la connexion</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
