import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  weight: ["400", "500"],
});

const description =
  "I build ML systems that don't just work in notebooks — they run in production, with monitoring, rollback, and observability built in.";

export const metadata: Metadata = {
  // TODO: replace with real Vercel URL after first deployment
  metadataBase: new URL("https://sabharisriram.dev"),
  title: "Sabhari Sriram — AI/ML Engineer",
  description,
  openGraph: {
    type: "website",
    title: "Sabhari Sriram — AI/ML Engineer",
    description,
    siteName: "Sabhari Sriram",
    // opengraph-image.tsx in this directory is auto-detected by Next.js
  },
  twitter: {
    card: "summary_large_image",
    title: "Sabhari Sriram — AI/ML Engineer",
    description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
