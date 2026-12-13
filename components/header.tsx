"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "./logo";
import { ProfileMenu } from "./profile-menu";

const LINKS = [
  ["/inicio", "Início"],
  ["/canais", "Canais ao Vivo"],
  ["/filmes", "Filmes"],
  ["/series", "Séries"],
  ["/animes", "Animes"],
  ["/desenhos", "Desenhos"],
  ["/minha-lista", "Minha Lista"],
];

export function Header() {
  const pathname = usePathname();
  return (
    <header className="sticky top-0 z-20 flex h-16 items-center gap-8 bg-bg/90 px-7 backdrop-blur">
      <Logo />
      <nav className="flex gap-6 text-[0.8rem]">
        {LINKS.map(([href, label]) => (
          <Link
            key={href}
            href={href}
            className={`border-b-2 py-1 ${pathname === href ? "border-accent font-semibold text-white" : "border-transparent text-muted"}`}
          >
            {label}
          </Link>
        ))}
      </nav>
      <Link href="/buscar" aria-label="Buscar" className="ml-auto -mr-5 rounded-full px-3 py-1">
        <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
      </Link>
      <ProfileMenu />
    </header>
  );
}
