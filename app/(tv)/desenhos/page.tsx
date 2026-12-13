import { Browse } from "@/components/browse";
import { getAnimation } from "@/lib/catalog";

export default async function Cartoons() {
  return <Browse heading="Desenhos" titles={(await getAnimation()).cartoons} />;
}
