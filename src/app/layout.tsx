import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.scss";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Movies App",
  description: "Aplicação de catálogo de filmes e séries com Next.js",
  keywords: ["filmes", "séries", "TMDB", "catálogo", "Next.js"],
  metadataBase: new URL("http://localhost:3000"),
  openGraph: {
    title: "Movies App",
    description: "Catálogo de filmes e séries com dados da TMDB",
    url: "http://localhost:3000",
    siteName: "Movies App",
    images: [],
    type: "website",
    locale: "pt_BR",
  },
  twitter: {
    card: "summary_large_image",
    title: "Movies App",
    description: "Catálogo de filmes e séries com Next.js",
    images: [],
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  );
}
