import { ChannelsView } from "@/components/channels-view";
import { getChannels } from "@/lib/channel-logos";

export default async function Channels() {
  return <ChannelsView channels={await getChannels()} />;
}
