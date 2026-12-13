import Link from "next/link";
import type { Title, TitleDetails } from "@/lib/types";
import { getAll } from "@/lib/catalog";
import { getCast } from "@/lib/people";
import { Art } from "./art";
import { Card, Row } from "./card";

const heading = "mb-2 font-heading text-sm font-bold";

export async function Cast({ names }: { names: string[] }) {
  if (!names.length) return null;
  const cast = await getCast(names);
  return (
    <section className="px-4 pt-5 md:px-7">
      <h2 className={heading}>Elenco</h2>
      <ul className="flex flex-wrap gap-3 md:gap-5">
        {cast.map(({ name, photo }) => (
          <li key={name} className="w-24 text-center">
            <span className="relative mx-auto block size-20 overflow-hidden rounded-full bg-surface">
              <Art
                src={photo}
                className="object-top"
                fallback={
                  <span className="absolute inset-0 grid place-items-center text-lg font-semibold text-muted">
                    {name.split(" ").map((w) => w[0]).slice(0, 2).join("")}
                  </span>
                }
              />
            </span>
            <span className="mt-2 block text-[0.7rem]">{name}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Trailers({ ids }: { ids: string[] }) {
  if (!ids.length) return null;
  return (
    <section className="px-4 pt-5 md:px-7">
      <h2 className={heading}>Trailers</h2>
      <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
        {ids.map((id, i) => (
          <Link
            key={id}
            href={`/assistir/trailer/${id}`}
            aria-label={`Trailer ${i + 1}`}
            className="relative block aspect-video overflow-hidden rounded bg-surface focus:scale-105"
          >
            <Art src={`https://img.youtube.com/vi/${id}/mqdefault.jpg`} />
            <span className="absolute inset-0 grid place-items-center">
              <span className="grid size-9 place-items-center rounded-full bg-black/70">▶</span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

export function Facts({ title }: { title: TitleDetails }) {
  const facts = [
    ["Direção", title.directors.join(", ")],
    ["Roteiro", title.writers.join(", ")],
    ["Gêneros", title.genres.join(", ")],
    ["País", title.country],
    ["Lançamento", title.released && new Date(title.released).toLocaleDateString("pt-BR", { timeZone: "UTC" })],
    ["Prêmios", title.awards],
  ].filter(([, value]) => value);
  return (
    <section className="px-4 pt-5 md:px-7">
      <h2 className={heading}>Ficha técnica</h2>
      <dl className="grid grid-cols-2 gap-3 rounded-lg md:grid-cols-3 bg-surface p-4">
        {facts.map(([label, value]) => (
          <div key={label}>
            <dt className="text-[0.65rem] text-muted">{label}</dt>
            <dd className="text-xs">{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/** Mesmo tipo e mais gêneros em comum primeiro. */
export async function Similar({ title }: { title: Title }) {
  const shared = (t: Title) => t.genres.filter((g) => title.genres.includes(g)).length;
  const all = await getAll().catch(() => []);
  const similar = [...new Map(all.map((t) => [t.id, t])).values()]
    .filter((t) => t.id !== title.id && t.type === title.type && shared(t) > 0)
    .sort((a, b) => shared(b) - shared(a))
    .slice(0, 10);
  if (!similar.length) return null;
  return (
    <Row title="Títulos parecidos">
      {similar.map(({ id, type, name, image }) => (
        <Card key={id} item={{ id, type, name, image }} />
      ))}
    </Row>
  );
}
