"use client";

import { useState } from "react";
import type { Item } from "@/lib/types";
import { Card, Row } from "./card";

const plain = (s: string) => s.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();

export function Search({ items }: { items: Item[] }) {
  const [query, setQuery] = useState("");
  const results = items.filter((i) => plain(i.name).includes(plain(query.trim()))).slice(0, 30);
  return (
    <>
      <div className="px-4 pt-4 md:px-7">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          data-autofocus
          placeholder="Buscar filmes, séries, animes e desenhos"
          className="w-full rounded-full bg-surface px-5 py-3 text-sm"
        />
      </div>
      <Row title={results.length ? "Resultados" : "Nenhum resultado"}>
        {results.map((i) => <Card key={i.id} item={i} />)}
      </Row>
    </>
  );
}
