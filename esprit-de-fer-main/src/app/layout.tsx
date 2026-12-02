import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "ESPRIT DE FER | Forgé, pas fabriqué.",
    template: "%s | ESPRIT DE FER",
  },
  description:
    "Streetwear et sportswear premium. Force mentale, discipline, résilience. Forgé au Sénégal pour le monde entier.",
  keywords: [
    "streetwear",
    "sportswear",
    "ESPRIT DE FER",
    "mode sénégal",
    "premium streetwear",
    "mode africaine",
    "hoodie",
    "sweat",
    "joggers",
  ],
  openGraph: {
    type: "website",
    locale: "fr_SN",
    siteName: "ESPRIT DE FER",
    title: "ESPRIT DE FER | Forgé, pas fabriqué.",
    description:
      "Streetwear et sportswear premium. Force mentale, discipline, résilience.",
  },
  twitter: {
    card: "summary_large_image",
    title: "ESPRIT DE FER | Forgé, pas fabriqué.",
    description:
      "Streetwear et sportswear premium. Force mentale, discipline, résilience.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr" className="dark">
      <body className="bg-forge-black text-forge-white antialiased">
        {children}
      </body>
    </html>
  );
}