"use client";
// Navegação por controle remoto: setas movem o foco, OK/Enter clica, Voltar/Esc volta.
import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";

const SELECTOR = "a[href], button:not(:disabled), input";

const visible = () =>
  [...document.querySelectorAll<HTMLElement>(SELECTOR)].filter(
    (el) => el.getClientRects().length > 0 && !el.closest("nextjs-portal"),
  );

function focus(el?: HTMLElement) {
  el?.focus({ preventScroll: true });
  el?.scrollIntoView({ block: "center", inline: "nearest" });
}

export function RemoteNav() {
  const router = useRouter();
  const pathname = usePathname();

  // Ao trocar de tela, o foco vai para o destaque dela (espera o conteúdo chegar).
  useEffect(() => {
    if (matchMedia("(pointer: coarse) and (max-width: 767px)").matches) return;
    let tries = 0;
    const timer = setInterval(() => {
      const target = visible().find((el) => el.hasAttribute("data-autofocus"));
      const active = document.activeElement as HTMLElement | null;
      const userMoved =
        !!active && active !== document.body && active.getClientRects().length > 0 && !active.closest("header");
      if (target && !userMoved) target.focus({ preventScroll: true });
      if (target || userMoved || ++tries > 50) clearInterval(timer);
    }, 100);
    return () => clearInterval(timer);
  }, [pathname]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const active = document.activeElement as HTMLElement | null;
      const typing = active instanceof HTMLInputElement;

      if (e.key === "Escape" || (e.key === "Backspace" && !typing)) {
        e.preventDefault();
        router.back();
        return;
      }
      if (!e.key.startsWith("Arrow")) return;
      if (typing && (e.key === "ArrowLeft" || e.key === "ArrowRight")) return;
      e.preventDefault();

      const items = visible();
      if (!active || !items.includes(active)) {
        focus(items.find((el) => el.hasAttribute("data-autofocus")) ?? items[0]);
        return;
      }

      const from = active.getBoundingClientRect();
      const horizontal = e.key === "ArrowLeft" || e.key === "ArrowRight";
      const sign = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : -1;
      let best: HTMLElement | undefined;
      let bestScore = Infinity;

      for (const el of items) {
        if (el === active) continue;
        const to = el.getBoundingClientRect();
        // distância entre as bordas na direção da seta
        const gap = horizontal
          ? sign > 0 ? to.left - from.right : from.left - to.right
          : sign > 0 ? to.top - from.bottom : from.top - to.bottom;
        // tolerância: o card focado fica um pouco maior que os vizinhos
        if (gap < -from.width * 0.05) continue;
        const off = horizontal
          ? Math.abs(to.top + to.height / 2 - (from.top + from.height / 2))
          : Math.max(0, to.left - from.right, from.left - to.right);
        // esquerda/direita não pulam para outra fileira
        if (horizontal && off > from.height / 2) continue;
        const centers = horizontal
          ? 0
          : Math.abs(to.left + to.width / 2 - (from.left + from.width / 2));
        const score = Math.max(0, gap) * 4 + off * 2 + centers * 0.1;
        if (score < bestScore) {
          best = el;
          bestScore = score;
        }
      }
      focus(best);
    }

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [router]);

  return null;
}
