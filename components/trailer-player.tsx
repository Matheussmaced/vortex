"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";

/** Trailer no player oficial do YouTube, em tela cheia. */
export function TrailerPlayer({ id }: { id: string }) {
  const router = useRouter();
  const holder = useRef<HTMLDivElement>(null);

  // O Next guarda a tela anterior escondida (Activity), e um iframe escondido
  // continua tocando. Por isso ele é criado aqui e removido ao sair.
  useEffect(() => {
    const frame = document.createElement("iframe");
    frame.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`;
    frame.title = "Trailer";
    frame.allow = "autoplay; encrypted-media; fullscreen; picture-in-picture";
    frame.allowFullscreen = true;
    frame.className = "size-full";
    holder.current!.append(frame);
    return () => frame.remove();
  }, [id]);

  return (
    <main className="player-screen fixed inset-0 flex flex-col bg-black">
      <div className="p-4">
        <button onClick={() => router.back()} data-autofocus className="chip bg-surface">← Voltar</button>
      </div>
      <div ref={holder} className="min-h-0 flex-1" />
    </main>
  );
}
