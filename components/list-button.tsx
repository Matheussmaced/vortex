"use client";

import { useMyList } from "@/lib/store";
import type { Item } from "@/lib/types";

export function ListButton({ item }: { item: Item }) {
  const { has, toggle } = useMyList();
  return (
    <button onClick={() => toggle(item)} className="btn bg-surface">
      {has(item.id) ? "✓ Na minha lista" : "+ Minha lista"}
    </button>
  );
}
