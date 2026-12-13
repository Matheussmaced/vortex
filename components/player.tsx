"use client";
// Player de mentira: mostra o banner e simula a barra de progresso.
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Art } from "./art";

const DURATION = 45 * 60;
const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

export function Player({ title, subtitle, image }: { title: string; subtitle: string; image?: string }) {
  const router = useRouter();
  const [playing, setPlaying] = useState(true);
  const [time, setTime] = useState(0);

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => setTime((t) => Math.min(t + 1, DURATION)), 1000);
    return () => clearInterval(timer);
  }, [playing]);

  const seek = (delta: number) => setTime((t) => Math.max(0, Math.min(DURATION, t + delta)));

  return (
    <main className="player-screen fixed inset-0 flex flex-col justify-between bg-black">
      <Art src={image} className="opacity-70" />
      <div className="relative flex items-center gap-4 bg-gradient-to-b from-black/80 p-4 md:p-6">
        <button onClick={() => router.back()} aria-label="Voltar" className="chip bg-surface">←</button>
        <div>
          <p className="font-mono text-[0.65rem] text-accent">{subtitle}</p>
          <h1 className="font-heading text-base font-bold">{title}</h1>
        </div>
      </div>
      <p className="relative text-center text-xs text-white/70">Reprodução simulada — sem vídeo no mock</p>
      <div className="relative bg-gradient-to-t from-black/90 p-4 md:p-6">
        <div className="mb-3 h-1 bg-white/20">
          <div className="h-full bg-accent" style={{ width: `${(time / DURATION) * 100}%` }} />
        </div>
        <div className="flex flex-wrap items-center gap-2 md:gap-3">
          <button onClick={() => setPlaying(!playing)} data-autofocus className="btn bg-accent text-black">
            {playing ? "❚❚ Pausar" : "▶ Continuar"}
          </button>
          <button onClick={() => seek(-10)} className="chip bg-surface">⟲ 10s</button>
          <button onClick={() => seek(10)} className="chip bg-surface">10s ⟳</button>
          <span className="ml-auto font-mono text-xs">{clock(time)} / {clock(DURATION)}</span>
        </div>
      </div>
    </main>
  );
}
