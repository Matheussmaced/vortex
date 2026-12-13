"use client";

import { useMyList } from "@/lib/store";
import { Card, Row } from "./card";

export function MyList() {
  const { items } = useMyList();
  if (!items.length)
    return <p className="p-7 text-sm text-muted">Sua lista está vazia. Use “+ Minha lista” em qualquer título.</p>;
  return (
    <Row title="Minha Lista">
      {items.map((i, n) => <Card key={i.id} item={i} autoFocus={n === 0} />)}
    </Row>
  );
}
