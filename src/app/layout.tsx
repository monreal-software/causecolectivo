import type { Metadata } from "next";
import { DM_Serif_Display, Inter } from "next/font/google";
import "./globals.css";

const dmSerif = DM_Serif_Display({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-dm-serif",
});

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: {
    default: "Cauce Colectivo | Participación Ciudadana en Región de Los Ríos",
    template: "%s | Cauce Colectivo",
  },
  description:
    "Organización ciudadana que genera impacto social mediante la participación comunitaria, el trabajo colaborativo y la articulación de iniciativas territoriales en la Región de Los Ríos, Chile.",
  keywords: [
    "participación ciudadana",
    "organización social",
    "desarrollo comunitario",
    "Valdivia",
    "Región de Los Ríos",
    "Chile",
    "cultura",
    "territorio",
    "colectivo",
    "voluntariado",
  ],
  authors: [{ name: "Cauce Colectivo" }],
  creator: "Cauce Colectivo",
  metadataBase: new URL("https://caucecolectivo.cl"),
  openGraph: {
    type: "website",
    locale: "es_CL",
    siteName: "Cauce Colectivo",
    title: "Cauce Colectivo | Participación Ciudadana en Región de Los Ríos",
    description:
      "Organización ciudadana que genera impacto social mediante la participación comunitaria, el trabajo colaborativo y la articulación de iniciativas territoriales.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Cauce Colectivo - Participación ciudadana",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cauce Colectivo",
    description:
      "Organización ciudadana que genera impacto social en la Región de Los Ríos, Chile.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Cauce Colectivo",
    description:
      "Organización ciudadana que genera impacto social mediante la participación comunitaria en la Región de Los Ríos, Chile.",
    url: "https://caucecolectivo.cl",
    email: "hola@caucecolectivo.cl",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Valdivia",
      addressRegion: "Región de Los Ríos",
      addressCountry: "CL",
    },
    sameAs: [
      "https://instagram.com/caucecolectivo",
      "https://facebook.com/caucecolectivo",
      "https://youtube.com/@caucecolectivo",
    ],
  };

  return (
    <html
      lang="es"
      className={`${dmSerif.variable} ${inter.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col font-sans bg-fondo text-texto">
        {children}
      </body>
    </html>
  );
}
