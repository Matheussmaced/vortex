// Catálogo do mock: Cinemeta (API pública usada pelo Stremio, sem chave).
// Quando existir a API de verdade, basta trocar este arquivo.
import { cacheLife } from "next/cache";
import { background, type MediaType, type Title, type TitleDetails } from "./types";

const API = "https://v3-cinemeta.strem.io";

type Meta = {
  imdb_id?: string;
  id?: string;
  name: string;
  description?: string;
  releaseInfo?: string;
  year?: string;
  genres?: string[];
  genre?: string[];
  imdbRating?: string;
  runtime?: string;
  cast?: string[];
  country?: string;
  director?: string[] | null;
  writer?: string[] | null;
  released?: string;
  awards?: string;
  trailers?: { source: string }[];
  videos?: {
    season?: number;
    episode?: number;
    number?: number;
    name?: string;
    title?: string;
    overview?: string;
    description?: string;
    thumbnail?: string;
  }[];
};

async function get<T>(path: string): Promise<T> {
  const res = await fetch(`${API}${path}`, { signal: AbortSignal.timeout(20_000) });
  if (!res.ok) throw new Error(`Cinemeta respondeu ${res.status} em ${path}`);
  return res.json() as Promise<T>;
}

function toTitle(m: Meta, type: MediaType): Title {
  const id = (m.imdb_id ?? m.id)!;
  return {
    id,
    type,
    name: m.name,
    image: background(id),
    description: m.description ?? "",
    year: m.releaseInfo ?? m.year ?? "",
    genres: m.genres ?? m.genre ?? [],
    rating: m.imdbRating,
    runtime: m.runtime,
    cast: m.cast?.slice(0, 8) ?? [],
  };
}

async function list(type: MediaType, extra = "") {
  const { metas } = await get<{ metas: Meta[] }>(`/catalog/${type}/top${extra}.json`);
  return metas.filter((m) => (m.imdb_id ?? m.id) && m.description);
}

export async function getMovies(): Promise<Title[]> {
  "use cache";
  cacheLife("days");
  return (await list("movie"))
    .filter((m) => !m.genre?.includes("Animation"))
    .slice(0, 31)
    .map((m) => toTitle(m, "movie"));
}

export async function getSeries(): Promise<Title[]> {
  "use cache";
  cacheLife("days");
  return (await list("series"))
    .filter((m) => !m.genre?.includes("Animation"))
    .slice(0, 31)
    .map((m) => toTitle(m, "series"));
}

/** Animação japonesa é anime; o resto é desenho. */
export async function getAnimation(): Promise<{ animes: Title[]; cartoons: Title[] }> {
  "use cache";
  cacheLife("days");
  const pages = await Promise.all([
    list("series", "/genre=Animation"),
    list("series", "/genre=Animation&skip=50"),
  ]);
  const unique = [...new Map(pages.flat().map((m) => [m.imdb_id ?? m.id, m])).values()];
  const isAnime = (m: Meta) => !!m.country?.includes("Japan");
  return {
    animes: unique.filter(isAnime).slice(0, 31).map((m) => toTitle(m, "series")),
    cartoons: unique.filter((m) => !isAnime(m)).slice(0, 31).map((m) => toTitle(m, "series")),
  };
}

export async function getAll(): Promise<Title[]> {
  const [movies, series, { animes, cartoons }] = await Promise.all([
    getMovies(),
    getSeries(),
    getAnimation(),
  ]);
  return [...movies, ...series, ...animes, ...cartoons];
}

export async function getTitle(
  type: MediaType,
  id: string,
): Promise<TitleDetails | null> {
  "use cache";
  cacheLife("days");
  const { meta } = await get<{ meta?: Meta }>(`/meta/${type}/${id}.json`);
  if (!meta?.name) return null;
  const episodes = (meta.videos ?? [])
    .filter((v) => v.season)
    .map((v) => ({
      season: v.season!,
      number: v.episode ?? v.number ?? 0,
      name: v.name ?? v.title ?? "Episódio",
      overview: v.overview ?? v.description,
      thumbnail: v.thumbnail,
    }))
    .sort((a, b) => a.season - b.season || a.number - b.number);
  return {
    ...toTitle(meta, type),
    episodes,
    directors: meta.director ?? [],
    writers: meta.writer?.slice(0, 4) ?? [],
    country: meta.country,
    released: meta.released,
    awards: meta.awards,
    trailers: [...new Set((meta.trailers ?? []).map((t) => t.source))].filter((t) => /^[\w-]{11}$/.test(t)).slice(0, 4),
  };
}
