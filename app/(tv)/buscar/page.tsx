import { Search } from "@/components/search";
import { getAll } from "@/lib/catalog";

export default async function SearchPage() {
  const all = await getAll();
  return <Search items={all.map(({ id, type, name, image }) => ({ id, type, name, image }))} />;
}
