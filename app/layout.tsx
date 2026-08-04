import type { Metadata } from "next";
import { Fraunces, Manrope, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { contact, doctor } from "@/lib/site-data";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  axes: ["opsz"],
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

const siteUrl = "https://www.dranataliamondini.com.br";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Dra. Natália Mondini | Endocrinologista em Boituva",
    template: "%s | Dra. Natália Mondini",
  },
  description:
    "Consulta de Endocrinologia com a Dra. Natália Mondini em Boituva. Avaliação individualizada da saúde hormonal e metabólica, realizada com agendamento.",
  keywords: [
    "endocrinologista em Boituva",
    "médica endocrinologista em Boituva",
    "consulta endocrinológica em Boituva",
    "endocrinologista para tireoide em Boituva",
    "saúde metabólica em Boituva",
    "avaliação hormonal em Boituva",
    "endocrinologista no Residencial Primo",
    "consulta particular de endocrinologia em Boituva",
    "Dra. Natália Mondini endocrinologista",
  ],
  authors: [{ name: doctor.fullNameDisplay }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: siteUrl,
    siteName: "Dra. Natália Mondini — Endocrinologia",
    title: "Dra. Natália Mondini | Endocrinologista em Boituva",
    description:
      "Avaliação individualizada da saúde hormonal e metabólica em Boituva – SP. Agende pelo WhatsApp.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dra. Natália Mondini | Endocrinologista em Boituva",
    description:
      "Avaliação individualizada da saúde hormonal e metabólica em Boituva – SP.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Physician",
    name: doctor.fullNameLegal,
    medicalSpecialty: "Endocrinology",
    image: `${siteUrl}/opengraph-image`,
    url: siteUrl,
    telephone: "+5515996372865",
    address: {
      "@type": "PostalAddress",
      streetAddress: `${contact.addressLine1}, ${contact.addressLine2}`,
      addressLocality: "Boituva",
      addressRegion: "SP",
      postalCode: contact.cep,
      addressCountry: "BR",
    },
    areaServed: "Boituva, SP",
    identifier: [
      { "@type": "PropertyValue", name: "CRM", value: doctor.crm },
      { "@type": "PropertyValue", name: "RQE", value: doctor.rqe },
    ],
  };

  return (
    <html lang="pt-BR" className={`${fraunces.variable} ${manrope.variable} ${plexMono.variable}`}>
      <body>
        <a href="#main-content" className="sr-only-focusable fixed left-4 top-4 z-[100] rounded bg-purple px-4 py-2 text-white">
          Pular para o conteúdo
        </a>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
