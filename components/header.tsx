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
    <header className="sticky top-0 z-20 flex flex-wrap items-center gap-x-4 bg-bg/90 px-4 pt-2 backdrop-blur md:h-16 md:flex-nowrap md:gap-8 md:px-7 md:pt-0">
      <Logo />
      <nav className="order-last flex w-full gap-5 overflow-x-auto py-2 text-[0.8rem] whitespace-nowrap [scrollbar-width:none] md:order-none md:w-auto md:gap-6 md:py-0">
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
      <Link href="/buscar" aria-label="Buscar" className="ml-auto md:-mr-5 rounded-full px-3 py-1">
        <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
      </Link>
      <ProfileMenu />
    </header>
  );
}
