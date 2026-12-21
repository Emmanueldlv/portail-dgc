import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Portail DGC — Espace collaboratif interne",
    template: "%s | Portail DGC",
  },
  description:
    "Portail web collaboratif interne de la Direction Générale du Commerce — Ministère du Commerce, des PME-PMI et de l'Entrepreneuriat des Jeunes (Gabon).",
  icons: {
    icon: "/images/logo-dgc.jpg",
    shortcut: "/images/logo-dgc.jpg",
    apple: "/images/logo-dgc.jpg",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={`${inter.variable} h-full`}>
      <body className="min-h-full flex flex-col overflow-x-hidden bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
