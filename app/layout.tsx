import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Nebula from "./components/Nebula";
import Efeitos from "./components/Efeitos";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Gustavo Henrique | Desenvolvedor de Software & Analista de TI",
  description:
    "Portfólio de Gustavo: projetos, habilidades e contato. Veja o que eu ando construindo.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Nebula />
        <Efeitos />
        {children}
      </body>
    </html>
  );
}
