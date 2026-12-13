import { Browse } from "@/components/browse";
import { getAnimation } from "@/lib/catalog";

export default async function Animes() {
  return <Browse heading="Animes" titles={(await getAnimation()).animes} />;
}
