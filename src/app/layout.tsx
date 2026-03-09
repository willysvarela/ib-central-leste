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
    template: "%s | Igreja Batista Central Leste",
  },
  description:
    "Igreja Batista Central Leste — cultos todo domingo às 8h e 19h na Av. Cosme Ferreira, 2690, Aleixo, Manaus-AM. Fé, Palavra de Deus e Amizade desde 2004.",
  keywords: [
    "Igreja em Manaus",
    "Igreja Batista Manaus",
    "Igreja na Zona Leste de Manaus",
    "Culto domingo Manaus",
    "Igreja Batista Central Leste",
    "IBCL Manaus",
    "Igreja no Aleixo Manaus",
  ],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "Igreja Batista Central Leste",
    title: "Igreja Batista Central Leste — Manaus, AM",
    description:
      "Fé, Palavra de Deus e Amizade. Cultos todo domingo às 8h e 19h na Zona Leste de Manaus.",
  },
};

const schemaOrg = {
  "@context": "https://schema.org",
  "@type": "Church",
  name: "Igreja Batista Central Leste",
  alternateName: "IBCL",
  description: "Fé, Palavra de Deus e Amizade. Igreja Batista na Zona Leste de Manaus desde 2004.",
  url: "https://ibcentralleste.com.br",
  telephone: "+559299999-0000",
  email: "contato@ibcentralleste.com.br",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Av. Cosme Ferreira, 2690",
    addressLocality: "Manaus",
    addressRegion: "AM",
    postalCode: "69085-000",
    addressCountry: "BR",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: -3.09,
    longitude: -59.99,
  },
  openingHours: ["Su 08:00-10:00", "Su 19:00-21:00", "We 19:30-21:30", "Sa 19:30-21:30"],
  sameAs: [
    "https://instagram.com/ibcentralleste",
    "https://facebook.com/ibcentralleste",
    "https://www.youtube.com/@videosibcl",
  ],
  foundingDate: "2004",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const churchInfo = await getChurchInfo();

  return (
    <html lang="pt-BR" className={`${playfair.variable} ${dmSans.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaOrg) }}
        />
      </head>
      <body className="antialiased">
        <Header churchInfo={churchInfo} />
        <main>{children}</main>
        <Footer churchInfo={churchInfo} />
      </body>
    </html>
  );
}
