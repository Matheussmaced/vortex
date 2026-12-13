import { cacheLife } from "next/cache";
import { CHANNELS, type Channel } from "./channels";

type Logo = { channel: string; in_use: boolean; url: string };

async function fetchLogos(): Promise<Record<string, string>> {
  "use cache";
  cacheLife("days");
  const res = await fetch("https://iptv-org.github.io/api/logos.json", { signal: AbortSignal.timeout(20_000) });
  if (!res.ok) throw new Error(`iptv-org respondeu ${res.status}`);
  const wanted = new Set(CHANNELS.map((c) => c.id));
  const logos: Record<string, string> = {};
  for (const l of (await res.json()) as Logo[]) {
    if (l.in_use && wanted.has(l.channel)) logos[l.channel] ??= l.url;
  }
  return logos;
}

/** Sem a API, os canais continuam aparecendo (só com o nome no lugar do logo). */
export async function getChannels(): Promise<Channel[]> {
  const logos = await fetchLogos().catch(() => ({}) as Record<string, string>);
  return CHANNELS.map((c) => ({ ...c, logo: logos[c.id] }));
}
