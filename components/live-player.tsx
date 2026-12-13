"use client";

import Hls from "hls.js";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import type { Channel } from "@/lib/channels";
import { getSetting } from "@/lib/store";
import { ChannelLogo } from "./channel-logo";

export function LivePlayer({ channel }: { channel: Channel }) {
  const router = useRouter();
  const ref = useRef<HTMLVideoElement>(null);
  const [status, setStatus] = useState<"loading" | "playing" | "paused" | "error">("loading");
  const [muted, setMuted] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [idle, setIdle] = useState(false);

  useEffect(() => {
    const video = ref.current!;
    let hls: Hls | undefined;
    video.muted = getSetting("muted");
    const fail = () => setStatus("error");
    // o navegador pode bloquear o autoplay com som: começa mudo
    const start = () =>
      video.play().catch((e) => {
        if (e.name !== "NotAllowedError") return;
        video.muted = true;
        video.play().catch(() => setStatus("paused"));
      });
    const giveUp = setTimeout(() => {
      if (video.readyState < 3) fail();
    }, 25_000);

    if (Hls.isSupported()) {
      let recovered = false;
      hls = new Hls();
      hls.on(Hls.Events.MANIFEST_PARSED, start);
      hls.on(Hls.Events.ERROR, (_, data) => {
        if (!data.fatal) return;
        if (data.type === Hls.ErrorTypes.MEDIA_ERROR && !recovered) {
          recovered = true;
          hls!.recoverMediaError();
        } else fail();
      });
      hls.loadSource(channel.stream);
      hls.attachMedia(video);
    } else {
      // iOS/Safari tocam HLS direto
      video.src = channel.stream;
      video.addEventListener("error", fail);
      start();
    }

    return () => {
      clearTimeout(giveUp);
      video.removeEventListener("error", fail);
      hls?.destroy();
      video.pause();
      video.removeAttribute("src");
      video.load();
    };
  }, [channel.stream, attempt]);

  // Como numa TV: os controles somem sozinhos e voltam com qualquer tecla.
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const wake = () => {
      setIdle(false);
      clearTimeout(timer);
      timer = setTimeout(() => setIdle(true), 4000);
    };
    const events = ["keydown", "pointermove", "pointerdown"];
    events.forEach((e) => window.addEventListener(e, wake));
    wake();
    return () => {
      clearTimeout(timer);
      events.forEach((e) => window.removeEventListener(e, wake));
    };
  }, []);

  const overlay = `relative transition-opacity ${idle && status === "playing" ? "opacity-0" : ""}`;
  const toggle = () => (ref.current!.paused ? ref.current!.play().catch(() => {}) : ref.current!.pause());

  return (
    <main className="player-screen fixed inset-0 flex flex-col justify-between bg-black">
      <video
        ref={ref}
        playsInline
        onPlaying={() => setStatus("playing")}
        onWaiting={() => setStatus("loading")}
        onPause={() => setStatus((s) => (s === "error" ? s : "paused"))}
        onVolumeChange={(e) => setMuted(e.currentTarget.muted)}
        className="absolute inset-0 size-full object-contain"
      />

      <div className={`${overlay} flex items-center gap-4 bg-gradient-to-b from-black/80 p-4 md:p-6`}>
        <button onClick={() => router.back()} aria-label="Voltar" className="chip bg-surface">←</button>
        <ChannelLogo channel={channel} className="h-10 w-16" />
        <div>
          <p className="font-mono text-[0.65rem] text-accent">CH {channel.number} • {channel.category}</p>
          <h1 className="font-heading text-base font-bold">{channel.name}</h1>
        </div>
      </div>

      <p role="status" className="relative text-center text-sm">
        {status === "loading" && "Carregando o sinal…"}
        {status === "error" && "Este canal está sem sinal agora."}
      </p>

      <div className={`${overlay} flex items-center gap-3 bg-gradient-to-t from-black/90 p-4 md:p-6`}>
        {status === "error" ? (
          <button
            onClick={() => {
              setStatus("loading");
              setAttempt((n) => n + 1);
            }}
            data-autofocus
            className="btn bg-accent text-black"
          >
            Tentar de novo
          </button>
        ) : (
          <button onClick={toggle} data-autofocus className="btn bg-accent text-black">
            {status === "paused" ? "▶ Continuar" : "❚❚ Pausar"}
          </button>
        )}
        <button onClick={() => (ref.current!.muted = !muted)} className="chip bg-surface">
          {muted ? "Ativar som" : "Silenciar"}
        </button>
        <span className="ml-auto font-mono text-xs text-live">● AO VIVO</span>
      </div>
    </main>
  );
}
