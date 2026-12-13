"use client";

import Link from "next/link";
import { useState } from "react";
import { PLANS } from "@/lib/plans";
import { clearMyList, SETTINGS, setSetting, useMyList, usePlan, useSetting, type Setting } from "@/lib/store";

const row = "flex w-full items-center justify-between gap-4 rounded-lg bg-surface p-4 text-left";

function Toggle({ id, autoFocus }: { id: Setting; autoFocus?: boolean }) {
  const on = useSetting(id);
  return (
    <button role="switch" aria-checked={on} data-autofocus={autoFocus || undefined} onClick={() => setSetting(id, !on)} className={row}>
      <span>
        <span className="block text-sm font-semibold">{SETTINGS[id].label}</span>
        <span className="block text-[0.7rem] text-muted">{SETTINGS[id].hint}</span>
      </span>
      <span className={`flex h-6 w-11 shrink-0 rounded-full p-0.5 ${on ? "justify-end bg-ok" : "justify-start bg-white/15"}`}>
        <span className="size-5 rounded-full bg-white" />
      </span>
    </button>
  );
}

export function Settings() {
  const { items } = useMyList();
  const current = usePlan();
  const plan = PLANS.find((p) => p.id === current);
  const [confirming, setConfirming] = useState(false);

  return (
    <div className="mx-auto max-w-[34rem] space-y-2 px-4 pt-6 md:px-7">
      <h1 className="mb-4 font-heading text-2xl font-bold">Configurações</h1>
      <Toggle id="splash" autoFocus />
      <Toggle id="muted" />
      <Link href="/planos" className={row}>
        <span>
          <span className="block text-sm font-semibold">Meu plano</span>
          <span className="block text-[0.7rem] text-muted">{plan ? plan.name : "Nenhum plano escolhido"}</span>
        </span>
        <span className="text-xs text-accent">Ver planos</span>
      </Link>
      <button
        onClick={() => {
          if (!items.length) return;
          if (confirming) clearMyList();
          setConfirming(!confirming);
        }}
        onBlur={() => setConfirming(false)}
        className={row}
      >
        <span>
          <span className="block text-sm font-semibold">Limpar Minha Lista</span>
          <span className="block text-[0.7rem] text-muted">
            {!items.length ? "A lista está vazia" : confirming ? "Aperte OK de novo para apagar tudo" : `${items.length} título(s) salvo(s)`}
          </span>
        </span>
        {confirming && <span className="text-xs font-bold text-live">Confirmar</span>}
      </button>
      <p className="pt-3 text-center text-[0.65rem] text-muted">Vortex TV · versão de demonstração</p>
    </div>
  );
}
