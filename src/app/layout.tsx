import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono, Noto_Sans_JP } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const notoSansJP = Noto_Sans_JP({
  subsets: ["latin"],
  variable: "--font-jp",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Manga Library — Digital Editorial Archive",
  description:
    "A futuristic Japanese manga archive presented as an experimental editorial publication. Catalog, inspect and read digital manga.",
  keywords: ["manga", "library", "archive", "editorial", "japanese"],
  openGraph: {
    title: "Manga Library — Digital Editorial Archive",
    description: "Digital publication and archival system for Japanese manga.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} ${notoSansJP.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
