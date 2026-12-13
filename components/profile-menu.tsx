"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState, type KeyboardEvent } from "react";
import { setProfile, useProfile } from "@/lib/store";
import { Avatar, KIDS_PROFILE, PROFILES } from "./avatar";

// APK da demo, hospedado no Drive.
const APK_URL = "https://drive.google.com/file/d/1N1AJJzwiieK9TWJ9NtHz44pdOUvqynmk/view";

const item = "flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-xs focus:bg-white/10 hover:bg-white/10";

export function ProfileMenu() {
  const profile = useProfile();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);

  const close = () => {
    setOpen(false);
    trigger.current?.focus();
  };

  // Com o menu aberto, as setas ficam presas nele e Voltar só fecha o menu.
  function onKeyDown(e: KeyboardEvent) {
    if (!open) return;
    const back = e.key === "Escape" || e.key === "Backspace";
    if (!back && !e.key.startsWith("Arrow")) return;
    e.preventDefault();
    e.stopPropagation();
    if (back) return close();
    const items = [...menu.current!.querySelectorAll<HTMLElement>("a, button")];
    const step = e.key === "ArrowDown" ? 1 : e.key === "ArrowUp" ? -1 : 0;
    const at = items.indexOf(document.activeElement as HTMLElement);
    if (step) items[(at + step + items.length) % items.length]?.focus();
  }

  return (
    <div
      className="relative"
      onKeyDown={onKeyDown}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <button
        ref={trigger}
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-haspopup="true"
        className="flex items-center gap-2 rounded-full bg-surface py-1 pr-4 pl-1 text-xs font-semibold"
      >
        <Avatar name={profile} className="size-7 rounded-full" />
        {profile}
        <span aria-hidden className="text-[0.6rem] text-muted">▼</span>
      </button>

      {open && (
        <div ref={menu} className="absolute top-full right-0 mt-2 w-52 rounded-xl border border-white/10 bg-surface p-2 shadow-2xl">
          <p className="px-3 py-1 text-[0.65rem] text-muted">Trocar perfil</p>
          {PROFILES.map(({ name }, i) => (
            <button
              key={name}
              ref={i === 0 ? (el) => el?.focus() : undefined}
              onClick={() => {
                setProfile(name);
                close();
                if (name === KIDS_PROFILE) router.push("/desenhos");
              }}
              className={item}
            >
              <Avatar name={name} className="size-6 rounded-full" />
              {name}
              {name === profile && <span className="ml-auto text-accent">✓</span>}
            </button>
          ))}
          <hr className="my-2 border-white/10" />
          <Link href="/planos" onClick={() => setOpen(false)} className={item}>Planos</Link>
          <Link href="/configuracoes" onClick={() => setOpen(false)} className={item}>Configurações</Link>
          <a href={APK_URL} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)} className={item}>
            Baixar demo na TV Box
          </a>
          <Link href="/" onClick={() => setOpen(false)} className={item}>Sair do perfil</Link>
        </div>
      )}
    </div>
  );
}
