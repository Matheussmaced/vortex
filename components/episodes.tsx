"use client";

import Link from "next/link";
import { useState } from "react";
import type { Episode } from "@/lib/types";
import { Art } from "./art";

export function Episodes({ id, episodes }: { id: string; episodes: Episode[] }) {
  const seasons = [...new Set(episodes.map((e) => e.season))];
  const [season, setSeason] = useState(seasons[0]);
  return (
    <section className="px-4 pt-4 md:px-7">
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <h2 className="mr-3 font-heading text-sm font-bold">Temporadas</h2>
        {seasons.map((s) => (
          <button key={s} onClick={() => setSeason(s)} className={`chip ${s === season ? "bg-accent text-black" : "bg-surface"}`}>
            T{s}
          </button>
        ))}
      </div>
      <ul className="grid gap-3 md:grid-cols-2">
        {episodes
          .filter((e) => e.season === season)
          .map((e) => (
            <li key={e.number}>
              <Link href={`/assistir/series/${id}?t=${e.season}&e=${e.number}`} className="flex h-full gap-3 rounded-lg bg-surface p-2">
                <span className="relative aspect-video w-28 shrink-0 md:w-32 self-start overflow-hidden rounded bg-bg">
                  <Art src={e.thumbnail} />
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-xs font-semibold">{e.number}. {e.name}</span>
                  <span className="mt-1 line-clamp-3 text-[0.7rem] text-muted">{e.overview}</span>
                </span>
              </Link>
            </li>
          ))}
      </ul>
    </section>
  );
}
