"use client";

import Link from "next/link";
import { useState } from "react";
import { CATEGORIES, type Channel } from "@/lib/channels";
import { ChannelLogo } from "./channel-logo";

export function ChannelsView({ channels }: { channels: Channel[] }) {
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("Todos");
  const [selected, setSelected] = useState(channels[0]);
  const list = channels.filter((c) => category === "Todos" || c.category === category);

  return (
    <div className="px-4 pt-4 md:px-7">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-heading text-2xl font-bold">Canais ao Vivo</h1>
          <p className="text-[0.7rem] text-muted">Sinais gratuitos, publicados pelas emissoras</p>
        </div>
        <div className="flex max-w-full gap-2 overflow-x-auto p-1 whitespace-nowrap [scrollbar-width:none]">
          {CATEGORIES.map((c) => (
            <button key={c} onClick={() => setCategory(c)} className={`chip ${c === category ? "bg-accent text-black" : "bg-surface"}`}>
              {c}
            </button>
          ))}
        </div>
      </div>

      <section className="grid overflow-hidden md:grid-cols-[2fr_3fr] rounded-xl border border-white/10 bg-surface">
        <div className="relative grid min-h-40 md:min-h-48 place-items-center bg-black/40">
          <span className="absolute top-2 left-2 rounded-full bg-live px-2 text-[0.6rem] font-bold text-black">AO VIVO</span>
          <ChannelLogo key={selected.id} channel={selected} className="aspect-video w-3/5" />
        </div>
        <div className="flex flex-col p-4 md:p-6">
          <p className="font-mono text-[0.7rem] text-info">CH {selected.number} · {selected.category}</p>
          <h2 className="font-heading text-xl font-bold">{selected.name}</h2>
          <p className="mt-2 text-sm text-muted">{selected.about}</p>
          <div className="mt-auto pt-4">
            <Link href={`/assistir/canal/${selected.id}`} className="btn bg-accent text-black">▶ Abrir em tela cheia</Link>
          </div>
        </div>
      </section>

      <h2 className="mt-5 mb-2 font-heading text-sm font-bold">Grade de Canais</h2>
      <div className="grid gap-2 md:grid-cols-3">
        {list.map((c, i) => (
          // focar mostra no destaque; OK abre em tela cheia
          <Link
            key={c.id}
            href={`/assistir/canal/${c.id}`}
            data-autofocus={i === 0 || undefined}
            onFocus={() => setSelected(c)}
            className={`flex items-center gap-3 rounded-lg border p-2 ${c.id === selected.id ? "border-accent bg-surface" : "border-transparent bg-surface/60"}`}
          >
            <ChannelLogo channel={c} className="h-12 w-20" />
            <span className="min-w-0">
              <span className="block truncate text-sm font-semibold">{c.name}</span>
              <span className="block font-mono text-[0.65rem] text-info">CH {c.number}</span>
              <span className="block truncate text-[0.7rem] text-muted">{c.category}</span>
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
