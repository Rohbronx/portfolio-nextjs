import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rodrigo Lopes da Silva — Desenvolvedor Mobile e Web",
  description:
    "Portfólio de Rodrigo Lopes da Silva: desenvolvimento mobile e web, Next.js, GraphQL, Firebase e conhecimentos básicos em React, React Native e TypeScript.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
