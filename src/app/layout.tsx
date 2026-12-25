import type { Metadata } from "next";
import { Archivo, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-plex",
  weight: ["400", "500"],
});

const description =
  "I build ML systems that don't just work in notebooks — they run in production, with monitoring, rollback, and observability built in.";

export const metadata: Metadata = {
  metadataBase: new URL("https://sabhari-sriram.vercel.app"),
  title: "Sabhari Sriram — AI Engineer",
  description,
  openGraph: {
    type: "website",
    title: "Sabhari Sriram — AI Engineer",
    description,
    siteName: "Sabhari Sriram",
    // opengraph-image.tsx in this directory is auto-detected by Next.js
  },
  twitter: {
    card: "summary_large_image",
    title: "Sabhari Sriram — AI Engineer",
    description,
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Sabhari Sriram",
  jobTitle: "AI Engineer",
  url: "https://sabhari-sriram.vercel.app",
  worksFor: { "@type": "Organization", name: "Neural Defend" },
  sameAs: [
    "https://github.com/Sabharisriram",
    "https://www.linkedin.com/in/sabhari-sriram",
  ],
  knowsAbout: ["MLOps", "Large language models", "Retrieval-augmented generation", "Observability"],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${archivo.variable} ${plexMono.variable}`}>
      <body className="antialiased">
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </body>
    </html>
  );
}
