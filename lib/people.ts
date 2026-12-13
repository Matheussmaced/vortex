// Foto dos atores pela Wikipédia (grátis, sem chave). O Cinemeta só dá o nome.
import { cacheLife } from "next/cache";

async function lookup(name: string): Promise<string | null> {
  "use cache";
  cacheLife("weeks");
  const res = await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(name.replaceAll(" ", "_"))}`, {
    headers: { "User-Agent": "VortexTV-mock/0.1" },
    signal: AbortSignal.timeout(8_000),
  });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`Wikipedia ${res.status}`);
  const page: { description?: string; thumbnail?: { source: string } } = await res.json();
  // evita mostrar a foto de um homônimo que não é do ramo
  if (!/actor|actress|voice|comedian|seiy/i.test(page.description ?? "")) return null;
  return page.thumbnail?.source ?? null;
}

export async function getCast(names: string[]) {
  return Promise.all(
    names.map(async (name) => ({ name, photo: (await lookup(name).catch(() => null)) ?? undefined })),
  );
}
