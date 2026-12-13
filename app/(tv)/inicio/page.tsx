import { Card, Row } from "@/components/card";
import { Hero } from "@/components/hero";
import { TopTen } from "@/components/top-ten";
import { getAnimation, getMovies, getSeries } from "@/lib/catalog";
import type { Title } from "@/lib/types";

const item = ({ id, type, name, image }: Title) => ({ id, type, name, image });

export default async function Home() {
  const [movies, series, { animes, cartoons }] = await Promise.all([getMovies(), getSeries(), getAnimation()]);
  const [featured] = movies;
  const recent = [series[0], animes[4], movies[7], cartoons[3], series[6]].filter(Boolean);
  return (
    <>
      {featured && <Hero title={featured} />}
      <TopTen title="Top 10 filmes do mês" titles={movies} />
      <Row title="Animes & Desenhos em alta">
        {[...animes.slice(0, 3), ...cartoons.slice(0, 2)].map((t) => <Card key={t.id} item={item(t)} />)}
      </Row>
      <TopTen title="Top 10 séries do mês" titles={series} />
      <Row title="Assistidos recentemente">
        {recent.map((t, i) => <Card key={t.id} item={item(t)} progress={[65, 30, 80, 50, 60][i]} />)}
      </Row>
    </>
  );
}
