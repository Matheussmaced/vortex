import { Suspense } from "react";
import { notFound } from "next/navigation";
import { LivePlayer } from "@/components/live-player";
import { Player } from "@/components/player";
import { TrailerPlayer } from "@/components/trailer-player";
import { getTitle } from "@/lib/catalog";
import { getChannels } from "@/lib/channel-logos";

type Props = PageProps<"/assistir/[type]/[id]">;

export default function WatchPage(props: Props) {
  return (
    <Suspense fallback={<div className="fixed inset-0 bg-black" />}>
      <Watch {...props} />
    </Suspense>
  );
}

async function Watch({ params, searchParams }: Props) {
  const { type, id } = await params;

  if (type === "canal") {
    const channel = (await getChannels()).find((c) => c.id === id);
    if (!channel) notFound();
    return <LivePlayer key={id} channel={channel} />;
  }

  if (type === "trailer") {
    if (!/^[\w-]{11}$/.test(id)) notFound();
    return <TrailerPlayer key={id} id={id} />;
  }

  if ((type !== "movie" && type !== "series") || !/^tt\d+$/.test(id)) notFound();
  const title = await getTitle(type, id);
  if (!title) notFound();
  const { t, e } = await searchParams;
  const episode =
    title.episodes.find((x) => String(x.season) === t && String(x.number) === e) ?? title.episodes[0];
  return (
    <Player
      key={`${id}-${episode?.season}-${episode?.number}`}
      title={episode ? `${title.name} — ${episode.name}` : title.name}
      subtitle={episode ? `T${episode.season} : E${episode.number}` : title.year}
      image={title.image}
    />
  );
}
