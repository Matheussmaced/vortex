import { Art } from "./art";

// Arte oficial da Nintendo, carregada da Wikipédia. Só para o mock: antes de
// publicar o app, trocar por imagens próprias ou licenciadas.
const WIKI = "https://upload.wikimedia.org/wikipedia/en";

/** Perfil infantil: entra direto nos desenhos. */
export const KIDS_PROFILE = "Toad";

export const PROFILES = [
  { name: "Mario", hint: "Principal • Tudo", image: `${WIKI}/5/5c/Mario_by_Shigehisa_Nakaue.png`, background: "bg-[#b3261e]" },
  { name: "Peach", hint: "Séries & Animes", image: `${WIKI}/1/16/Princess_Peach_Stock_Art.png`, background: "bg-[#d9679a]" },
  { name: "Toad", hint: "Desenhos • Livre", image: `${WIKI}/b/b9/Toad_by_Shigehisa_Nakaue.png`, background: "bg-[#2a6fbb]" },
  { name: "Convidado", hint: "Acesso rápido", image: undefined, background: "bg-bg" },
];

export function Avatar({ name, className }: { name: string; className: string }) {
  const profile = PROFILES.find((p) => p.name === name);
  return (
    <span className={`relative grid shrink-0 place-items-center overflow-hidden ${profile?.background ?? "bg-bg"} ${className}`}>
      <Art
        src={profile?.image}
        // a arte é de corpo inteiro: enquadra do topo (rosto e tronco)
        className="object-top pt-[6%]"
        fallback={
          profile?.image ? (
            <span className="font-bold">{name[0]}</span>
          ) : (
            <svg viewBox="0 0 24 24" className="size-2/5 text-muted" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              <circle cx="9" cy="8" r="4" />
              <path d="M2 21c0-4 3-6 7-6s7 2 7 6M19 8v6M16 11h6" />
            </svg>
          )
        }
      />
    </span>
  );
}
