import type { Title } from "@/lib/types";
import { Card, Row } from "./card";
import { Hero } from "./hero";
import { TopTen } from "./top-ten";

/** Tela de categoria: destaque, top 10 do mês e o restante em grade. */
export function Browse({ heading, titles }: { heading: string; titles: Title[] }) {
  const [featured] = titles;
  if (!featured) return <p className="p-7 text-muted">Nada por aqui ainda.</p>;
  return (
    <>
      <Hero title={featured} />
      <TopTen title={`Top 10 ${heading.toLowerCase()} do mês`} titles={titles} />
      <Row title={`Mais ${heading.toLowerCase()}`}>
        {titles.slice(10, 30).map(({ id, type, name, image }) => (
          <Card key={id} item={{ id, type, name, image }} />
        ))}
      </Row>
    </>
  );
}
