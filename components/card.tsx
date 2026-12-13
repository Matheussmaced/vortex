import Link from "next/link";
import { titleHref, type Item } from "@/lib/types";
import { Art } from "./art";

export function Card({
  item,
  progress,
  autoFocus,
}: {
  item: Item;
  progress?: number;
  autoFocus?: boolean;
}) {
  return (
    <Link
      href={titleHref(item)}
      data-autofocus={autoFocus || undefined}
      className="relative block aspect-video overflow-hidden bg-surface focus:z-10 focus:scale-105"
    >
      <Art src={item.image} />
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 to-transparent to-60%" />
      <span className={`absolute inset-x-2 truncate text-xs font-semibold ${progress ? "bottom-3" : "bottom-1.5"}`}>
        {item.name}
      </span>
      {!!progress && (
        <span className="absolute inset-x-2 bottom-1.5 h-0.5 bg-white/20">
          <span className="block h-full bg-accent" style={{ width: `${progress}%` }} />
        </span>
      )}
    </Link>
  );
}

export function Row({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="px-4 pt-4 md:px-7">
      <h2 className="mb-2 font-heading text-sm font-bold">{title}</h2>
      <div className="grid grid-cols-2 gap-1 md:grid-cols-5">{children}</div>
    </section>
  );
}
