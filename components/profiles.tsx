"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getSetting, setProfile } from "@/lib/store";
import { Avatar, KIDS_PROFILE, PROFILES } from "./avatar";
import { Splash, SPLASH_MS } from "./splash";

export function Profiles() {
  const router = useRouter();
  const [chosen, setChosen] = useState<string>();

  // Mostra a abertura e só depois entra, já com a próxima tela pré-carregada.
  useEffect(() => {
    if (!chosen) return;
    const path = chosen === KIDS_PROFILE ? "/desenhos" : "/inicio";
    router.prefetch(path);
    const timer = setTimeout(() => router.push(path), getSetting("splash") ? SPLASH_MS : 0);
    return () => {
      clearTimeout(timer);
      setChosen(undefined); // ao voltar para os perfis, começa do zero
    };
  }, [chosen, router]);
  return (
    <div className="grid grid-cols-2 gap-4 md:flex md:gap-6">
      {PROFILES.map(({ name, hint }, i) => (
        <button
          key={name}
          data-autofocus={i === 0 || undefined}
          onClick={() => {
            setProfile(name);
            setChosen(name);
          }}
          className="w-36 rounded-xl bg-surface p-4 text-center focus:scale-105"
        >
          <Avatar name={name} className="mb-3 aspect-square w-full rounded-lg" />
          <span className="block text-sm font-semibold">{name}</span>
          <span className="block text-[0.65rem] text-muted">{hint}</span>
        </button>
      ))}
      {chosen && getSetting("splash") && <Splash />}
    </div>
  );
}
