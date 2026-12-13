export type MediaType = "movie" | "series";

/** Item mínimo para desenhar um card (serializável para o cliente). */
export type Item = {
  id: string;
  type: MediaType;
  name: string;
  image: string;
};

export type Title = Item & {
  description: string;
  year: string;
  genres: string[];
  rating?: string;
  runtime?: string;
  cast: string[];
};

export type TitleDetails = Title & {
  episodes: Episode[];
  directors: string[];
  writers: string[];
  country?: string;
  released?: string;
  awards?: string;
  trailers: string[]; // ids do YouTube
};

export type Episode = {
  season: number;
  number: number;
  name: string;
  overview?: string;
  thumbnail?: string;
};

export const background = (id: string) =>
  `https://images.metahub.space/background/medium/${id}/img`;

export const titleHref = (i: Item) => `/titulo/${i.type}/${i.id}`;
