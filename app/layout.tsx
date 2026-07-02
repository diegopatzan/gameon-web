import type { Metadata, Viewport } from "next";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const space = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

// Fuentes oficiales de la marca (self-hosted vía next/font).
// Ethnocentric: display gamer para títulos. Cros: oblicua para kickers y botones.
const display = localFont({
  src: "../public/fonts/ethnocentric-italic.ttf",
  variable: "--font-display",
  display: "swap",
});

const accent = localFont({
  src: "../public/fonts/cros-oblique.otf",
  variable: "--font-accent",
  display: "swap",
});

export const metadata: Metadata = {
  title: "GameOn — Salas interactivas en Cardales de Cayalá",
  description:
    "Salas interactivas de alta tecnología diseñadas para moverte, competir y reír. Reserva tu experiencia en GameOn, Guatemala.",
};

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="es"
      className={`${space.variable} ${mono.variable} ${display.variable} ${accent.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
