import type { Metadata } from "next";
import { Sora, Instrument_Serif, Inter, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { CLINIC, DOCTOR, LINKS, SEO } from "@/content/site";
import { MobileBottomBar } from "@/components/MobileBottomBar";

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-serif-editorial",
  subsets: ["latin"],
  weight: ["400"],
  style: ["italic", "normal"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-mono-technical",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const siteUrl = "https://drjonatasgiacomini.com.br";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: SEO.title,
    template: `%s | ${DOCTOR.displayName}`,
  },
  description: SEO.description,
  keywords: [
    "ortopedista em Botucatu",
    "traumatologista em Botucatu",
    "especialista em quadril em Botucatu",
    "médico para dor no quadril em Botucatu",
    "cirurgia do quadril em Botucatu",
    "ortopedia na Clínica Santa Maria",
    "ortopedista Unimed em Botucatu",
    "ortopedista Clube Prever",
    "segunda opinião ortopédica em Botucatu",
    "consulta ortopédica em Botucatu",
    "ortopedista no Centro de Botucatu",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title: SEO.title,
    description: SEO.description,
    url: siteUrl,
    siteName: DOCTOR.displayName,
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: SEO.title,
    description: SEO.description,
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Physician",
    name: DOCTOR.fullName,
    alternateName: DOCTOR.displayName,
    medicalSpecialty: ["Orthopedic", "Traumatology"],
    description: SEO.description,
    url: siteUrl,
    telephone: CLINIC.phoneE164,
    address: {
      "@type": "PostalAddress",
      streetAddress: CLINIC.addressLine1,
      addressLocality: "Botucatu",
      addressRegion: "SP",
      postalCode: CLINIC.zip,
      addressCountry: "BR",
    },
    worksFor: {
      "@type": "MedicalClinic",
      name: CLINIC.name,
      address: CLINIC.fullAddress,
      telephone: CLINIC.phoneE164,
    },
    sameAs: [LINKS.instagram, LINKS.doctoralia, LINKS.googleReviews].filter(
      (url) => url && !url.startsWith("[")
    ),
  };

  return (
    <html
      lang="pt-BR"
      className={`${sora.variable} ${instrumentSerif.variable} ${inter.variable} ${plexMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-graphite">
        <a
          href="#conteudo-principal"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-navy focus:text-white focus:px-4 focus:py-2 focus:rounded-full"
        >
          Pular para o conteúdo principal
        </a>
        {children}
        <MobileBottomBar />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
