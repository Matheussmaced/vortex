import type { Channel } from "@/lib/channels";
import { Art } from "./art";

/** Placa clara com o logo (muitos logos são escuros e transparentes). */
export function ChannelLogo({ channel, className }: { channel: Channel; className: string }) {
  return (
    <span className={`relative block shrink-0 overflow-hidden rounded-lg bg-zinc-200 ${className}`}>
      <Art
        src={channel.logo}
        fit="object-contain"
        className="p-[10%]"
        fallback={
          <span className="absolute inset-0 grid place-items-center px-1 text-center text-xs font-bold text-black">
            {channel.name}
          </span>
        }
      />
    </span>
  );
}
