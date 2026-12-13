import Link from "next/link";
import { titleHref, type Title } from "@/lib/types";
import { Art } from "./art";

/**
 * Fileira "Top 10" com o número grande ao lado do pôster.
 * A ordem é a de popularidade do catálogo; quando a API tiver audiência real
 * do mês, basta passar a lista já ordenada.
 */
export function TopTen({ title, titles }: { title: string; titles: Title[] }) {
  return (
    <section className="pt-4">
      <h2 className="px-4 font-heading md:px-7 text-sm font-bold">{title}</h2>
      {/* pb-8 absorve a sobra da fonte dos números: sem isso a fileira ganha rolagem vertical */}
      <ol className="flex scroll-px-4 gap-3 overflow-x-auto overflow-y-hidden px-4 pt-3 pb-8 md:scroll-px-7 md:px-7 [scrollbar-width:none]">
        {titles.slice(0, 10).map(({ id, type, name, image }, i) => (
          <li key={id} className="flex shrink-0 items-end">
            <span
              aria-hidden
              className="-mr-3 font-heading text-[5.5rem] md:text-[7rem] leading-[0.8] font-extrabold tracking-tighter text-bg [-webkit-text-stroke:2px_#8a8a93]"
            >
              {i + 1}
            </span>
            <Link
              href={titleHref({ id, type, name, image })}
              aria-label={`${i + 1}º: ${name}`}
              className="relative block aspect-[2/3] w-24 overflow-hidden md:w-28 rounded bg-surface focus:scale-105"
            >
              <Art
                src={`https://images.metahub.space/poster/medium/${id}/img`}
                fallback={<span className="absolute inset-0 grid place-items-center p-2 text-center text-xs">{name}</span>}
              />
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}
