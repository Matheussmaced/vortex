import { Browse } from "@/components/browse";
import { getSeries } from "@/lib/catalog";

export default async function Series() {
  return <Browse heading="Séries" titles={await getSeries()} />;
}
