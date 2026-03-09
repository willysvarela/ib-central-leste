import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { getChurchInfo } from "@/lib/content";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Igreja Batista Central Leste | IBCL — Manaus, AM",
    template: "%s | IBCL",
  },
  description:
    "Fé, Palavra de Deus e Amizade. Uma comunidade cristã na Zona Leste de Manaus. Cultos aos domingos às 8h e 19h na Av. Cosme Ferreira, 2690 - Aleixo.",
  keywords: [
    "Igreja Batista Central Leste",
    "IBCL",
    "Igreja Manaus",
    "Zona Leste Manaus",
    "Culto Manaus",
    "Igreja Batista Manaus",
  ],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "Igreja Batista Central Leste",
  },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const churchInfo = await getChurchInfo();

  return (
    <html lang="pt-BR" className={`${playfair.variable} ${dmSans.variable}`}>
      <body className="antialiased">
        <Header churchInfo={churchInfo} />
        <main>{children}</main>
        <Footer churchInfo={churchInfo} />
      </body>
    </html>
  );
}
