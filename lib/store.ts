"use client";
// Perfil e "Minha Lista" guardados no próprio aparelho (localStorage).
import { useSyncExternalStore } from "react";
import type { Item } from "./types";

const EVENT = "vortex-store";

function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}

function read(key: string) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function write(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {}
  window.dispatchEvent(new Event(EVENT));
}

const RENAMED: Record<string, string> = { Lucas: "Mario", Marina: "Peach", Kids: "Toad" };

export function useProfile() {
  const saved = useSyncExternalStore(subscribe, () => read("vortex:profile"), () => null) ?? "Mario";
  return RENAMED[saved] ?? saved;
}

export const setProfile = (name: string) => write("vortex:profile", name);

function parse(raw: string | null): Item[] {
  try {
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function useMyList() {
  const raw = useSyncExternalStore(subscribe, () => read("vortex:list"), () => null);
  const items = parse(raw);
  return {
    items,
    has: (id: string) => items.some((i) => i.id === id),
    toggle: ({ id, type, name, image }: Item) => {
      const next = items.some((i) => i.id === id)
        ? items.filter((i) => i.id !== id)
        : [{ id, type, name, image }, ...items];
      write("vortex:list", JSON.stringify(next));
    },
  };
}

export function usePlan() {
  return useSyncExternalStore(subscribe, () => read("vortex:plan"), () => null);
}

export const setPlan = (id: string) => write("vortex:plan", id);

// Configurações liga/desliga do aparelho.
export const SETTINGS = {
  splash: { label: "Animação de abertura", hint: "Mostra o logo ao escolher o perfil.", initial: true },
  muted: { label: "Canais começam sem som", hint: "Ative o som no player quando quiser.", initial: false },
};

export type Setting = keyof typeof SETTINGS;

export function getSetting(key: Setting) {
  const saved = read(`vortex:${key}`);
  return saved === null ? SETTINGS[key].initial : saved === "1";
}

export function useSetting(key: Setting) {
  return useSyncExternalStore(subscribe, () => getSetting(key), () => SETTINGS[key].initial);
}

export const setSetting = (key: Setting, on: boolean) => write(`vortex:${key}`, on ? "1" : "0");

export const clearMyList = () => write("vortex:list", "[]");
