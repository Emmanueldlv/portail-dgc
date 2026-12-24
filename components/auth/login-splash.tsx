"use client";

import { useEffect, useState, type ReactNode } from "react";
import Image from "next/image";

export function LoginSplash({ children }: { children: ReactNode }) {
  const [phase, setPhase] = useState<"splash" | "exit" | "done">("splash");

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      const raf = window.requestAnimationFrame(() => setPhase("done"));
      return () => window.cancelAnimationFrame(raf);
    }

    const tExit = window.setTimeout(() => setPhase("exit"), 2000);
    const tDone = window.setTimeout(() => setPhase("done"), 2400);

    return () => {
      window.clearTimeout(tExit);
      window.clearTimeout(tDone);
    };
  }, []);

  function skipSplash() {
    setPhase("done");
  }

  return (
    <div className="relative flex min-h-screen flex-col">
      {phase !== "done" && (
        <div
          role="presentation"
          onClick={skipSplash}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " " || e.key === "Escape") {
              skipSplash();
            }
          }}
          tabIndex={0}
          className={`fixed inset-0 z-50 flex cursor-pointer flex-col items-center justify-center gap-4 bg-[#F5F6F8] px-6 text-center ${
            phase === "exit" ? "animate-dgc-splash-exit" : ""
          }`}
        >
          <div className="animate-dgc-splash-logo overflow-hidden rounded-full border border-[#DFE3E8] bg-white p-2 shadow-sm">
            <Image
              src="/images/logo-dgc.jpg"
              alt="Logo officiel de la Direction Générale du Commerce"
              width={96}
              height={96}
              className="size-24 object-contain"
              priority
            />
          </div>
          <div className="animate-dgc-fade-up space-y-1">
            <p className="text-xs font-semibold tracking-wider text-[#0F766E] uppercase">
              République Gabonaise
            </p>
            <p className="text-base font-semibold text-[#0F172A]">
              Direction Générale du Commerce
            </p>
          </div>
        </div>
      )}

      <div
        className={`flex flex-1 flex-col transition-opacity duration-300 ${
          phase === "splash" ? "opacity-0" : "opacity-100"
        }`}
      >
        {children}
      </div>
    </div>
  );
}
