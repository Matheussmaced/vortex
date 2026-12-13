import { Suspense } from "react";
import { notFound } from "next/navigation";
import { Cast, Facts, Similar, Trailers } from "@/components/details";
import { Episodes } from "@/components/episodes";
import { Hero } from "@/components/hero";
import { getTitle } from "@/lib/catalog";

export default function TitlePage({ params }: PageProps<"/titulo/[type]/[id]">) {
  return (
    <Suspense fallback={<p className="p-7 text-sm text-muted">Carregando…</p>}>
      <Details params={params} />
    </Suspense>
  );
}

async function Details({ params }: { params: PageProps<"/titulo/[type]/[id]">["params"] }) {
  const { type, id } = await params;
  if ((type !== "movie" && type !== "series") || !/^tt\d+$/.test(id)) notFound();
  const title = await getTitle(type, id);
  if (!title) notFound();
  const { episodes, trailers } = title;
  return (
    <>
      <Hero title={title} detail trailer={trailers[0]} />
      {episodes.length > 0 && <Episodes key={id} id={id} episodes={episodes} />}
      <Suspense fallback={null}>
        <Cast names={title.cast} />
      </Suspense>
      <Trailers ids={trailers} />
      <Facts title={title} />
      <Suspense fallback={null}>
        <Similar title={title} />
      </Suspense>
    </>
  );
}
