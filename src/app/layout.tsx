import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

// Self-hosted (SIL Open Font License): no network request to a font service.
const archivo = localFont({
  src: "../fonts/archivo.woff2",
  variable: "--font-archivo",
  weight: "100 900",
  display: "swap",
  declarations: [{ prop: "font-stretch", value: "62% 125%" }],
});

const sourceSerif = localFont({
  src: "../fonts/source-serif.woff2",
  variable: "--font-source-serif",
  weight: "200 900",
  display: "swap",
});

const plexMono = localFont({
  src: [
    { path: "../fonts/plex-mono-400.woff2", weight: "400", style: "normal" },
    { path: "../fonts/plex-mono-500.woff2", weight: "500", style: "normal" },
  ],
  variable: "--font-plex",
  display: "swap",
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
    <html lang="en" className={`${archivo.variable} ${sourceSerif.variable} ${plexMono.variable}`}>
      <body className="antialiased font-sans">
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </body>
    </html>
  );
}
