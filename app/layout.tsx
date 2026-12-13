import { Suspense } from "react";
import type { Metadata } from "next";
import { Hanken_Grotesk, JetBrains_Mono, Outfit } from "next/font/google";
import { RemoteNav } from "@/components/remote-nav";
import "./globals.css";

const outfit = Outfit({ variable: "--font-outfit", subsets: ["latin"] });
const hanken = Hanken_Grotesk({ variable: "--font-hanken", subsets: ["latin"] });
const mono = JetBrains_Mono({ variable: "--font-jetbrains", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Vortex TV",
  description: "Canais, filmes, animes e desenhos",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${outfit.variable} ${hanken.variable} ${mono.variable} antialiased`}>
      <body>
        {children}
        <Suspense fallback={null}>
          <RemoteNav />
        </Suspense>
      </body>
    </html>
  );
}
