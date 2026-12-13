// Planos e preços de exemplo: troque pelos de verdade quando existirem.
export const PLANS = [
  {
    id: "basico",
    name: "Básico",
    price: 19.9,
    features: ["1 tela por vez", "Qualidade HD", "Canais ao vivo", "Filmes e séries"],
  },
  {
    id: "padrao",
    name: "Padrão",
    price: 29.9,
    highlight: true,
    features: ["2 telas ao mesmo tempo", "Qualidade Full HD", "Canais ao vivo", "Filmes, séries, animes e desenhos", "Perfil Kids"],
  },
  {
    id: "premium",
    name: "Premium",
    price: 44.9,
    features: ["4 telas ao mesmo tempo", "Qualidade 4K", "Tudo do Padrão", "4 perfis", "Lançamentos primeiro"],
  },
];

/** No plano anual, paga 10 meses e leva 12. */
export const PAID_MONTHS_PER_YEAR = 10;
