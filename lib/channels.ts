// Só canais gratuitos, com o sinal publicado pela própria emissora (ou pela
// distribuidora dela). Logos: iptv-org, pelo mesmo `id`.
export const CATEGORIES = ["Todos", "Abertos", "Notícias", "Infantil", "Esportes"] as const;

export type Category = Exclude<(typeof CATEGORIES)[number], "Todos">;

export type Channel = {
  id: string;
  number: number;
  name: string;
  category: Category;
  about: string;
  stream: string; // HLS
  logo?: string;
};

export const CHANNELS: Channel[] = [
  { id: "TVBrasil.br", number: 2, name: "TV Brasil", category: "Abertos", about: "TV pública da EBC.", stream: "https://tvbrasil-stream.ebc.com.br/index.m3u8" },
  { id: "TVCultura.br", number: 3, name: "TV Cultura", category: "Abertos", about: "Cultura, educação e jornalismo.", stream: "https://player-tvcultura.stream.uol.com.br/live/tvcultura.m3u8" },
  { id: "TVAparecida.br", number: 4, name: "TV Aparecida", category: "Abertos", about: "Programação religiosa e variedades.", stream: "https://cdn.jmvstream.com/w/LVW-9716/LVW9716_HbtQtezcaw/playlist.m3u8" },
  { id: "CanalGov.br", number: 5, name: "Canal Gov", category: "Abertos", about: "Canal do governo federal.", stream: "https://canalgov-stream.ebc.com.br/index.m3u8" },
  { id: "CanalEducacao.br", number: 6, name: "Canal Educação", category: "Abertos", about: "Aulas e conteúdo educativo.", stream: "https://canaleducacao-stream.ebc.com.br/index.m3u8" },
  { id: "TVCamara.br", number: 7, name: "TV Câmara", category: "Abertos", about: "Sessões e notícias da Câmara dos Deputados.", stream: "https://stream3.camara.gov.br/tv1/manifest.m3u8" },
  { id: "SBTNews.br", number: 40, name: "SBT News", category: "Notícias", about: "Notícias 24 horas, em português.", stream: "https://dai.google.com/linear/hls/event/1XSOdtQ0SH2G8OEmEfGgjQ/master.m3u8" },
  { id: "EuronewsPortuguese.fr", number: 41, name: "Euronews", category: "Notícias", about: "Jornalismo europeu, em português.", stream: "https://cdn-euronews.akamaized.net/live/eds/euronews-pt/25040/index.m3u8" },
  { id: "DW.de", number: 42, name: "DW", category: "Notícias", about: "Deutsche Welle, canal internacional alemão.", stream: "https://dwamdstream102.akamaized.net/hls/live/2015525/dwstream102/master.m3u8" },
  { id: "France24.fr", number: 43, name: "France 24", category: "Notícias", about: "Notícias internacionais, em inglês.", stream: "https://live.france24.com/hls/live/2037218-b/F24_EN_HI_HLS/master_5000.m3u8" },
  { id: "AlJazeera.qa", number: 44, name: "Al Jazeera", category: "Notícias", about: "Notícias internacionais, em inglês.", stream: "https://live-hls-apps-aje-fa.getaj.net/AJE/index.m3u8" },
  { id: "NHKWorldJapan.jp", number: 45, name: "NHK World", category: "Notícias", about: "O canal internacional do Japão, em inglês.", stream: "https://masterpl.hls.nhkworld.jp/hls/w/live/smarttv.m3u8" },
  { id: "PBSKids.us", number: 60, name: "PBS Kids", category: "Infantil", about: "Desenhos educativos, em inglês.", stream: "https://livestream.pbskids.org/out/v1/14507d931bbe48a69287e4850e53443c/est.m3u8" },
  { id: "RedBullTV.at", number: 70, name: "Red Bull TV", category: "Esportes", about: "Esportes radicais e música.", stream: "https://freqsyndlin.redbull.com/644/vizio/hls/master/playlist.m3u8" },
];
