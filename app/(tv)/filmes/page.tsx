import { Browse } from "@/components/browse";
import { getMovies } from "@/lib/catalog";

export default async function Movies() {
  return <Browse heading="Filmes" titles={await getMovies()} />;
}
