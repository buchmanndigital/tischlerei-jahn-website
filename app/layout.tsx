import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Tischlerei Jahn | Handwerk mit Tradition seit 1932",
  description: "Maßgefertigte Möbel, Fenster und Türen aus Meisterhand. Bautischlerei, Restaurierung und Denkmalschutz in Niedersachsen. Kostenlose Beratung.",
  keywords: ["Tischlerei", "Schreinerei", "Handwerk", "Möbel", "Fenster", "Türen", "Restaurierung", "Niedersachsen"],
  openGraph: {
    title: "Tischlerei Jahn | Handwerk mit Tradition seit 1932",
    description: "Maßgefertigte Möbel und Fenster aus Meisterhand. Traditionelles Handwerk seit 1932.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
