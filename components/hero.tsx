import Link from "next/link";
import { titleHref, type Title } from "@/lib/types";
import { Art } from "./art";
import { ListButton } from "./list-button";

export function Hero({ title, detail = false, trailer }: { title: Title; detail?: boolean; trailer?: string }) {
  return (
    <section className="relative flex min-h-[26rem] items-end px-4 pt-24 pb-4 md:min-h-[21rem] md:items-center md:px-7 md:py-8">
      <Art src={title.image} className="object-top" />
      <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/75 to-transparent md:bg-gradient-to-r md:via-bg/80" />
      <div className="absolute inset-0 bg-gradient-to-t from-bg to-transparent to-40%" />
      <div className="relative max-w-[28rem]">
        <h1 className="font-heading text-2xl md:text-4xl leading-tight font-extrabold uppercase">{title.name}</h1>
        <div className="my-3 flex flex-wrap items-center gap-3 text-xs">
          {title.rating && (
            <span className="rounded bg-ok px-1.5 py-0.5 font-bold text-black">★ {title.rating}</span>
          )}
          <span>{title.year}</span>
          {title.runtime && <span>{title.runtime}</span>}
          <span className="rounded bg-surface px-1.5 py-0.5 font-mono">HD</span>
        </div>
        <p className={`text-[0.8rem] leading-relaxed text-white/80 ${detail ? "" : "line-clamp-3"}`}>
          {title.description}
        </p>
        <p className="mt-1 text-[0.7rem] text-muted">{title.genres.join(", ")}</p>
        <div className="mt-4 flex flex-wrap gap-2 md:gap-3">
          <Link href={`/assistir/${title.type}/${title.id}`} data-autofocus className="btn bg-accent text-black">
            ▶ Assistir
          </Link>
          {trailer && (
            <Link href={`/assistir/trailer/${trailer}`} className="btn bg-surface">Ver trailer</Link>
          )}
          <ListButton item={{ id: title.id, type: title.type, name: title.name, image: title.image }} />
          {!detail && (
            <Link href={titleHref(title)} className="btn bg-surface">Mais informações</Link>
          )}
        </div>
      </div>
    </section>
  );
}
